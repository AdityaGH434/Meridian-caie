import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import {
  buildTopicalWorksheetPdf,
  clampQuestionCount,
  computeWorksheetStats,
  filterTopicalEntries,
  formatActiveFilterSummary,
  formatYearRangeLabel,
  lookupLocalPdfBytes,
  normalizeComponentTag,
  parseManifestJson,
  sanitizePdfText,
  type TopicalQuestionEntry,
} from './topicalPdfBuilder.ts';

async function makeTinyPdfBytes(label: string): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const page = doc.addPage([420, 220]);
  page.drawText(label, { x: 24, y: 180, size: 14, font });
  return doc.save();
}

const SAMPLE_ENTRIES: TopicalQuestionEntry[] = [
  {
    id: 'q1',
    subject: '9701',
    chapterIds: ['9701-1'],
    level: 'AS',
    paperCode: '9701/12/M/J/24',
    component: 'P1 MCQ',
    year: 2024,
    questionNumber: 'Q3',
    marks: 1,
    pdfPath: 'clips/9701/q1.pdf',
    answerKey: 'B',
  },
  {
    id: 'q2',
    subject: '9701',
    chapterIds: ['9701-14', '9701-15'],
    level: 'AS',
    paperCode: '9701/22/O/N/23',
    component: 'P2',
    year: 2023,
    questionNumber: 'Q4(a)',
    marks: 5,
    pdfPath: 'clips/9701/q2.pdf',
    msPdfPath: 'clips/9701/q2_ms.pdf',
    markSchemeText: 'Secondary carbocation more stable via inductive effect.',
  },
  {
    id: 'q3',
    subject: '9701',
    chapterIds: ['9701-23'],
    level: 'A2',
    paperCode: '9701/42/M/J/25',
    component: 'P4',
    year: 2025,
    questionNumber: 'Q6(b)',
    marks: 6,
    pdfPath: 'clips/9701/q3.pdf',
  },
  {
    id: 'q4',
    subject: '9709',
    chapterIds: ['9709-1.1'],
    level: 'AS',
    paperCode: '9709/12/M/J/26',
    component: 'P1 MCQ',
    year: 2026,
    questionNumber: 'Q2',
    marks: 4,
    pdfPath: 'clips/9709/q4.pdf',
  },
];

describe('topicalPdfBuilder pure helpers', () => {
  it('normalizes paper component tags cleanly from labels and codes', () => {
    assert.equal(normalizeComponentTag('Paper 1 MCQ'), 'P1 MCQ');
    assert.equal(normalizeComponentTag('P1'), 'P1 MCQ');
    assert.equal(normalizeComponentTag('Paper 5 (Prob & Stats 1)'), 'P5');
    assert.equal(normalizeComponentTag(undefined, '9709/62/M/J/24'), 'P6');
    assert.equal(normalizeComponentTag(null, '9701/33/O/N/22'), 'P3');
    assert.equal(normalizeComponentTag('', '9702/42/F/M/25'), 'P4');
  });

  it('clamps question counts accurately including empty manifests', () => {
    assert.equal(clampQuestionCount(10, 0), 0);
    assert.equal(clampQuestionCount(1, 0), 0);
    assert.equal(clampQuestionCount(15, 7), 7);
    assert.equal(clampQuestionCount(0, 7), 1);
    assert.equal(clampQuestionCount(5, 12), 5);
    assert.equal(clampQuestionCount(Number.NaN, 9), 9);
  });

  it('computes worksheet totals and estimated minutes deterministically', () => {
    const emptyStats = computeWorksheetStats([]);
    assert.deepEqual(emptyStats, { count: 0, totalMarks: 0, estimatedMinutes: 0 });

    const stats = computeWorksheetStats([SAMPLE_ENTRIES[0], SAMPLE_ENTRIES[1]]);
    assert.equal(stats.count, 2);
    assert.equal(stats.totalMarks, 6);
    assert.equal(stats.estimatedMinutes, 8);
  });

  it('filters by subject, level, multi-select chapters, component, year, and retention', () => {
    const practiced = new Set<string>(['q1']);

    assert.deepEqual(
      filterTopicalEntries(
        SAMPLE_ENTRIES,
        {
          subject: '9701',
          level: 'AS',
          chapterIds: [],
          component: 'ALL',
          years: [2022, 2023, 2024, 2025, 2026],
          retention: 'ALL',
        },
        practiced
      ).map((e) => e.id),
      ['q1', 'q2']
    );

    assert.deepEqual(
      filterTopicalEntries(
        SAMPLE_ENTRIES,
        {
          subject: '9701',
          level: 'ALL',
          chapterIds: [],
          component: 'ALL',
          years: [2022, 2023, 2024, 2025, 2026],
          retention: 'UNPRACTICED',
        },
        practiced
      ).map((e) => e.id),
      ['q2', 'q3']
    );

    assert.deepEqual(
      filterTopicalEntries(
        SAMPLE_ENTRIES,
        {
          subject: '9701',
          level: 'ALL',
          chapterIds: ['9701-14', '9701-23'],
          component: 'P4',
          years: [2025],
          retention: 'ALL',
        },
        practiced
      ).map((e) => e.id),
      ['q3']
    );

    assert.deepEqual(
      filterTopicalEntries(
        SAMPLE_ENTRIES,
        {
          subject: '9709',
          level: 'AS',
          chapterIds: ['9709-1.1'],
          component: 'P1 MCQ',
          years: [2026],
          retention: 'ALL',
        },
        practiced
      ).map((e) => e.id),
      ['q4']
    );
  });

  it('formats year ranges and active filter summaries cleanly', () => {
    assert.equal(formatYearRangeLabel([2022, 2023, 2024, 2025, 2026]), '2022–2026');
    assert.equal(formatYearRangeLabel([2023, 2025]), '2023, 2025');
    assert.equal(
      formatActiveFilterSummary({
        subject: '9701',
        subjectName: 'Chemistry',
        selectedChapters: [{ id: '9701-1', code: '1', title: 'Atomic structure' }],
        totalChaptersInSubject: 37,
        years: [2023, 2024],
      }),
      '9701 Chemistry / 1 Atomic structure / 2023–2024'
    );
  });

  it('parses valid manifests and rejects malformed payloads without fabricating data', () => {
    const valid = parseManifestJson({
      version: '1.0',
      questions: [
        {
          id: 'chem-1',
          paperCode: '9701/12/M/J/24',
          chapterId: '9701-1',
          marks: 1,
          pdfPath: '9701/q1.pdf',
          answerKey: 'C',
        },
      ],
    });
    assert.equal(valid.questions.length, 1);
    assert.equal(valid.questions[0].subject, '9701');
    assert.equal(valid.questions[0].year, 2024);
    assert.equal(valid.questions[0].component, 'P1 MCQ');
    assert.deepEqual(valid.questions[0].chapterIds, ['9701-1']);

    assert.throws(() => parseManifestJson({ foo: 'bar' }));
    assert.throws(() => parseManifestJson({ questions: [{ pdfPath: 'a.pdf' }] }));
  });

  it('resolves local zip PDF paths by normalized path and basename', () => {
    const bytes = new Uint8Array([1, 2, 3]);
    const map = new Map<string, Uint8Array>([['bundle/9701/q1.pdf', bytes]]);
    assert.equal(lookupLocalPdfBytes('./bundle/9701/q1.pdf', map), bytes);
    assert.equal(lookupLocalPdfBytes('q1.pdf', map), bytes);
    assert.equal(lookupLocalPdfBytes('missing.pdf', map), null);
  });

  it('sanitizes scientific unicode symbols for WinAnsi standard PDF fonts', () => {
    const cleaned = sanitizePdfText('ΔH → −92 kJ mol⁻¹ • θ ≤ 90°');
    assert.equal(cleaned.includes('Delta'), true);
    assert.equal(cleaned.includes('->'), true);
    assert.equal(cleaned.includes('<='), true);
  });

  it('compiles a valid vector worksheet PDF with optional mark scheme appendix', async () => {
    const q1Bytes = await makeTinyPdfBytes('Real Q1 vector clip');
    const q2Bytes = await makeTinyPdfBytes('Real Q2 vector clip');
    const q2MsBytes = await makeTinyPdfBytes('Official Q2 MS clip');
    const localMap = new Map<string, Uint8Array>([
      ['clips/9701/q1.pdf', q1Bytes],
      ['clips/9701/q2.pdf', q2Bytes],
      ['clips/9701/q2_ms.pdf', q2MsBytes],
    ]);

    const withoutAppendix = await buildTopicalWorksheetPdf({
      subject: '9701',
      subjectName: 'Chemistry',
      selectedEntries: [SAMPLE_ENTRIES[0], SAMPLE_ENTRIES[1]],
      chapterLabels: {
        '9701-1': '1 Atomic structure',
        '9701-14': '14 Hydrocarbons',
      },
      includeAnswerKey: false,
      localPdfBytesMap: localMap,
    });

    const header = new TextDecoder().decode(withoutAppendix.pdfBytes.slice(0, 5));
    assert.equal(header, '%PDF-');
    assert.deepEqual(withoutAppendix.includedIds, ['q1', 'q2']);
    assert.deepEqual(withoutAppendix.missingClipIds, []);
    assert.equal(withoutAppendix.totalMarks, 6);

    const withAppendix = await buildTopicalWorksheetPdf({
      subject: '9701',
      subjectName: 'Chemistry',
      selectedEntries: [SAMPLE_ENTRIES[0], SAMPLE_ENTRIES[1]],
      chapterLabels: {
        '9701-1': '1 Atomic structure',
        '9701-14': '14 Hydrocarbons',
      },
      includeAnswerKey: true,
      localPdfBytesMap: localMap,
    });

    assert.equal(withAppendix.pageCount > withoutAppendix.pageCount, true);
    assert.deepEqual(withAppendix.includedIds, ['q1', 'q2']);
  });
});
