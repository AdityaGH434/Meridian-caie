import test from 'node:test';
import assert from 'node:assert/strict';
import { PAST_PAPERS } from '../data/papers';
import {
  buildRecentPdfEntry,
  classifyPdfDropFiles,
  parseCambridgePdfFilename,
  upsertRecentLocalPdf,
} from './pdfParser';

test('parseCambridgePdfFilename parses standard Cambridge codes accurately', () => {
  const chem = parseCambridgePdfFilename('9701_m24_qp_22.pdf', PAST_PAPERS);
  assert.equal(chem.subject, '9701');
  assert.equal(chem.subjectName, 'Chemistry');
  assert.equal(chem.session, 'Feb/March');
  assert.equal(chem.year, 2024);
  assert.equal(chem.paperNumber, '22');
  assert.equal(chem.variant, 2);
  assert.equal(chem.role, 'qp');
  assert.equal(chem.paperCode, '9701/22/F/M/24');
  assert.equal(chem.displayLabel, '9701 Chemistry • Feb/March 2024 • Paper 22');
  assert.equal(chem.thresholdLabel, null);
  assert.equal(chem.thresholdIsExact, false);

  const physMs = parseCambridgePdfFilename('/Users/me/Downloads/9702_s24_ms_42.pdf', PAST_PAPERS);
  assert.equal(physMs.subject, '9702');
  assert.equal(physMs.session, 'May/June');
  assert.equal(physMs.role, 'ms');
  assert.equal(physMs.paperNumber, '42');
  assert.equal(physMs.paperCode, '9702/42/M/J/24');

  const maths = parseCambridgePdfFilename('9709_w23_qp_12.pdf', PAST_PAPERS);
  assert.equal(maths.subject, '9709');
  assert.equal(maths.session, 'Oct/Nov');
  assert.equal(maths.year, 2023);
  assert.equal(maths.paperNumber, '12');

  const alt = parseCambridgePdfFilename('9708_22_M_J_24.pdf', PAST_PAPERS);
  assert.equal(alt.subject, '9708');
  assert.equal(alt.session, 'May/June');
  assert.equal(alt.year, 2024);
  assert.equal(alt.paperNumber, '22');
});

test('parseCambridgePdfFilename handles verified exact threshold lookup and non-Cambridge filenames', () => {
  // Verified official June 2026 9701 Paper 22 threshold (37/60 = 62%)
  const exact = parseCambridgePdfFilename('9701_s26_qp_22.pdf', PAST_PAPERS);
  assert.equal(exact.thresholdIsExact, true);
  assert.equal(exact.thresholdA, 37);
  assert.equal(exact.maxMarks, 60);
  assert.equal(exact.thresholdPct, 62);
  assert.equal(exact.thresholdLabel, 'Grade A: 37/60 (62%)');

  // Unverified paper returns null (no fake average estimate)
  const unverified = parseCambridgePdfFilename('9702_s24_qp_42.pdf', PAST_PAPERS);
  assert.equal(unverified.thresholdIsExact, false);
  assert.equal(unverified.thresholdLabel, null);

  const custom = parseCambridgePdfFilename('my_custom_mock_exam.pdf', PAST_PAPERS);
  assert.equal(custom.subject, null);
  assert.equal(custom.role, 'other');
  assert.equal(custom.displayLabel, 'my_custom_mock_exam');
  assert.equal(custom.thresholdLabel, null);
});

test('classifyPdfDropFiles auto-assigns QP and MS regardless of drop order', () => {
  const reversed = classifyPdfDropFiles(
    ['9701_s24_ms_22.pdf', '9701_s24_qp_22.pdf'],
    PAST_PAPERS
  );
  assert.deepEqual(reversed, { qpIndex: 1, msIndex: 0 });

  const singleMs = classifyPdfDropFiles(['9701_s24_ms_22.pdf'], PAST_PAPERS);
  assert.deepEqual(singleMs, { qpIndex: null, msIndex: 0 });

  const singleQp = classifyPdfDropFiles(['notes.pdf'], PAST_PAPERS);
  assert.deepEqual(singleQp, { qpIndex: 0, msIndex: null });
});

test('upsertRecentLocalPdf deduplicates by filename and caps length', () => {
  const p1 = buildRecentPdfEntry(
    parseCambridgePdfFilename('9701_m24_qp_22.pdf', PAST_PAPERS),
    '9701_m24_ms_22.pdf',
    '2026-12-23T06:00:00.000Z'
  );
  const p2 = buildRecentPdfEntry(
    parseCambridgePdfFilename('9702_s24_qp_42.pdf', PAST_PAPERS),
    undefined,
    '2026-12-23T06:10:00.000Z'
  );
  const list1 = upsertRecentLocalPdf([], p1);
  const list2 = upsertRecentLocalPdf(list1, p2);
  assert.equal(list2.length, 2);
  assert.equal(list2[0].fileName, '9702_s24_qp_42.pdf');

  const p1Updated = { ...p1, lastOpenedAt: '2026-12-23T06:20:00.000Z' };
  const list3 = upsertRecentLocalPdf(list2, p1Updated);
  assert.equal(list3.length, 2);
  assert.equal(list3[0].fileName, '9701_m24_qp_22.pdf');
});
