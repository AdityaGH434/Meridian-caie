import JSZip from 'jszip';
import { PDFDocument, PageSizes, StandardFonts, rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import type { SubjectCode, SyllabusTopic } from '../types/caie';

export type TopicalLevelFilter = 'ALL' | 'AS' | 'A2';
export type TopicalComponentTag = 'P1 MCQ' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6';
export type TopicalComponentFilter = 'ALL' | TopicalComponentTag;
export type TopicalRetentionFilter = 'ALL' | 'UNPRACTICED';
export type TopicalYear = 2022 | 2023 | 2024 | 2025 | 2026;

export const TOPICAL_YEARS: readonly TopicalYear[] = [2022, 2023, 2024, 2025, 2026];
export const NON_QUESTION_PAGE_MARKERS: readonly string[] = [
  'CANDIDATE NAME',
  'CENTRE NUMBER',
  'CANDIDATE NUMBER',
  'IMPORTANT VALUES, CONSTANTS AND STANDARDS',
  'THE PERIODIC TABLE OF ELEMENTS',
  'BLANK PAGE',
];
export const TOPICAL_COMPONENTS: readonly TopicalComponentTag[] = [
  'P1 MCQ',
  'P2',
  'P3',
  'P4',
  'P5',
  'P6',
];
export const SUBJECT_TOPICAL_COMPONENTS: Record<
  SubjectCode,
  readonly TopicalComponentTag[]
> = {
  '9701': ['P1 MCQ', 'P2', 'P4', 'P5'],
  '9702': ['P1 MCQ', 'P2', 'P4', 'P5'],
  '9708': ['P1 MCQ', 'P2', 'P3', 'P4'],
  '9709': ['P1 MCQ', 'P2', 'P3', 'P4', 'P5', 'P6'],
};

export function getSubjectTopicalComponents(
  subject: SubjectCode
): readonly TopicalComponentTag[] {
  return SUBJECT_TOPICAL_COMPONENTS[subject] ?? TOPICAL_COMPONENTS;
}

export const TOPICAL_COUNT_PRESETS: readonly number[] = [5, 10, 15, 25];
export const TOPICAL_RETENTION_STORAGE_KEY = 'meridian_topical_retention_v1';
export const TOPICALS_CDN_BASE =
  'https://cdn.jsdelivr.net/gh/AdityaGH434/meridian-topicals-data@main';
export const TOPICALS_MANIFEST_RAW_BASE =
  'https://raw.githubusercontent.com/AdityaGH434/meridian-topicals-data/main';
export const DEFAULT_TOPICALS_CDN_BASE = TOPICALS_CDN_BASE;

const VALID_SUBJECTS: ReadonlySet<SubjectCode> = new Set(['9701', '9702', '9708', '9709']);

export interface TopicalQuestionEntry {
  id: string;
  subject: SubjectCode;
  chapterIds: string[];
  level?: 'AS' | 'A2';
  paperCode: string;
  paper?: string;
  component: TopicalComponentTag;
  year: number;
  session?: string;
  variant?: number | string;
  questionNumber: string;
  marks: number;
  estimatedMinutes?: number;
  pdfPath: string;
  pdfBase64?: string;
  msPdfPath?: string;
  msPdfBase64?: string;
  answerKey?: string;
  markSchemeText?: string;
  title?: string;
}

export interface TopicalManifest {
  version?: string;
  generatedAt?: string;
  source?: string;
  questions: TopicalQuestionEntry[];
}

export interface LoadedLocalBundle {
  fileName: string;
  fileType: 'zip' | 'json';
  manifest: TopicalManifest;
  pdfBytesMap: Map<string, Uint8Array>;
  skippedFiles: number;
  loadedAt: string;
}

export interface TopicalBuilderFilters {
  subject: SubjectCode;
  level: TopicalLevelFilter;
  chapterIds: string[];
  component: TopicalComponentFilter;
  years: number[];
  retention: TopicalRetentionFilter;
}

export interface CdnManifestResult {
  status: 'unconfigured' | 'loaded' | 'error';
  manifest: TopicalManifest | null;
  baseUrl: string;
  message: string;
}

export interface WorksheetStats {
  count: number;
  totalMarks: number;
  estimatedMinutes: number;
}

export interface WorksheetBuildOptions {
  subject: SubjectCode;
  subjectName: string;
  selectedEntries: TopicalQuestionEntry[];
  chapterLabels?: Record<string, string>;
  includeAnswerKey: boolean;
  cdnBaseUrl?: string;
  localPdfBytesMap?: Map<string, Uint8Array>;
  fetchFn?: typeof fetch;
  yearSummary?: string;
  worksheetTitle?: string;
}

export interface WorksheetBuildResult {
  pdfBytes: Uint8Array;
  fileName: string;
  includedIds: string[];
  missingClipIds: string[];
  pageCount: number;
  totalMarks: number;
  estimatedMinutes: number;
}

export interface RetentionStore {
  ids: string[];
  updatedAt: string;
}

export function getComponentDisplayLabel(
  tag: TopicalComponentTag,
  subject: SubjectCode
): string {
  if (subject === '9709' && tag === 'P1 MCQ') return 'P1';
  if (subject === '9708' && tag === 'P3') return 'P3 MCQ';
  return tag;
}

function mapPaperDigitToTag(digit: string): TopicalComponentTag {
  if (digit === '1') return 'P1 MCQ';
  if (digit === '2') return 'P2';
  if (digit === '3') return 'P3';
  if (digit === '4') return 'P4';
  if (digit === '5') return 'P5';
  return 'P6';
}

/**
 * Infers short paper code ("P1".."P6") from a component or paper field.
 * Handles 2-digit Cambridge component codes ("12" -> "P1", "42" -> "P4", etc.).
 */
export function inferPaperFromComponent(
  rawComponent?: string | number | null,
  rawPaper?: string | null
): 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6' | undefined {
  const paperText = `${rawPaper ?? ''}`.trim();
  if (paperText) {
    const pMatch =
      paperText.match(/\b(?:p(?:aper)?\s*)?([1-6])\b/i) ??
      paperText.match(/^(?:p\s*)?([1-6])\d?$/i);
    if (pMatch) {
      return `P${pMatch[1]}` as 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6';
    }
  }

  const compText = `${rawComponent ?? ''}`.trim();
  if (compText) {
    const cMatch =
      compText.match(/^(?:p(?:aper)?\s*)?([1-6])\d?$/i) ??
      compText.match(/\b(?:p\s*|paper\s*)([1-6])\b/i);
    if (cMatch) {
      return `P${cMatch[1]}` as 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6';
    }
  }

  return undefined;
}

/**
 * Normalizes a component string, paper number, or Cambridge paper code (e.g. "9701/12/M/J/24")
 * into one of the canonical builder component tags.
 */
export function normalizeComponentTag(
  rawComponent?: string | number | null,
  paperCode?: string | null
): TopicalComponentTag {
  const combined = `${rawComponent ?? ''}`.trim().toLowerCase();

  if (combined) {
    if (/\b(p\s*1|paper\s*1)\b/.test(combined) || combined === '1') return 'P1 MCQ';
    if (/\b(p\s*2|paper\s*2)\b/.test(combined) || combined === '2') return 'P2';
    if (/\b(p\s*3|paper\s*3)\b/.test(combined) || combined === '3') return 'P3';
    if (/\b(p\s*4|paper\s*4)\b/.test(combined) || combined === '4') return 'P4';
    if (/\b(p\s*5|paper\s*5)\b/.test(combined) || combined === '5') return 'P5';
    if (/\b(p\s*6|paper\s*6)\b/.test(combined) || combined === '6') return 'P6';

    // Handle 2-digit Cambridge component codes ("12" -> "P1 MCQ", "22" -> "P2", "33" -> "P3", "42" -> "P4", etc.)
    const digitMatch = combined.match(/^p?\s*([1-6])\d$/i);
    if (digitMatch) {
      return mapPaperDigitToTag(digitMatch[1]);
    }
  }

  if (paperCode) {
    const match = paperCode.match(/\/\s*([1-6])\d?\s*\//);
    if (match) {
      return mapPaperDigitToTag(match[1]);
    }
  }

  return 'P2';
}

export function buildTopicLevelMap(topics: ReadonlyArray<SyllabusTopic>): Record<string, 'AS' | 'A2'> {
  const map: Record<string, 'AS' | 'A2'> = {};
  for (const topic of topics) {
    map[topic.id] = topic.level;
  }
  return map;
}

export function deriveEntryLevel(
  entry: TopicalQuestionEntry,
  topicLevelMap?: Record<string, 'AS' | 'A2'>
): 'AS' | 'A2' {
  if (entry.level === 'AS' || entry.level === 'A2') return entry.level;

  if (topicLevelMap) {
    for (const cid of entry.chapterIds) {
      const lvl = topicLevelMap[cid];
      if (lvl === 'AS' || lvl === 'A2') return lvl;
    }
  }

  if (entry.subject === '9709') {
    if (entry.component === 'P1 MCQ' || entry.component === 'P2' || entry.component === 'P5') {
      return 'AS';
    }
    return 'A2';
  }

  if (entry.component === 'P1 MCQ' || entry.component === 'P2' || entry.component === 'P3') {
    return 'AS';
  }
  return 'A2';
}

export function filterTopicalEntries(
  entries: ReadonlyArray<TopicalQuestionEntry>,
  filters: TopicalBuilderFilters,
  practicedIds: ReadonlySet<string> | ReadonlyArray<string>,
  topicLevelMap?: Record<string, 'AS' | 'A2'>
): TopicalQuestionEntry[] {
  const practicedSet =
    practicedIds instanceof Set ? practicedIds : new Set<string>(practicedIds);
  const chapterSet = filters.chapterIds.length > 0 ? new Set(filters.chapterIds) : null;
  const yearSet = filters.years.length > 0 ? new Set(filters.years) : null;

  return entries.filter((entry) => {
    if (entry.subject !== filters.subject) return false;

    if (filters.level !== 'ALL') {
      const lvl = deriveEntryLevel(entry, topicLevelMap);
      if (lvl !== filters.level) return false;
    }

    if (chapterSet) {
      const matchesChapter = entry.chapterIds.some((cid) => chapterSet.has(cid));
      if (!matchesChapter) return false;
    }

    if (filters.component !== 'ALL' && entry.component !== filters.component) {
      return false;
    }

    if (yearSet && !yearSet.has(entry.year)) {
      return false;
    }

    if (filters.retention === 'UNPRACTICED' && practicedSet.has(entry.id)) {
      return false;
    }

    return true;
  });
}

export function clampQuestionCount(requested: number, available: number): number {
  if (!Number.isFinite(available) || available <= 0) return 0;
  const max = Math.floor(available);
  if (!Number.isFinite(requested)) return max;
  return Math.min(Math.max(1, Math.round(requested)), max);
}

export function computeWorksheetStats(
  entries: ReadonlyArray<TopicalQuestionEntry>
): WorksheetStats {
  let totalMarks = 0;
  let estimatedMinutes = 0;

  for (const entry of entries) {
    const marks = Number.isFinite(entry.marks) && entry.marks > 0 ? entry.marks : 1;
    totalMarks += marks;
    if (
      typeof entry.estimatedMinutes === 'number' &&
      Number.isFinite(entry.estimatedMinutes) &&
      entry.estimatedMinutes > 0
    ) {
      estimatedMinutes += entry.estimatedMinutes;
    } else if (entry.component === 'P1 MCQ' && entry.subject !== '9709') {
      estimatedMinutes += Math.max(1, marks * 1.5);
    } else {
      estimatedMinutes += Math.max(1, marks * 1.2);
    }
  }

  return {
    count: entries.length,
    totalMarks,
    estimatedMinutes: entries.length === 0 ? 0 : Math.max(1, Math.round(estimatedMinutes)),
  };
}

export function formatYearRangeLabel(years: ReadonlyArray<number>): string {
  if (years.length === 0) return 'No years selected';
  const sorted = [...new Set(years)].sort((a, b) => a - b);
  if (sorted.length === TOPICAL_YEARS.length && sorted[0] === 2022 && sorted[sorted.length - 1] === 2026) {
    return '2022–2026';
  }
  if (sorted.length === 1) return `${sorted[0]}`;
  const isContiguous = sorted.every((yr, idx) => idx === 0 || yr === sorted[idx - 1] + 1);
  if (isContiguous) return `${sorted[0]}–${sorted[sorted.length - 1]}`;
  return sorted.join(', ');
}

export function formatActiveFilterSummary(opts: {
  subject: SubjectCode;
  subjectName: string;
  selectedChapters: ReadonlyArray<Pick<SyllabusTopic, 'id' | 'code' | 'title'>>;
  totalChaptersInSubject: number;
  years: ReadonlyArray<number>;
  component?: TopicalComponentFilter;
  level?: TopicalLevelFilter;
  retention?: TopicalRetentionFilter;
}): string {
  const subjectPart = `${opts.subject} ${opts.subjectName}`;
  const chapterPart =
    opts.selectedChapters.length === 0 ||
    opts.selectedChapters.length === opts.totalChaptersInSubject
      ? 'All Chapters'
      : opts.selectedChapters.length <= 2
        ? opts.selectedChapters.map((c) => `${c.code} ${c.title}`).join(', ')
        : `${opts.selectedChapters.length} Chapters (${opts.selectedChapters[0].code}–${opts.selectedChapters[opts.selectedChapters.length - 1].code})`;
  const yearsPart = formatYearRangeLabel(opts.years);
  const extras: string[] = [];
  if (opts.level && opts.level !== 'ALL') extras.push(opts.level);
  if (opts.component && opts.component !== 'ALL') {
    extras.push(getComponentDisplayLabel(opts.component, opts.subject));
  }
  if (opts.retention === 'UNPRACTICED') extras.push('Unpracticed');

  return [subjectPart, chapterPart, yearsPart, ...extras].join(' / ');
}

export function normalizeZipPath(path: string): string {
  return path
    .replace(/\\/g, '/')
    .replace(/^\.\//, '')
    .replace(/^\/+/, '')
    .trim()
    .toLowerCase();
}

function getBaseName(path: string): string {
  const normalized = normalizeZipPath(path);
  const parts = normalized.split('/');
  return parts[parts.length - 1] || normalized;
}

export function lookupLocalPdfBytes(
  targetPath: string,
  map?: Map<string, Uint8Array>
): Uint8Array | null {
  if (!map || !targetPath) return null;
  const exact = map.get(targetPath);
  if (exact) return exact;

  const norm = normalizeZipPath(targetPath);
  const byNorm = map.get(norm);
  if (byNorm) return byNorm;

  const base = getBaseName(norm);
  const byBase = map.get(base);
  if (byBase) return byBase;

  for (const [key, bytes] of map.entries()) {
    const keyNorm = normalizeZipPath(key);
    if (keyNorm.endsWith(`/${norm}`) || norm.endsWith(`/${keyNorm}`) || getBaseName(keyNorm) === base) {
      return bytes;
    }
  }
  return null;
}

function extractYearFromPaperCode(paperCode: string): number | null {
  const m = paperCode.match(/\/(\d{2})$/);
  if (!m) return null;
  const yy = Number.parseInt(m[1], 10);
  if (!Number.isFinite(yy)) return null;
  return yy >= 50 ? 1900 + yy : 2000 + yy;
}

function extractSubjectFromPaperCode(paperCode: string): SubjectCode | null {
  const m = paperCode.match(/\b(9701|9702|9708|9709)\b/);
  return m ? (m[1] as SubjectCode) : null;
}

function parseChapterIds(record: Record<string, unknown>): string[] {
  const rawList = record.chapterIds ?? record.topicIds ?? record.chapters ?? record.topics;
  if (Array.isArray(rawList)) {
    return rawList
      .map((item) => String(item).trim())
      .filter((item) => item.length > 0);
  }
  const single = record.chapterId ?? record.topicId ?? record.chapter ?? record.topic;
  if (typeof single === 'string' && single.trim().length > 0) {
    return [single.trim()];
  }
  return [];
}

/**
 * Parses and validates a real Topicals manifest JSON payload.
 * Never fabricates questions or fills missing fields with fake Cambridge content.
 */
export function parseManifestJson(raw: unknown): TopicalManifest {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Manifest must be a JSON object or array of question entries.');
  }

  let rawEntries: unknown[];
  let version: string | undefined;
  let generatedAt: string | undefined;
  let source: string | undefined;

  if (Array.isArray(raw)) {
    rawEntries = raw;
  } else {
    const obj = raw as Record<string, unknown>;
    const candidate = obj.questions ?? obj.items ?? obj.clips ?? obj.entries;
    if (!Array.isArray(candidate)) {
      throw new Error('Manifest JSON must contain a "questions" array.');
    }
    rawEntries = candidate;
    if (typeof obj.version === 'string') version = obj.version;
    if (typeof obj.generatedAt === 'string') generatedAt = obj.generatedAt;
    if (typeof obj.source === 'string') source = obj.source;
  }

  const questions: TopicalQuestionEntry[] = [];

  for (let i = 0; i < rawEntries.length; i += 1) {
    const item = rawEntries[i];
    if (!item || typeof item !== 'object') {
      throw new Error(`Manifest entry at index ${i} must be an object.`);
    }
    const rec = item as Record<string, unknown>;
    const rawPaperField =
      typeof rec.paper === 'string' || typeof rec.paper === 'number'
        ? String(rec.paper).trim()
        : '';
    const rawPaperCodeField = String(rec.paperCode ?? rec.source ?? '').trim();
    const explicitPaperCode =
      rawPaperCodeField ||
      (/\//.test(rawPaperField) || /\b970[1289]\b/.test(rawPaperField) ? rawPaperField : '');

    const rawSubject = String(rec.subject ?? rec.syllabus ?? '').trim() as SubjectCode;
    const subject = VALID_SUBJECTS.has(rawSubject)
      ? rawSubject
      : extractSubjectFromPaperCode(explicitPaperCode);

    if (!subject) {
      throw new Error(
        `Manifest entry ${i} is missing a valid CAIE subject code (9701, 9702, 9708, or 9709).`
      );
    }

    const pdfPath = String(rec.pdfPath ?? rec.pdf ?? rec.file ?? rec.url ?? '').trim();
    const pdfBase64 = typeof rec.pdfBase64 === 'string' && rec.pdfBase64.trim() ? rec.pdfBase64.trim() : undefined;
    if (!pdfPath && !pdfBase64) {
      throw new Error(`Manifest entry ${i} is missing a PDF clip path ("pdfPath") or "pdfBase64".`);
    }

    const rawYear = typeof rec.year === 'number' ? rec.year : Number.parseInt(String(rec.year ?? ''), 10);
    const year = Number.isFinite(rawYear) ? rawYear : extractYearFromPaperCode(explicitPaperCode);
    if (!year || year < 2000 || year > 2099) {
      throw new Error(`Manifest entry ${i} is missing a valid exam year.`);
    }

    const chapterIds = parseChapterIds(rec);
    const rawQNum = String(rec.questionNumber ?? rec.question ?? rec.qNum ?? `Q${i + 1}`).trim();
    const questionNumber = /^\d+$/.test(rawQNum) ? `Q${rawQNum}` : rawQNum;
    const id = String(rec.id ?? `${subject}-${explicitPaperCode || year}-${questionNumber}-${i}`).trim();
    const rawMarks = typeof rec.marks === 'number' ? rec.marks : Number.parseInt(String(rec.marks ?? '1'), 10);
    const marks = Number.isFinite(rawMarks) && rawMarks > 0 ? rawMarks : 1;

    const rawLevel = typeof rec.level === 'string' ? rec.level.trim().toUpperCase() : undefined;
    const level: 'AS' | 'A2' | undefined =
      rawLevel === 'AS' || rawLevel === 'A2' ? rawLevel : undefined;

    const rawCompInput = (rec.component ?? rec.paperComponent ?? rec.paperNumber) as
      | string
      | number
      | null
      | undefined;
    const rawCompStr = rawCompInput != null ? String(rawCompInput).trim() : '';
    const sessionStr = typeof rec.session === 'string' ? rec.session.trim() || undefined : undefined;
    const sessionTag =
      sessionStr?.toUpperCase() === 'F'
        ? 'F/M'
        : sessionStr?.toUpperCase() === 'M' || sessionStr?.toUpperCase() === 'S'
          ? 'M/J'
          : sessionStr?.toUpperCase() === 'O' || sessionStr?.toUpperCase() === 'W'
            ? 'O/N'
            : sessionStr;
    const yy = String(year).slice(-2);
    const fallbackPaperCode =
      rawCompStr && /^\d{2}$/.test(rawCompStr)
        ? sessionTag
          ? `${subject}/${rawCompStr}/${sessionTag}/${yy}`
          : `${subject}/${rawCompStr} (${year})`
        : `${subject} (${year})`;
    const paperCode = explicitPaperCode || fallbackPaperCode;

    const component = normalizeComponentTag(
      rawCompInput ?? (rawPaperField || undefined),
      paperCode
    );
    const paper =
      inferPaperFromComponent(rawCompInput, rawPaperField || undefined) ??
      inferPaperFromComponent(component);

    const msPdfPath =
      typeof (rec.msPdfPath ?? rec.msPdf ?? rec.msFile ?? rec.msUrl) === 'string'
        ? String(rec.msPdfPath ?? rec.msPdf ?? rec.msFile ?? rec.msUrl).trim() || undefined
        : undefined;
    const msPdfBase64 =
      typeof rec.msPdfBase64 === 'string' && rec.msPdfBase64.trim()
        ? rec.msPdfBase64.trim()
        : undefined;

    const rawAnswer = rec.answerKey ?? rec.answer ?? rec.mcqAnswer;
    const answerKey =
      typeof rawAnswer === 'string' && rawAnswer.trim()
        ? rawAnswer.trim()
        : undefined;

    const markSchemeText =
      typeof rec.markSchemeText === 'string' && rec.markSchemeText.trim()
        ? rec.markSchemeText.trim()
        : typeof rec.markScheme === 'string' && rec.markScheme.trim()
          ? rec.markScheme.trim()
          : undefined;

    const rawEst =
      typeof rec.estimatedMinutes === 'number'
        ? rec.estimatedMinutes
        : Number.parseFloat(String(rec.estimatedMinutes ?? ''));

    questions.push({
      id,
      subject,
      chapterIds,
      level,
      paperCode,
      paper,
      component,
      year,
      session: sessionStr,
      variant:
        typeof rec.variant === 'number' || typeof rec.variant === 'string'
          ? rec.variant
          : undefined,
      questionNumber,
      marks,
      estimatedMinutes: Number.isFinite(rawEst) && rawEst > 0 ? rawEst : undefined,
      pdfPath,
      pdfBase64,
      msPdfPath,
      msPdfBase64,
      answerKey,
      markSchemeText,
      title: typeof rec.title === 'string' ? rec.title.trim() || undefined : undefined,
    });
  }

  return {
    version,
    generatedAt,
    source,
    questions,
  };
}

export function base64ToUint8Array(base64: string): Uint8Array {
  const cleaned = base64.replace(/^data:application\/pdf;base64,/i, '').replace(/\s+/g, '');
  if (typeof atob === 'function') {
    const binary = atob(cleaned);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  return new Uint8Array(Buffer.from(cleaned, 'base64'));
}

export async function loadTopicalsBundleFile(file: File): Promise<LoadedLocalBundle> {
  const lowerName = file.name.toLowerCase();

  if (lowerName.endsWith('.json')) {
    const text = await file.text();
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      throw new Error('The selected .json file could not be parsed as valid JSON.');
    }
    const manifest = parseManifestJson(parsed);
    return {
      fileName: file.name,
      fileType: 'json',
      manifest,
      pdfBytesMap: new Map(),
      skippedFiles: 0,
      loadedAt: new Date().toISOString(),
    };
  }

  if (lowerName.endsWith('.zip')) {
    const arrayBuffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(arrayBuffer);

    const jsonEntries: JSZip.JSZipObject[] = [];
    const pdfEntries: JSZip.JSZipObject[] = [];
    let skippedFiles = 0;

    zip.forEach((relativePath, entry) => {
      if (entry.dir) return;
      const norm = normalizeZipPath(relativePath);
      if (norm.startsWith('__macosx/') || getBaseName(norm).startsWith('._')) {
        return;
      }
      if (norm.endsWith('.json')) {
        jsonEntries.push(entry);
      } else if (norm.endsWith('.pdf')) {
        pdfEntries.push(entry);
      } else {
        skippedFiles += 1;
      }
    });

    if (jsonEntries.length === 0) {
      throw new Error('The .zip bundle does not contain a manifest .json file.');
    }

    // Prefer manifest.json at root or nested path
    const manifestEntry =
      jsonEntries.find((e) => getBaseName(e.name) === 'manifest.json') ?? jsonEntries[0];

    const manifestRawText = await manifestEntry.async('text');
    let parsed: unknown;
    try {
      parsed = JSON.parse(manifestRawText);
    } catch {
      throw new Error(`Could not parse "${manifestEntry.name}" inside the .zip bundle.`);
    }
    const manifest = parseManifestJson(parsed);

    const pdfBytesMap = new Map<string, Uint8Array>();
    await Promise.all(
      pdfEntries.map(async (entry) => {
        const bytes = await entry.async('uint8array');
        const norm = normalizeZipPath(entry.name);
        pdfBytesMap.set(norm, bytes);
        const base = getBaseName(norm);
        if (!pdfBytesMap.has(base)) {
          pdfBytesMap.set(base, bytes);
        }
      })
    );

    return {
      fileName: file.name,
      fileType: 'zip',
      manifest,
      pdfBytesMap,
      skippedFiles,
      loadedAt: new Date().toISOString(),
    };
  }

  throw new Error('Unsupported file type. Please choose a .zip bundle or .json manifest.');
}

function normalizeCdnBaseUrl(url: string): string {
  return url
    .trim()
    .replace(/\/+$/, '')
    .replace(/^(https?:\/\/)jsdelivr\.net(?=\/|$)/i, 'https://cdn.jsdelivr.net');
}

export function getConfiguredCdnBaseUrl(): string {
  return TOPICALS_CDN_BASE;
}

export async function fetchCdnManifest(
  baseUrl?: string,
  subjectCode: SubjectCode = '9701',
  fetchFn: typeof fetch = fetch
): Promise<CdnManifestResult> {
  const cleanBase = normalizeCdnBaseUrl(baseUrl ?? TOPICALS_CDN_BASE);
  if (!cleanBase) {
    return {
      status: 'unconfigured',
      manifest: null,
      baseUrl: '',
      message: 'No remote CDN manifest configured. Load a local .zip / .json bundle to build worksheets.',
    };
  }

  const candidateUrls: Array<{ url: string; sourceLabel: string }> = [
    {
      url: `${TOPICALS_MANIFEST_RAW_BASE}/topicals_${subjectCode}.json`,
      sourceLabel: 'GitHub Raw manifest',
    },
    {
      url: `${cleanBase}/topicals_${subjectCode}.json`,
      sourceLabel: 'CDN manifest',
    },
    ...(subjectCode === '9701'
      ? [
          {
            url: `${TOPICALS_MANIFEST_RAW_BASE}/manifest.json`,
            sourceLabel: 'GitHub Raw manifest',
          },
          {
            url: `${cleanBase}/manifest.json`,
            sourceLabel: 'CDN manifest',
          },
        ]
      : []),
  ];

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    let lastStatus: number | null = null;
    let lastErrorDetail: string | null = null;

    for (const candidate of candidateUrls) {
      try {
        const res = await fetchFn(candidate.url, {
          method: 'GET',
          cache: 'no-store',
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) {
          lastStatus = res.status;
          continue;
        }
        const json = await res.json();
        const manifest = parseManifestJson(json);
        return {
          status: 'loaded',
          manifest,
          baseUrl: cleanBase,
          message: `Connected to ${subjectCode} ${candidate.sourceLabel} (${manifest.questions.length} indexed vector clips).`,
        };
      } catch (err) {
        if (controller.signal.aborted) {
          throw err;
        }
        lastErrorDetail = err instanceof Error ? err.message : 'Network error';
      }
    }

    return {
      status: 'error',
      manifest: null,
      baseUrl: cleanBase,
      message:
        lastStatus !== null
          ? `CDN manifest for ${subjectCode} returned HTTP ${lastStatus}. You can still load a local .zip or .json bundle.`
          : `Could not reach ${subjectCode} CDN manifest (${lastErrorDetail ?? 'Network error'}). Load a local .zip or .json bundle offline.`,
    };
  } catch (err) {
    const detail = err instanceof Error ? err.message : 'Network error';
    return {
      status: 'error',
      manifest: null,
      baseUrl: cleanBase,
      message: `Could not reach ${subjectCode} CDN manifest (${detail}). Load a local .zip or .json bundle offline.`,
    };
  } finally {
    clearTimeout(timeout);
  }
}

function getDefaultStorage(): Storage | null {
  try {
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function loadPracticedIds(storage: Storage | null = getDefaultStorage()): Set<string> {
  if (!storage) return new Set();
  try {
    const raw = storage.getItem(TOPICAL_RETENTION_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return new Set(parsed.map((x) => String(x)).filter(Boolean));
    }
    if (parsed && typeof parsed === 'object' && Array.isArray((parsed as RetentionStore).ids)) {
      return new Set((parsed as RetentionStore).ids.map((x) => String(x)).filter(Boolean));
    }
    return new Set();
  } catch {
    return new Set();
  }
}

export function savePracticedIds(
  ids: ReadonlySet<string> | ReadonlyArray<string>,
  storage: Storage | null = getDefaultStorage()
): void {
  if (!storage) return;
  try {
    const payload: RetentionStore = {
      ids: [...new Set(ids)],
      updatedAt: new Date().toISOString(),
    };
    storage.setItem(TOPICAL_RETENTION_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-mode failures
  }
}

export function recordPracticedIds(
  newIds: ReadonlyArray<string>,
  storage: Storage | null = getDefaultStorage()
): Set<string> {
  const current = loadPracticedIds(storage);
  for (const id of newIds) {
    if (id) current.add(id);
  }
  savePracticedIds(current, storage);
  return current;
}

export function clearPracticedIds(storage: Storage | null = getDefaultStorage()): Set<string> {
  if (storage) {
    try {
      storage.removeItem(TOPICAL_RETENTION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return new Set();
}

/**
 * Ensures strings passed to pdf-lib StandardFonts (WinAnsi encoding) never throw
 * on scientific symbols, arrows, dashes, or Greek letters.
 */
export function sanitizePdfText(input: string): string {
  return input
    .replace(/\u2014/g, '--')
    .replace(/\u2013/g, '-')
    .replace(/\u2022/g, '*')
    .replace(/\u00b7/g, '|')
    .replace(/\u2192/g, '->')
    .replace(/\u21cc/g, '<=>')
    .replace(/\u2264/g, '<=')
    .replace(/\u2265/g, '>=')
    .replace(/\u00d7/g, 'x')
    .replace(/\u2212/g, '-')
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201c|\u201d/g, '"')
    .replace(/\u2026/g, '...')
    .replace(/\u03b4/g, 'd')
    .replace(/\u03b8/g, 'theta')
    .replace(/\u03c0/g, 'pi')
    .replace(/\u03bb/g, 'lambda')
    .replace(/\u03bc/g, 'mu')
    .replace(/\u03c3/g, 'sigma')
    .replace(/\u0394/g, 'Delta')
    .replace(/\u2126|\u03a9/g, 'Ohm')
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function wrapTextToWidth(text: string, font: PDFFont, fontSize: number, maxWidth: number): string[] {
  const safe = sanitizePdfText(text);
  if (!safe) return [];
  const words = safe.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, fontSize) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      // Break unusually long single tokens if needed
      if (font.widthOfTextAtSize(word, fontSize) > maxWidth) {
        let chunk = '';
        for (const ch of word) {
          const next = chunk + ch;
          if (font.widthOfTextAtSize(next, fontSize) <= maxWidth) {
            chunk = next;
          } else {
            if (chunk) lines.push(chunk);
            chunk = ch;
          }
        }
        current = chunk;
      } else {
        current = word;
      }
    }
  }
  if (current) lines.push(current);
  return lines;
}

function resolveRemoteUrl(path: string, cdnBaseUrl?: string): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path;
  }
  const cleanBase = (cdnBaseUrl ?? '').trim().replace(/\/+$/, '');
  if (!cleanBase) return null;
  return `${cleanBase}/${path.replace(/^\/+/, '')}`;
}
function buildCandidatePdfPaths(path: string): string[] {
  const clean = path.replace(/^\/+/, '');
  const candidates = [clean];

  const match = clean.match(/^(?:extracted\/)?(970[1289])_[a-z0-9]+_[a-z]+_([1-6])\d_/i);
  if (match) {
    const [, subj, paperDigit] = match;
    const baseName = clean.split('/').pop() || clean;
    const sharded = `extracted/${subj}/p${paperDigit}/${baseName}`;
    if (!candidates.includes(sharded)) {
      candidates.unshift(sharded);
    }
  }
  return candidates;
}
async function resolvePdfBytes(
  path: string | undefined,
  base64: string | undefined,
  opts: Pick<WorksheetBuildOptions, 'localPdfBytesMap' | 'cdnBaseUrl' | 'fetchFn'>
): Promise<Uint8Array | null> {
  const candidates = path ? buildCandidatePdfPaths(path) : [];

  for (const candidate of candidates) {
    const localBytes = lookupLocalPdfBytes(candidate, opts.localPdfBytesMap);
    if (localBytes && localBytes.byteLength > 0) return localBytes;
  }

  if (base64) {
    try {
      const decoded = base64ToUint8Array(base64);
      if (decoded.byteLength > 0) return decoded;
    } catch {
      // Fall through to remote fetch if base64 fails
    }
  }

  const fetchImpl = opts.fetchFn ?? fetch;
  for (const candidate of candidates) {
    const url = resolveRemoteUrl(candidate, opts.cdnBaseUrl);
    if (!url) continue;
    try {
      const res = await fetchImpl(url);
      if (res.ok) {
        const buf = await res.arrayBuffer();
        if (buf.byteLength > 0) return new Uint8Array(buf);
      }
    } catch {
      // Try next candidate path
    }
  }

  return null;
}

interface PdfJsTextItemLike {
  str?: string;
  transform?: number[];
  height?: number;
}

interface PdfJsViewportLike {
  width: number;
  height: number;
  convertToViewportPoint: (x: number, y: number) => [number, number];
}

interface PdfJsModuleLike {
  GlobalWorkerOptions: { workerSrc: string };
  getDocument: (src: { data: Uint8Array; verbosity?: number }) => {
    promise: Promise<{
      numPages: number;
      getPage: (pageNumber: number) => Promise<{
        getViewport: (options: { scale: number }) => PdfJsViewportLike;
        getTextContent: () => Promise<{ items: PdfJsTextItemLike[] }>;
      }>;
    }>;
    destroy: () => Promise<void>;
  };
}

let cachedPdfJsPromise: Promise<PdfJsModuleLike> | null = null;

async function getPdfJs(): Promise<PdfJsModuleLike> {
  if (!cachedPdfJsPromise) {
    cachedPdfJsPromise = (async () => {
      if (typeof window !== 'undefined') {
        const pdfjsLib = (await import('pdfjs-dist')) as unknown as PdfJsModuleLike;
        if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
          const workerMod = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
          pdfjsLib.GlobalWorkerOptions.workerSrc = workerMod.default;
        }
        return pdfjsLib;
      }
      const pdfjsLegacy = (await import(
        'pdfjs-dist/legacy/build/pdf.mjs'
      )) as unknown as PdfJsModuleLike;
      return pdfjsLegacy;
    })();
  }
  return cachedPdfJsPromise;
}

const FOOTER_BOILERPLATE_REGEX =
  /permission to reproduce items|to avoid the issue of disclosure|©\s*ucles|©\s*cambridge university press|\bucles\s*20\d{2}\b|\bcambridge university press(?:\s*(?:&|and)\s*assessment)?\s*20\d{2}\b/i;

export const MARGIN_WARNING_GUTTER_PT = 42;

export interface ClipPageInspection {
  pageIndex: number;
  footerMaskHeight: number | null;
  maskSideMargins?: boolean;
}

export interface ClipInspectOptions {
  paper1McqOnly?: boolean;
}

function isPaper1McqEntry(entry: TopicalQuestionEntry): boolean {
  if (entry.subject === '9709') return false;
  if (entry.component === 'P1 MCQ') return true;
  const inferred = inferPaperFromComponent(entry.component, entry.paper);
  if (inferred === 'P1') return true;
  return /\/\s*1\d?\s*\//.test(entry.paperCode);
}

function detectFooterMaskHeight(
  items: ReadonlyArray<PdfJsTextItemLike>,
  viewport: PdfJsViewportLike
): number | null {
  if (!items || items.length === 0 || viewport.height <= 0) return null;

  interface PositionedItem {
    str: string;
    vx: number;
    yBottom: number;
    height: number;
  }

  const positioned: PositionedItem[] = [];
  const maxFooterY = viewport.height * 0.55;

  for (const item of items) {
    const rawStr = typeof item.str === 'string' ? item.str : '';
    if (!rawStr.trim()) continue;
    const tr = item.transform;
    if (!Array.isArray(tr) || tr.length < 6) continue;
    const [vx, vy] = viewport.convertToViewportPoint(tr[4], tr[5]);
    const yBottom = viewport.height - vy;
    if (!Number.isFinite(yBottom) || yBottom < -6 || yBottom > maxFooterY) continue;
    const itemHeight =
      typeof item.height === 'number' && item.height > 0
        ? item.height
        : Math.hypot(tr[2] || 0, tr[3] || 0) || 8;
    positioned.push({
      str: rawStr,
      vx,
      yBottom,
      height: itemHeight,
    });
  }

  if (positioned.length === 0) return null;

  // Group horizontally aligned text fragments so split copyright/UCLES glyphs match cleanly
  positioned.sort((a, b) => a.yBottom - b.yBottom);
  const lineClusters: PositionedItem[][] = [];
  for (const item of positioned) {
    const current = lineClusters[lineClusters.length - 1];
    if (current && Math.abs(item.yBottom - current[0].yBottom) <= 3.5) {
      current.push(item);
    } else {
      lineClusters.push([item]);
    }
  }

  let highestMaskTop = 0;
  for (const cluster of lineClusters) {
    cluster.sort((a, b) => a.vx - b.vx);
    const lineText = cluster
      .map((it) => it.str)
      .join(' ')
      .replace(/[\u2010-\u2015\u2212]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
    if (!lineText) continue;
    if (FOOTER_BOILERPLATE_REGEX.test(lineText)) {
      const lineTop = Math.max(
        ...cluster.map((it) => it.yBottom + Math.max(it.height, 8))
      );
      highestMaskTop = Math.max(highestMaskTop, lineTop + 4);
    }
  }

  if (highestMaskTop <= 0) return null;
  return Math.min(viewport.height, highestMaskTop);
}

export function isNonQuestionPageText(pageText: string): boolean {
  const normalized = pageText
    .replace(/[\u2010-\u2015\u2212]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();
  if (!normalized) return false;

  // 1. Front cover sheet & 3. Reference / blank pages
  if (NON_QUESTION_PAGE_MARKERS.some((marker) => normalized.includes(marker))) {
    return true;
  }

  // 2. Data / Formulae / Constants header within the first 250 characters
  const head = normalized.slice(0, 250);
  if (
    head.includes('DATA') &&
    (head.includes('ACCELERATION OF FREE FALL') || head.includes('FORMULAE'))
  ) {
    return true;
  }

  // 4. Trailing "Additional Page" lined sheet
  if (
    normalized.includes('ADDITIONAL PAGE') &&
    normalized.includes('IF YOU USE THE FOLLOWING LINED PAGE')
  ) {
    return true;
  }

  return false;
}

/**
 * Inspects every kept page of a PDF clip using pdfjs-dist text extraction:
 * - Restricts Paper 1 MCQ clips to Page 1 (pageIndex === 0) so trailing Q40 reference pages never appear.
 * - Skips Cambridge cover, blank, Data/Formulae, constants, and Periodic Table pages.
 * - Detects footer copyright/UCLES regions from text item Y coordinates so white masks can cover them cleanly.
 */
export async function inspectAndFilterClipPages(
  pdfBytes: Uint8Array,
  pageIndices: number[],
  options: ClipInspectOptions = {}
): Promise<ClipPageInspection[]> {
  const candidateIndices =
    options.paper1McqOnly && pageIndices.length > 0
      ? [pageIndices[0]]
      : pageIndices;

  if (candidateIndices.length === 0) {
    return [];
  }

  let loadingTask: ReturnType<PdfJsModuleLike['getDocument']> | null = null;
  try {
    const pdfjsLib = await getPdfJs();
    // Pass a fresh Uint8Array copy so worker buffer transfers never detach clipBytes
    loadingTask = pdfjsLib.getDocument({
      data: new Uint8Array(pdfBytes),
      verbosity: 0,
    });
    const pdfDoc = await loadingTask.promise;
    const kept: ClipPageInspection[] = [];
    let firstCandidateFooterMask: number | null = null;
    let firstCandidateMaskSideMargins = false;

    for (let idx = 0; idx < candidateIndices.length; idx += 1) {
      const zeroBasedIdx = candidateIndices[idx];
      const oneBasedPage = zeroBasedIdx + 1;
      if (oneBasedPage < 1 || oneBasedPage > pdfDoc.numPages) {
        continue;
      }
      const page = await pdfDoc.getPage(oneBasedPage);
      const viewport = page.getViewport({ scale: 1 });
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item) => (typeof item.str === 'string' ? item.str : ''))
        .join(' ');
      const normalizedUpper = pageText
        .replace(/[\u2010-\u2015\u2212]/g, '-')
        .replace(/\s+/g, ' ')
        .trim()
        .toUpperCase();
      const footerMaskHeight = detectFooterMaskHeight(textContent.items, viewport);
      const maskSideMargins = normalizedUpper.includes('DO NOT WRITE IN THIS MARGIN');
      if (idx === 0) {
        firstCandidateFooterMask = footerMaskHeight;
        firstCandidateMaskSideMargins = maskSideMargins;
      }

      if (candidateIndices.length > 1 && isNonQuestionPageText(pageText)) {
        continue;
      }

      kept.push({ pageIndex: zeroBasedIdx, footerMaskHeight, maskSideMargins });
    }

    if (kept.length > 0) {
      return kept;
    }
    return candidateIndices.length > 0
      ? [
          {
            pageIndex: candidateIndices[0],
            footerMaskHeight: firstCandidateFooterMask,
            maskSideMargins: firstCandidateMaskSideMargins,
          },
        ]
      : [];
  } catch {
    return candidateIndices.map((pageIndex) => ({
      pageIndex,
      footerMaskHeight: null,
      maskSideMargins: false,
    }));
  } finally {
    if (loadingTask) {
      try {
        await loadingTask.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
  }
}

/**
 * Filters out non-question pages (cover sheets, instructions, blank/additional pages,
 * Periodic Table, Data/Formulae, constant lists).
 */
export async function filterQuestionPageIndices(
  pdfBytes: Uint8Array,
  pageIndices: number[],
  options: ClipInspectOptions = {}
): Promise<number[]> {
  const inspected = await inspectAndFilterClipPages(pdfBytes, pageIndices, options);
  return inspected.map((item) => item.pageIndex);
}

function drawClipPageMasks(
  targetPage: PDFPage,
  offsetX: number,
  drawBottomY: number,
  drawW: number,
  drawH: number,
  scale: number,
  inspection?: ClipPageInspection
): void {
  if (!inspection) return;
  if (inspection.footerMaskHeight !== null && inspection.footerMaskHeight > 0) {
    const maskH = Math.min(drawH, inspection.footerMaskHeight * scale);
    targetPage.drawRectangle({
      x: offsetX,
      y: drawBottomY,
      width: drawW,
      height: maskH,
      color: rgb(1, 1, 1),
    });
  }
  if (inspection.maskSideMargins) {
    const gutterW = Math.min(drawW / 2, MARGIN_WARNING_GUTTER_PT * scale);
    targetPage.drawRectangle({
      x: offsetX,
      y: drawBottomY,
      width: gutterW,
      height: drawH,
      color: rgb(1, 1, 1),
    });
    targetPage.drawRectangle({
      x: offsetX + drawW - gutterW,
      y: drawBottomY,
      width: gutterW,
      height: drawH,
      color: rgb(1, 1, 1),
    });
  }
}

export async function buildTopicalWorksheetPdf(
  options: WorksheetBuildOptions
): Promise<WorksheetBuildResult> {
  const {
    subject,
    subjectName,
    selectedEntries,
    chapterLabels = {},
    includeAnswerKey,
    cdnBaseUrl,
    localPdfBytesMap,
    fetchFn,
    yearSummary,
    worksheetTitle,
  } = options;

  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const [pageW, pageH] = PageSizes.A4;
  const marginX = 36;
  const topMargin = 36;
  const bottomMargin = 40;
  const contentW = pageW - marginX * 2;

  const brandBlue = rgb(0 / 255, 113 / 255, 227 / 255);
  const ink = rgb(29 / 255, 29 / 255, 31 / 255);
  const muted = rgb(110 / 255, 110 / 255, 115 / 255);
  const rule = rgb(226 / 255, 228 / 255, 233 / 255);
  const pillBg = rgb(244 / 255, 246 / 255, 250 / 255);

  const stats = computeWorksheetStats(selectedEntries);
  const uniqueChapterIds = [...new Set(selectedEntries.flatMap((e) => e.chapterIds))];
  const topicText =
    uniqueChapterIds.length > 0
      ? uniqueChapterIds
          .map((id) => chapterLabels[id] || id)
          .slice(0, 6)
          .join(', ') + (uniqueChapterIds.length > 6 ? ` (+${uniqueChapterIds.length - 6} more)` : '')
      : 'All Selected Topics';

  // Helper to create a fresh A4 worksheet page
  const addPage = (): PDFPage => pdfDoc.addPage(PageSizes.A4);

  let currentPage = addPage();
  let cursorY = pageH - topMargin;

  // Draw crisp Meridian CAIE Topical Worksheet Header Banner on Page 1
  const bannerTop = cursorY;
  currentPage.drawRectangle({
    x: marginX,
    y: bannerTop - 4,
    width: contentW,
    height: 4,
    color: brandBlue,
  });

  cursorY -= 24;
  currentPage.drawText('MERIDIAN CAIE TOPICAL WORKSHEET', {
    x: marginX,
    y: cursorY,
    size: 9.5,
    font: fontBold,
    color: brandBlue,
  });

  const dateStr = new Date().toISOString().slice(0, 10);
  const dateLabel = `Compiled ${dateStr}`;
  currentPage.drawText(dateLabel, {
    x: pageW - marginX - fontRegular.widthOfTextAtSize(dateLabel, 8.5),
    y: cursorY,
    size: 8.5,
    font: fontRegular,
    color: muted,
  });

  cursorY -= 26;
  const heading = sanitizePdfText(
    worksheetTitle || `${subject} ${subjectName} — Topical Practice`
  );
  currentPage.drawText(heading, {
    x: marginX,
    y: cursorY,
    size: 19,
    font: fontBold,
    color: ink,
  });

  cursorY -= 16;
  const topicLines = wrapTextToWidth(`Topics: ${topicText}`, fontRegular, 9.5, contentW).slice(0, 2);
  for (const line of topicLines) {
    currentPage.drawText(line, {
      x: marginX,
      y: cursorY,
      size: 9.5,
      font: fontRegular,
      color: muted,
    });
    cursorY -= 13;
  }

  // Metadata summary box (Questions, Total Marks, Time Allowed, Years)
  cursorY -= 6;
  const boxH = 42;
  currentPage.drawRectangle({
    x: marginX,
    y: cursorY - boxH,
    width: contentW,
    height: boxH,
    color: pillBg,
    borderColor: rule,
    borderWidth: 0.75,
  });

  const metaCols = [
    { label: 'QUESTIONS', value: `${stats.count}` },
    { label: 'TOTAL MARKS', value: `${stats.totalMarks}` },
    { label: 'TIME ALLOWED', value: `~${stats.estimatedMinutes} mins` },
    { label: 'SERIES', value: sanitizePdfText(yearSummary || '2022–2026') },
  ];
  const colW = contentW / metaCols.length;
  metaCols.forEach((col, idx) => {
    const x = marginX + idx * colW + 12;
    currentPage.drawText(col.label, {
      x,
      y: cursorY - 15,
      size: 7,
      font: fontBold,
      color: muted,
    });
    currentPage.drawText(col.value, {
      x,
      y: cursorY - 31,
      size: 11.5,
      font: fontBold,
      color: ink,
    });
  });

  cursorY -= boxH + 16;

  // Candidate Name / Score line
  currentPage.drawText('Name: ____________________________________', {
    x: marginX,
    y: cursorY,
    size: 9,
    font: fontRegular,
    color: muted,
  });
  currentPage.drawText('Date: ________________', {
    x: marginX + 245,
    y: cursorY,
    size: 9,
    font: fontRegular,
    color: muted,
  });
  currentPage.drawText(`Score: _____ / ${stats.totalMarks}`, {
    x: pageW - marginX - 102,
    y: cursorY,
    size: 9,
    font: fontBold,
    color: ink,
  });

  cursorY -= 12;
  currentPage.drawLine({
    start: { x: marginX, y: cursorY },
    end: { x: pageW - marginX, y: cursorY },
    thickness: 0.75,
    color: rule,
  });
  cursorY -= 16;

  const drawClipHeaderBar = (
    page: PDFPage,
    yTop: number,
    leftText: string,
    rightText: string,
    isAppendix = false
  ): number => {
    const barH = 20;
    page.drawRectangle({
      x: marginX,
      y: yTop - barH,
      width: contentW,
      height: barH,
      color: isAppendix ? rgb(238 / 255, 245 / 255, 255 / 255) : pillBg,
      borderColor: rule,
      borderWidth: 0.6,
    });
    const safeLeft = sanitizePdfText(leftText);
    const safeRight = sanitizePdfText(rightText);
    page.drawText(safeLeft, {
      x: marginX + 8,
      y: yTop - 13.5,
      size: 8.5,
      font: fontBold,
      color: isAppendix ? brandBlue : ink,
    });
    const rw = fontRegular.widthOfTextAtSize(safeRight, 8);
    page.drawText(safeRight, {
      x: pageW - marginX - rw - 8,
      y: yTop - 13.5,
      size: 8,
      font: fontRegular,
      color: muted,
    });
    return yTop - barH - 8;
  };

  const includedIds: string[] = [];
  const missingClipIds: string[] = [];

  for (let i = 0; i < selectedEntries.length; i += 1) {
    const entry = selectedEntries[i];
    const clipBytes = await resolvePdfBytes(entry.pdfPath, entry.pdfBase64, {
      localPdfBytesMap,
      cdnBaseUrl,
      fetchFn,
    });

    const qNum = i + 1;
    const topicLabel = entry.chapterIds[0] ? chapterLabels[entry.chapterIds[0]] || entry.chapterIds[0] : '';
    const paperBadge = getComponentDisplayLabel(entry.component, subject);
    const leftHeader = `Q${qNum}  |  ${entry.paperCode}  |  ${paperBadge}  |  ${entry.questionNumber}`;
    const rightHeader = `${topicLabel ? `${topicLabel}  |  ` : ''}${entry.marks} ${entry.marks === 1 ? 'mark' : 'marks'}`;

    if (!clipBytes) {
      missingClipIds.push(entry.id);
      if (cursorY - 56 < bottomMargin) {
        currentPage = addPage();
        cursorY = pageH - topMargin;
      }
      cursorY = drawClipHeaderBar(currentPage, cursorY, leftHeader, rightHeader);
      const notice = `Vector PDF clip unavailable (${entry.pdfPath || 'missing source'}).`;
      currentPage.drawText(sanitizePdfText(notice), {
        x: marginX + 8,
        y: cursorY - 12,
        size: 8.5,
        font: fontRegular,
        color: muted,
      });
      cursorY -= 32;
      continue;
    }

    let srcDoc: PDFDocument;
    try {
      srcDoc = await PDFDocument.load(clipBytes, { ignoreEncryption: true });
    } catch {
      missingClipIds.push(entry.id);
      continue;
    }

    const pageIndices = srcDoc.getPageIndices();
    const inspectedPages = await inspectAndFilterClipPages(clipBytes, pageIndices, {
      paper1McqOnly: isPaper1McqEntry(entry),
    });
    const filteredPageIndices = inspectedPages.map((item) => item.pageIndex);
    const embeddedPages = await pdfDoc.embedPdf(srcDoc, filteredPageIndices);
    includedIds.push(entry.id);

    for (let p = 0; p < embeddedPages.length; p += 1) {
      const embedded = embeddedPages[p];
      const inspection = inspectedPages[p];
      const maxEmbedW = contentW;
      const maxEmbedHFull = pageH - topMargin - bottomMargin - 30;

      // Scale down proportionally to fit within content width (never distort vector aspect ratio)
      let scale = Math.min(maxEmbedW / embedded.width, 1);
      if (embedded.height * scale > maxEmbedHFull) {
        scale = maxEmbedHFull / embedded.height;
      }
      const drawW = embedded.width * scale;
      const drawH = embedded.height * scale;

      const neededH = drawH + 34;
      if (cursorY - neededH < bottomMargin) {
        currentPage = addPage();
        cursorY = pageH - topMargin;
      }

      const barLeft = p === 0 ? leftHeader : `${leftHeader} (cont.)`;
      cursorY = drawClipHeaderBar(currentPage, cursorY, barLeft, rightHeader);

      const offsetX = marginX + (contentW - drawW) / 2;
      const drawBottomY = cursorY - drawH;
      currentPage.drawPage(embedded, {
        x: offsetX,
        y: drawBottomY,
        width: drawW,
        height: drawH,
      });

      drawClipPageMasks(currentPage, offsetX, drawBottomY, drawW, drawH, scale, inspection);

      cursorY -= drawH + 18;
    }
  }

  // Optional Answer Key / Mark Scheme Appendix
  if (includeAnswerKey && selectedEntries.length > 0) {
    let msPage = addPage();
    let msY = pageH - topMargin;

    msPage.drawRectangle({
      x: marginX,
      y: msY - 4,
      width: contentW,
      height: 4,
      color: brandBlue,
    });
    msY -= 24;
    msPage.drawText('OFFICIAL ANSWER KEY & MARK SCHEME APPENDIX', {
      x: marginX,
      y: msY,
      size: 13,
      font: fontBold,
      color: ink,
    });
    msY -= 15;
    msPage.drawText(
      sanitizePdfText(`${subject} ${subjectName}  |  ${selectedEntries.length} questions  |  ${stats.totalMarks} total marks`),
      {
        x: marginX,
        y: msY,
        size: 9,
        font: fontRegular,
        color: muted,
      }
    );
    msY -= 18;

    const textEntries = selectedEntries
      .map((entry, idx) => ({ entry, qNum: idx + 1 }))
      .filter(({ entry }) => Boolean(entry.answerKey || entry.markSchemeText));

    if (textEntries.length > 0) {
      // Summary header row
      msPage.drawRectangle({
        x: marginX,
        y: msY - 18,
        width: contentW,
        height: 18,
        color: pillBg,
        borderColor: rule,
        borderWidth: 0.6,
      });
      msPage.drawText('Q#', { x: marginX + 8, y: msY - 12.5, size: 8, font: fontBold, color: muted });
      msPage.drawText('PAPER REF', { x: marginX + 42, y: msY - 12.5, size: 8, font: fontBold, color: muted });
      msPage.drawText('MARKS', { x: marginX + 182, y: msY - 12.5, size: 8, font: fontBold, color: muted });
      msPage.drawText('ANSWER / MARKING KEY', { x: marginX + 230, y: msY - 12.5, size: 8, font: fontBold, color: muted });
      msY -= 22;

      for (const { entry, qNum } of textEntries) {
        const keyText = entry.answerKey && entry.markSchemeText
          ? `${entry.answerKey} -- ${entry.markSchemeText}`
          : entry.answerKey || entry.markSchemeText || '';
        const wrapped = wrapTextToWidth(keyText, fontRegular, 8.5, contentW - 238);
        const rowH = Math.max(18, wrapped.length * 11.5 + 7);
        if (msY - rowH < bottomMargin) {
          msPage = addPage();
          msY = pageH - topMargin;
        }
        const paperBadge = getComponentDisplayLabel(entry.component, subject);
        msPage.drawText(`Q${qNum}`, { x: marginX + 8, y: msY - 11, size: 8.5, font: fontBold, color: ink });
        msPage.drawText(sanitizePdfText(`${entry.paperCode} · ${paperBadge} · ${entry.questionNumber}`), {
          x: marginX + 42,
          y: msY - 11,
          size: 8,
          font: fontRegular,
          color: muted,
        });
        msPage.drawText(`${entry.marks}`, {
          x: marginX + 190,
          y: msY - 11,
          size: 8.5,
          font: fontRegular,
          color: ink,
        });
        wrapped.forEach((line, li) => {
          msPage.drawText(line, {
            x: marginX + 230,
            y: msY - 11 - li * 11.5,
            size: 8.5,
            font: fontRegular,
            color: ink,
          });
        });
        msY -= rowH;
        msPage.drawLine({
          start: { x: marginX, y: msY },
          end: { x: pageW - marginX, y: msY },
          thickness: 0.4,
          color: rule,
        });
      }
      msY -= 14;
    }

    // Embedded vector Mark Scheme clips when provided in manifest/zip
    for (let i = 0; i < selectedEntries.length; i += 1) {
      const entry = selectedEntries[i];
      if (!entry.msPdfPath && !entry.msPdfBase64) continue;
      const msBytes = await resolvePdfBytes(entry.msPdfPath, entry.msPdfBase64, {
        localPdfBytesMap,
        cdnBaseUrl,
        fetchFn,
      });
      if (!msBytes) continue;

      let msDoc: PDFDocument;
      try {
        msDoc = await PDFDocument.load(msBytes, { ignoreEncryption: true });
      } catch {
        continue;
      }

      const msPageIndices = msDoc.getPageIndices();
      const inspectedMsPages = await inspectAndFilterClipPages(msBytes, msPageIndices);
      const filteredMsPageIndices = inspectedMsPages.map((item) => item.pageIndex);
      const embeddedMsPages = await pdfDoc.embedPdf(msDoc, filteredMsPageIndices);
      for (let p = 0; p < embeddedMsPages.length; p += 1) {
        const embedded = embeddedMsPages[p];
        const inspection = inspectedMsPages[p];
        const maxEmbedHFull = pageH - topMargin - bottomMargin - 30;
        let scale = Math.min(contentW / embedded.width, 1);
        if (embedded.height * scale > maxEmbedHFull) {
          scale = maxEmbedHFull / embedded.height;
        }
        const drawW = embedded.width * scale;
        const drawH = embedded.height * scale;

        if (msY - (drawH + 34) < bottomMargin) {
          msPage = addPage();
          msY = pageH - topMargin;
        }

        const msPaperBadge = getComponentDisplayLabel(entry.component, subject);
        const label = p === 0
          ? `Q${i + 1} Mark Scheme  |  ${entry.paperCode}  |  ${msPaperBadge}  |  ${entry.questionNumber}`
          : `Q${i + 1} Mark Scheme (cont.)  |  ${entry.paperCode}`;
        msY = drawClipHeaderBar(msPage, msY, label, `${entry.marks} marks`, true);
        const msOffsetX = marginX + (contentW - drawW) / 2;
        const msBottomY = msY - drawH;
        msPage.drawPage(embedded, {
          x: msOffsetX,
          y: msBottomY,
          width: drawW,
          height: drawH,
        });
        drawClipPageMasks(msPage, msOffsetX, msBottomY, drawW, drawH, scale, inspection);
        msY -= drawH + 16;
      }
    }

    if (
      textEntries.length === 0 &&
      selectedEntries.every((e) => !e.msPdfPath && !e.msPdfBase64)
    ) {
      msPage.drawText(
        'No answer keys or mark scheme PDF clips were included in the loaded manifest for these questions.',
        {
          x: marginX,
          y: msY - 12,
          size: 9,
          font: fontRegular,
          color: muted,
        }
      );
    }
  }

  // Stamp clean footers on every page
  const totalPages = pdfDoc.getPageCount();
  for (let i = 0; i < totalPages; i += 1) {
    const p = pdfDoc.getPage(i);
    const leftFooter = sanitizePdfText(`Meridian CAIE Topical Worksheet  |  ${subject} ${subjectName}`);
    const rightFooter = `Page ${i + 1} of ${totalPages}`;
    p.drawLine({
      start: { x: marginX, y: 28 },
      end: { x: pageW - marginX, y: 28 },
      thickness: 0.4,
      color: rule,
    });
    p.drawText(leftFooter, {
      x: marginX,
      y: 16,
      size: 7.5,
      font: fontRegular,
      color: muted,
    });
    p.drawText(rightFooter, {
      x: pageW - marginX - fontRegular.widthOfTextAtSize(rightFooter, 7.5),
      y: 16,
      size: 7.5,
      font: fontRegular,
      color: muted,
    });
  }

  const pdfBytes = await pdfDoc.save();
  const safeNameSlug = subject.toLowerCase();
  const stamp = new Date().toISOString().slice(0, 10);
  const fileName = `meridian-caie-${safeNameSlug}-topical-${stats.count}q-${stamp}.pdf`;

  return {
    pdfBytes,
    fileName,
    includedIds,
    missingClipIds,
    pageCount: totalPages,
    totalMarks: stats.totalMarks,
    estimatedMinutes: stats.estimatedMinutes,
  };
}

export function hasMarkSchemeContent(entries: ReadonlyArray<TopicalQuestionEntry>): boolean {
  return entries.some((e) => Boolean(e.answerKey || e.markSchemeText || e.msPdfPath || e.msPdfBase64));
}

export async function buildTopicalMarkSchemePdf(
  options: Omit<WorksheetBuildOptions, 'includeAnswerKey'>
): Promise<WorksheetBuildResult> {
  const {
    subject,
    subjectName,
    selectedEntries,
    cdnBaseUrl,
    localPdfBytesMap,
    fetchFn,
  } = options;

  const pdfDoc = await PDFDocument.create();
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const [pageW, pageH] = PageSizes.A4;
  const marginX = 36;
  const topMargin = 36;
  const bottomMargin = 40;
  const contentW = pageW - marginX * 2;

  const brandBlue = rgb(0 / 255, 113 / 255, 227 / 255);
  const ink = rgb(29 / 255, 29 / 255, 31 / 255);
  const muted = rgb(110 / 255, 110 / 255, 115 / 255);
  const rule = rgb(226 / 255, 228 / 255, 233 / 255);
  const pillBg = rgb(244 / 255, 246 / 255, 250 / 255);

  const stats = computeWorksheetStats(selectedEntries);
  const addPage = (): PDFPage => pdfDoc.addPage(PageSizes.A4);

  let msPage = addPage();
  let msY = pageH - topMargin;

  msPage.drawRectangle({
    x: marginX,
    y: msY - 4,
    width: contentW,
    height: 4,
    color: brandBlue,
  });
  msY -= 24;
  msPage.drawText('OFFICIAL ANSWER KEY & MARK SCHEME', {
    x: marginX,
    y: msY,
    size: 14,
    font: fontBold,
    color: ink,
  });
  msY -= 16;
  msPage.drawText(
    sanitizePdfText(`${subject} ${subjectName}  |  ${selectedEntries.length} questions  |  ${stats.totalMarks} total marks`),
    {
      x: marginX,
      y: msY,
      size: 9,
      font: fontRegular,
      color: muted,
    }
  );
  msY -= 20;

  const drawMsBar = (page: PDFPage, yTop: number, leftText: string, rightText: string): number => {
    const barH = 20;
    page.drawRectangle({
      x: marginX,
      y: yTop - barH,
      width: contentW,
      height: barH,
      color: rgb(238 / 255, 245 / 255, 255 / 255),
      borderColor: rule,
      borderWidth: 0.6,
    });
    const safeLeft = sanitizePdfText(leftText);
    const safeRight = sanitizePdfText(rightText);
    page.drawText(safeLeft, {
      x: marginX + 8,
      y: yTop - 13.5,
      size: 8.5,
      font: fontBold,
      color: brandBlue,
    });
    const rw = fontRegular.widthOfTextAtSize(safeRight, 8);
    page.drawText(safeRight, {
      x: pageW - marginX - rw - 8,
      y: yTop - 13.5,
      size: 8,
      font: fontRegular,
      color: muted,
    });
    return yTop - barH - 8;
  };

  const textEntries = selectedEntries
    .map((entry, idx) => ({ entry, qNum: idx + 1 }))
    .filter(({ entry }) => Boolean(entry.answerKey || entry.markSchemeText));

  if (textEntries.length > 0) {
    msPage.drawRectangle({
      x: marginX,
      y: msY - 18,
      width: contentW,
      height: 18,
      color: pillBg,
      borderColor: rule,
      borderWidth: 0.6,
    });
    msPage.drawText('Q#', { x: marginX + 8, y: msY - 12.5, size: 8, font: fontBold, color: muted });
    msPage.drawText('PAPER REF', { x: marginX + 42, y: msY - 12.5, size: 8, font: fontBold, color: muted });
    msPage.drawText('MARKS', { x: marginX + 182, y: msY - 12.5, size: 8, font: fontBold, color: muted });
    msPage.drawText('ANSWER / MARKING KEY', { x: marginX + 230, y: msY - 12.5, size: 8, font: fontBold, color: muted });
    msY -= 22;

    for (const { entry, qNum } of textEntries) {
      const keyText = entry.answerKey && entry.markSchemeText
        ? `${entry.answerKey} -- ${entry.markSchemeText}`
        : entry.answerKey || entry.markSchemeText || '';
      const wrapped = wrapTextToWidth(keyText, fontRegular, 8.5, contentW - 238);
      const rowH = Math.max(18, wrapped.length * 11.5 + 7);
      if (msY - rowH < bottomMargin) {
        msPage = addPage();
        msY = pageH - topMargin;
      }
      const paperBadge = getComponentDisplayLabel(entry.component, subject);
      msPage.drawText(`Q${qNum}`, { x: marginX + 8, y: msY - 11, size: 8.5, font: fontBold, color: ink });
      msPage.drawText(sanitizePdfText(`${entry.paperCode} · ${paperBadge} · ${entry.questionNumber}`), {
        x: marginX + 42,
        y: msY - 11,
        size: 8,
        font: fontRegular,
        color: muted,
      });
      msPage.drawText(`${entry.marks}`, {
        x: marginX + 190,
        y: msY - 11,
        size: 8.5,
        font: fontRegular,
        color: ink,
      });
      wrapped.forEach((line, li) => {
        msPage.drawText(line, {
          x: marginX + 230,
          y: msY - 11 - li * 11.5,
          size: 8.5,
          font: fontRegular,
          color: ink,
        });
      });
      msY -= rowH;
      msPage.drawLine({
        start: { x: marginX, y: msY },
        end: { x: pageW - marginX, y: msY },
        thickness: 0.4,
        color: rule,
      });
    }
    msY -= 14;
  }

  const includedIds: string[] = [];
  const missingClipIds: string[] = [];

  for (let i = 0; i < selectedEntries.length; i += 1) {
    const entry = selectedEntries[i];
    if (entry.answerKey || entry.markSchemeText) {
      includedIds.push(entry.id);
    }
    if (!entry.msPdfPath && !entry.msPdfBase64) continue;
    const msBytes = await resolvePdfBytes(entry.msPdfPath, entry.msPdfBase64, {
      localPdfBytesMap,
      cdnBaseUrl,
      fetchFn,
    });
    if (!msBytes) {
      missingClipIds.push(entry.id);
      continue;
    }

    let msDoc: PDFDocument;
    try {
      msDoc = await PDFDocument.load(msBytes, { ignoreEncryption: true });
    } catch {
      missingClipIds.push(entry.id);
      continue;
    }

    if (!includedIds.includes(entry.id)) {
      includedIds.push(entry.id);
    }

    const msPageIndices = msDoc.getPageIndices();
    const inspectedMsPages = await inspectAndFilterClipPages(msBytes, msPageIndices);
    const filteredMsPageIndices = inspectedMsPages.map((item) => item.pageIndex);
    const embeddedMsPages = await pdfDoc.embedPdf(msDoc, filteredMsPageIndices);
    for (let p = 0; p < embeddedMsPages.length; p += 1) {
      const embedded = embeddedMsPages[p];
      const inspection = inspectedMsPages[p];
      const maxEmbedHFull = pageH - topMargin - bottomMargin - 30;
      let scale = Math.min(contentW / embedded.width, 1);
      if (embedded.height * scale > maxEmbedHFull) {
        scale = maxEmbedHFull / embedded.height;
      }
      const drawW = embedded.width * scale;
      const drawH = embedded.height * scale;

      if (msY - (drawH + 34) < bottomMargin) {
        msPage = addPage();
        msY = pageH - topMargin;
      }

      const msPaperBadge = getComponentDisplayLabel(entry.component, subject);
      const label = p === 0
        ? `Q${i + 1} Mark Scheme  |  ${entry.paperCode}  |  ${msPaperBadge}  |  ${entry.questionNumber}`
        : `Q${i + 1} Mark Scheme (cont.)  |  ${entry.paperCode}`;
      msY = drawMsBar(msPage, msY, label, `${entry.marks} marks`);
      const msOffsetX = marginX + (contentW - drawW) / 2;
      const msBottomY = msY - drawH;
      msPage.drawPage(embedded, {
        x: msOffsetX,
        y: msBottomY,
        width: drawW,
        height: drawH,
      });
      drawClipPageMasks(msPage, msOffsetX, msBottomY, drawW, drawH, scale, inspection);
      msY -= drawH + 16;
    }
  }

  const totalPages = pdfDoc.getPageCount();
  for (let i = 0; i < totalPages; i += 1) {
    const p = pdfDoc.getPage(i);
    const leftFooter = sanitizePdfText(`Meridian CAIE Mark Scheme  |  ${subject} ${subjectName}`);
    const rightFooter = `Page ${i + 1} of ${totalPages}`;
    p.drawLine({
      start: { x: marginX, y: 28 },
      end: { x: pageW - marginX, y: 28 },
      thickness: 0.4,
      color: rule,
    });
    p.drawText(leftFooter, {
      x: marginX,
      y: 16,
      size: 7.5,
      font: fontRegular,
      color: muted,
    });
    p.drawText(rightFooter, {
      x: pageW - marginX - fontRegular.widthOfTextAtSize(rightFooter, 7.5),
      y: 16,
      size: 7.5,
      font: fontRegular,
      color: muted,
    });
  }

  const pdfBytes = await pdfDoc.save();
  const safeNameSlug = subject.toLowerCase();
  const stamp = new Date().toISOString().slice(0, 10);
  const fileName = `meridian-caie-${safeNameSlug}-mark-scheme-${stats.count}q-${stamp}.pdf`;

  return {
    pdfBytes,
    fileName,
    includedIds,
    missingClipIds,
    pageCount: totalPages,
    totalMarks: stats.totalMarks,
    estimatedMinutes: stats.estimatedMinutes,
  };
}

export const TOPICAL_PDF_DB_NAME = 'meridian_topical_pdfs_v1';
export const TOPICAL_PDF_STORE_NAME = 'pdfs';
const MAX_STORED_TOPICAL_PDFS = 24;

export interface StoredTopicalPdfRecord {
  id: string;
  title: string;
  fileName: string;
  pdfBytes: Uint8Array;
  pageCount?: number;
  totalMarks?: number;
  estimatedMinutes?: number;
  kind?: 'worksheet' | 'markscheme' | 'combined';
  createdAt: string;
}

export function createTopicalPdfViewerUrl(id: string): string {
  const basePath =
    typeof window !== 'undefined' && window.location?.pathname
      ? window.location.pathname
      : '/';
  const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
  return `${normalizedBase}?view=topical-pdf&id=${encodeURIComponent(id)}`;
}

function generateStoredPdfId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `pdf-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function openTopicalPdfDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser environment.'));
      return;
    }
    const req = indexedDB.open(TOPICAL_PDF_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(TOPICAL_PDF_STORE_NAME)) {
        const store = db.createObjectStore(TOPICAL_PDF_STORE_NAME, { keyPath: 'id' });
        store.createIndex('createdAt', 'createdAt', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error('Failed to open topical PDF database.'));
  });
}

function normalizeStoredPdfBytes(raw: unknown): Uint8Array | null {
  if (raw instanceof Uint8Array) {
    return new Uint8Array(raw);
  }
  if (raw instanceof ArrayBuffer) {
    return new Uint8Array(raw);
  }
  if (ArrayBuffer.isView(raw)) {
    return new Uint8Array(raw.buffer, raw.byteOffset, raw.byteLength);
  }
  return null;
}

export async function saveTopicalPdfRecord(
  input: Omit<StoredTopicalPdfRecord, 'id' | 'createdAt'> & {
    id?: string;
    createdAt?: string;
  }
): Promise<StoredTopicalPdfRecord> {
  const safeCopy = new Uint8Array(input.pdfBytes.byteLength);
  safeCopy.set(input.pdfBytes);
  const record: StoredTopicalPdfRecord = {
    id: input.id || generateStoredPdfId(),
    title: input.title,
    fileName: input.fileName,
    pdfBytes: safeCopy,
    pageCount: input.pageCount,
    totalMarks: input.totalMarks,
    estimatedMinutes: input.estimatedMinutes,
    kind: input.kind,
    createdAt: input.createdAt || new Date().toISOString(),
  };

  const db = await openTopicalPdfDatabase();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(TOPICAL_PDF_STORE_NAME, 'readwrite');
      const store = tx.objectStore(TOPICAL_PDF_STORE_NAME);
      store.put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to store PDF in IndexedDB.'));
    });

    // Keep IndexedDB bounded to the newest MAX_STORED_TOPICAL_PDFS entries
    const allRecords = await new Promise<Array<{ id: string; createdAt: string }>>((resolve) => {
      const tx = db.transaction(TOPICAL_PDF_STORE_NAME, 'readonly');
      const store = tx.objectStore(TOPICAL_PDF_STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = Array.isArray(req.result) ? req.result : [];
        resolve(
          rows
            .map((r) => ({
              id: String((r as StoredTopicalPdfRecord).id || ''),
              createdAt: String((r as StoredTopicalPdfRecord).createdAt || ''),
            }))
            .filter((r) => r.id.length > 0 && r.id !== record.id)
        );
      };
      req.onerror = () => resolve([]);
    });

    if (allRecords.length >= MAX_STORED_TOPICAL_PDFS) {
      allRecords.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      const excessCount = allRecords.length - (MAX_STORED_TOPICAL_PDFS - 1);
      const toDelete = allRecords.slice(0, Math.max(0, excessCount));
      if (toDelete.length > 0) {
        await new Promise<void>((resolve) => {
          const tx = db.transaction(TOPICAL_PDF_STORE_NAME, 'readwrite');
          const store = tx.objectStore(TOPICAL_PDF_STORE_NAME);
          for (const item of toDelete) {
            store.delete(item.id);
          }
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
        });
      }
    }
  } finally {
    db.close();
  }

  return record;
}

export async function getTopicalPdfRecord(id: string): Promise<StoredTopicalPdfRecord | null> {
  if (!id || typeof indexedDB === 'undefined') return null;
  const db = await openTopicalPdfDatabase();
  try {
    return await new Promise<StoredTopicalPdfRecord | null>((resolve, reject) => {
      const tx = db.transaction(TOPICAL_PDF_STORE_NAME, 'readonly');
      const store = tx.objectStore(TOPICAL_PDF_STORE_NAME);
      const req = store.get(id);
      req.onsuccess = () => {
        const raw = req.result as (Omit<StoredTopicalPdfRecord, 'pdfBytes'> & { pdfBytes?: unknown }) | undefined;
        if (!raw) {
          resolve(null);
          return;
        }
        const pdfBytes = normalizeStoredPdfBytes(raw.pdfBytes);
        if (!pdfBytes || pdfBytes.byteLength === 0) {
          resolve(null);
          return;
        }
        resolve({
          id: raw.id,
          title: raw.title || raw.fileName || 'Topical Worksheet',
          fileName: raw.fileName || 'meridian-topical-worksheet.pdf',
          pdfBytes,
          pageCount: raw.pageCount,
          totalMarks: raw.totalMarks,
          estimatedMinutes: raw.estimatedMinutes,
          kind: raw.kind,
          createdAt: raw.createdAt || '',
        });
      };
      req.onerror = () => reject(req.error ?? new Error('Failed to load PDF from IndexedDB.'));
    });
  } finally {
    db.close();
  }
}

export async function deleteTopicalPdfRecord(id: string): Promise<void> {
  if (!id || typeof indexedDB === 'undefined') return;
  const db = await openTopicalPdfDatabase();
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(TOPICAL_PDF_STORE_NAME, 'readwrite');
      tx.objectStore(TOPICAL_PDF_STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } finally {
    db.close();
  }
}

export function triggerPdfDownload(pdfBytes: Uint8Array, fileName: string): string {
  const copy = new Uint8Array(pdfBytes.byteLength);
  copy.set(pdfBytes);
  const blob = new Blob([copy], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (typeof window !== 'undefined') {
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 60_000);
  }
  return url;
}
