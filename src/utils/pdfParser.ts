import type { ExamSession, PastPaper, RecentLocalPdf, SubjectCode } from '../types/caie';
import { SUBJECTS } from '../data/subjects';
import { computeThresholdPct } from './caieLogic';

export interface ParsedCambridgePdf {
  fileName: string;
  subject: SubjectCode | null;
  subjectName: string | null;
  role: 'qp' | 'ms' | 'er' | 'gt' | 'other';
  session: ExamSession | null;
  sessionCode: 'F/M' | 'M/J' | 'O/N' | null;
  year: number | null;
  paperNumber: string | null;
  paperMajor: string | null;
  variant: number | null;
  paperCode: string | null;
  displayLabel: string;
  thresholdA: number | null;
  maxMarks: number | null;
  thresholdPct: number | null;
  thresholdLabel: string | null;
  thresholdIsExact: boolean;
}

const VALID_SUBJECTS: SubjectCode[] = ['9701', '9702', '9708', '9709'];

function mapSessionChar(ch: string): { session: ExamSession; code: 'F/M' | 'M/J' | 'O/N' } | null {
  const lower = ch.toLowerCase();
  if (lower === 'm') return { session: 'Feb/March', code: 'F/M' };
  if (lower === 's') return { session: 'May/June', code: 'M/J' };
  if (lower === 'w') return { session: 'Oct/Nov', code: 'O/N' };
  return null;
}

function mapRole(raw: string): ParsedCambridgePdf['role'] {
  const lower = raw.toLowerCase();
  if (lower === 'qp' || lower === 'in') return 'qp';
  if (lower === 'ms') return 'ms';
  if (lower === 'er') return 'er';
  if (lower === 'gt') return 'gt';
  return 'other';
}

function resolveThreshold(
  subject: SubjectCode | null,
  session: ExamSession | null,
  year: number | null,
  paperMajor: string | null,
  variant: number | null,
  papers: PastPaper[]
): Pick<
  ParsedCambridgePdf,
  'thresholdA' | 'maxMarks' | 'thresholdPct' | 'thresholdLabel' | 'thresholdIsExact'
> {
  if (!subject) {
    return {
      thresholdA: null,
      maxMarks: null,
      thresholdPct: null,
      thresholdLabel: null,
      thresholdIsExact: false,
    };
  }

  const subjectPapers = papers.filter((p) => p.subject === subject);
  if (subjectPapers.length === 0) {
    return {
      thresholdA: null,
      maxMarks: null,
      thresholdPct: null,
      thresholdLabel: null,
      thresholdIsExact: false,
    };
  }

  // Exact match by session + year + paper major + variant
  if (session && year && paperMajor) {
    const exact = subjectPapers.find((p) => {
      const pMajor = p.paperCode.split('/')[1]?.[0];
      return (
        p.session === session &&
        p.year === year &&
        pMajor === paperMajor &&
        (variant == null || p.variant === variant)
      );
    });
    if (exact) {
      const pct = computeThresholdPct(exact.thresholdA, exact.maxMarks);
      return {
        thresholdA: exact.thresholdA,
        maxMarks: exact.maxMarks,
        thresholdPct: pct,
        thresholdLabel: `Grade A: ${exact.thresholdA}/${exact.maxMarks} (${pct}%)`,
        thresholdIsExact: true,
      };
    }
  }

  // Fallback: component average from bundled papers
  const sameMajor = paperMajor
    ? subjectPapers.filter((p) => p.paperCode.split('/')[1]?.[0] === paperMajor)
    : [];
  const pool = sameMajor.length > 0 ? sameMajor : subjectPapers;
  const avgPct = Math.round(
    pool.reduce((sum, p) => sum + computeThresholdPct(p.thresholdA, p.maxMarks), 0) / pool.length
  );
  const avgMax = pool[0].maxMarks;
  const estA = Math.round((avgPct / 100) * avgMax);

  return {
    thresholdA: estA,
    maxMarks: avgMax,
    thresholdPct: avgPct,
    thresholdLabel:
      sameMajor.length > 0
        ? `Avg P${paperMajor} Grade A: ~${avgPct}%`
        : `Avg ${subject} Grade A: ~${avgPct}%`,
    thresholdIsExact: false,
  };
}

/**
 * Parses standard Cambridge International (CAIE) PDF filenames such as:
 *   9701_m24_qp_22.pdf
 *   9702_s24_ms_42.pdf
 *   9709_w23_qp_12.pdf
 *   9701_22_M_J_24.pdf
 */
export function parseCambridgePdfFilename(
  fileName: string,
  papers: PastPaper[]
): ParsedCambridgePdf {
  const cleanName = fileName.split(/[\\/]/).pop() ?? fileName;
  const base = cleanName.replace(/\.pdf$/i, '').trim();

  // Pattern 1: standard download code, e.g. 9701_m24_qp_22 or 9701-s24-ms-42
  const standardMatch = base.match(
    /(?:^|[^0-9])(\d{4})[_\-\s]+([msw])(\d{2})[_\-\s]+(qp|ms|er|gt|in)(?:[_\-\s]+(\d{1,2}))?/i
  );

  // Pattern 2: slash/underscore paper code, e.g. 9701_22_M_J_24
  const altMatch = !standardMatch
    ? base.match(/(?:^|[^0-9])(\d{4})[_\-\s]+(\d{2})[_\-\s]+([FMO])[_\-\s]+([MJN])[_\-\s]+(\d{2})/i)
    : null;

  // Pattern 3: loose fallback matching just a 4-digit syllabus code and role
  const looseSubject = !standardMatch && !altMatch ? base.match(/(9701|9702|9708|9709)/) : null;
  const looseRole = !standardMatch && !altMatch ? base.match(/[_\-\s](qp|ms|er|gt)[_\-\s.]/i) : null;

  let subject: SubjectCode | null = null;
  let role: ParsedCambridgePdf['role'] = 'other';
  let sessionInfo: { session: ExamSession; code: 'F/M' | 'M/J' | 'O/N' } | null = null;
  let year: number | null = null;
  let paperNumber: string | null = null;

  if (standardMatch) {
    const rawSubj = standardMatch[1] as SubjectCode;
    subject = VALID_SUBJECTS.includes(rawSubj) ? rawSubj : null;
    sessionInfo = mapSessionChar(standardMatch[2]);
    const yy = Number(standardMatch[3]);
    year = yy >= 90 ? 1900 + yy : 2000 + yy;
    role = mapRole(standardMatch[4]);
    paperNumber = standardMatch[5] ? standardMatch[5].padStart(2, '0') : null;
  } else if (altMatch) {
    const rawSubj = altMatch[1] as SubjectCode;
    subject = VALID_SUBJECTS.includes(rawSubj) ? rawSubj : null;
    paperNumber = altMatch[2];
    const s1 = altMatch[3].toUpperCase();
    const s2 = altMatch[4].toUpperCase();
    if (s1 === 'F' && s2 === 'M') sessionInfo = { session: 'Feb/March', code: 'F/M' };
    else if (s1 === 'M' && s2 === 'J') sessionInfo = { session: 'May/June', code: 'M/J' };
    else if (s1 === 'O' && s2 === 'N') sessionInfo = { session: 'Oct/Nov', code: 'O/N' };
    const yy = Number(altMatch[5]);
    year = yy >= 90 ? 1900 + yy : 2000 + yy;
    role = /\bms\b/i.test(base) ? 'ms' : 'qp';
  } else if (looseSubject) {
    subject = looseSubject[1] as SubjectCode;
    if (looseRole) role = mapRole(looseRole[1]);
  }

  const subjectName = subject ? SUBJECTS[subject].name : null;
  const paperMajor = paperNumber ? paperNumber[0] : null;
  const variant =
    paperNumber && paperNumber.length === 2 && Number(paperNumber[1]) >= 1 && Number(paperNumber[1]) <= 3
      ? Number(paperNumber[1])
      : null;

  const yyStr = year ? String(year).slice(-2) : null;
  const paperCode =
    subject && paperNumber && sessionInfo && yyStr
      ? `${subject}/${paperNumber}/${sessionInfo.code}/${yyStr}`
      : subject && paperNumber
        ? `${subject}/${paperNumber}`
        : null;

  const parts: string[] = [];
  if (subject && subjectName) parts.push(`${subject} ${subjectName}`);
  if (sessionInfo && year) parts.push(`${sessionInfo.session} ${year}`);
  if (paperNumber) parts.push(`Paper ${paperNumber}`);

  const displayLabel = parts.length > 0 ? parts.join(' • ') : base || cleanName;
  const threshold = resolveThreshold(
    subject,
    sessionInfo?.session ?? null,
    year,
    paperMajor,
    variant,
    papers
  );

  return {
    fileName: cleanName,
    subject,
    subjectName,
    role,
    session: sessionInfo?.session ?? null,
    sessionCode: sessionInfo?.code ?? null,
    year,
    paperNumber,
    paperMajor,
    variant,
    paperCode,
    displayLabel,
    ...threshold,
  };
}

/**
 * Given 1 or 2 dropped PDF files, assigns Question Paper and Mark Scheme slots smartly.
 */
export function classifyPdfDropFiles(
  fileNames: string[],
  papers: PastPaper[]
): { qpIndex: number | null; msIndex: number | null } {
  const limited = fileNames.slice(0, 2);
  if (limited.length === 0) return { qpIndex: null, msIndex: null };
  if (limited.length === 1) {
    const parsed = parseCambridgePdfFilename(limited[0], papers);
    if (parsed.role === 'ms') return { qpIndex: null, msIndex: 0 };
    return { qpIndex: 0, msIndex: null };
  }

  const p0 = parseCambridgePdfFilename(limited[0], papers);
  const p1 = parseCambridgePdfFilename(limited[1], papers);

  if (p0.role === 'ms' && p1.role !== 'ms') {
    return { qpIndex: 1, msIndex: 0 };
  }
  if (p1.role === 'ms' && p0.role !== 'ms') {
    return { qpIndex: 0, msIndex: 1 };
  }
  return { qpIndex: 0, msIndex: 1 };
}

export function buildRecentPdfEntry(
  parsed: ParsedCambridgePdf,
  pairedMsFileName?: string,
  nowIso: string = new Date().toISOString()
): RecentLocalPdf {
  return {
    id: `${parsed.paperCode ?? parsed.fileName}-${parsed.role}`,
    fileName: parsed.fileName,
    pairedMsFileName,
    subject: parsed.subject,
    paperCode: parsed.paperCode,
    session: parsed.session,
    year: parsed.year,
    paperNumber: parsed.paperNumber,
    role: parsed.role,
    displayLabel: parsed.displayLabel,
    thresholdLabel: parsed.thresholdLabel,
    thresholdIsExact: parsed.thresholdIsExact,
    lastOpenedAt: nowIso,
  };
}

export function upsertRecentLocalPdf(
  existing: RecentLocalPdf[],
  entry: RecentLocalPdf,
  maxItems = 8
): RecentLocalPdf[] {
  const filtered = existing.filter(
    (item) => item.fileName.toLowerCase() !== entry.fileName.toLowerCase()
  );
  return [entry, ...filtered].slice(0, maxItems);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
