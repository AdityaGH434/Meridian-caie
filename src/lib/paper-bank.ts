import type { ExamSession, SubjectCode } from '../types/caie';
import { SUBJECTS } from '../data/subjects';

export type SessionChar = 'm' | 's' | 'w';
export type SessionCode = 'F/M' | 'M/J' | 'O/N';
export type PaperResourceType = 'qp' | 'ms' | 'er' | 'gt';

export interface PaperBankFiles {
  qp: string;
  ms: string;
  er: string;
  gt: string;
}

export interface PaperBankEntry {
  id: string;
  subject: SubjectCode;
  paperCode: string;
  componentNumber: number;
  componentLabel: string;
  shortComponent: string;
  level: 'AS' | 'A2';
  session: ExamSession;
  sessionChar: SessionChar;
  sessionCode: SessionCode;
  year: number;
  yr2: string;
  variant: 1 | 2 | 3;
  maxMarks: number;
  hasVerifiedThreshold: boolean;
  verifiedThresholdA: number | null;
  thresholdAPct: number | null;
  files: PaperBankFiles;
}

export interface PaperBankFilters {
  subject: SubjectCode;
  component: string | string[]; // 'ALL' or componentNumber string '1'..'6' or array of component numbers
  session: 'ALL' | ExamSession | ExamSession[];
  year: string | string[]; // 'ALL' or '2016'..'2026' or array of years
  variant: string | string[] | number[]; // 'ALL' | '1' | '2' | '3' or array of variants
  completedOnly?: boolean;
  searchQuery?: string;
}

interface ComponentSpec {
  number: number;
  label: string;
  shortLabel: string;
  level: 'AS' | 'A2';
  maxMarks: (year: number) => number;
}

export const PAPER_BANK_YEARS: readonly number[] = [
  2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016,
] as const;

export const PAPER_BANK_SESSIONS: ReadonlyArray<{
  session: ExamSession;
  char: SessionChar;
  code: SessionCode;
  variants: readonly (1 | 2 | 3)[];
}> = [
  { session: 'Feb/March', char: 'm', code: 'F/M', variants: [2] },
  { session: 'May/June', char: 's', code: 'M/J', variants: [1, 2, 3] },
  { session: 'Oct/Nov', char: 'w', code: 'O/N', variants: [1, 2, 3] },
] as const;

export const SUBJECT_COMPONENT_SPECS: Record<SubjectCode, readonly ComponentSpec[]> = {
  '9701': [
    { number: 1, label: 'Paper 1 MCQ', shortLabel: 'P1', level: 'AS', maxMarks: () => 40 },
    { number: 2, label: 'Paper 2 AS Structured', shortLabel: 'P2', level: 'AS', maxMarks: () => 60 },
    { number: 3, label: 'Paper 3 Practical', shortLabel: 'P3', level: 'AS', maxMarks: () => 40 },
    { number: 4, label: 'Paper 4 A2 Structured', shortLabel: 'P4', level: 'A2', maxMarks: () => 100 },
    { number: 5, label: 'Paper 5 Planning/Analysis', shortLabel: 'P5', level: 'A2', maxMarks: () => 30 },
  ],
  '9702': [
    { number: 1, label: 'Paper 1 MCQ', shortLabel: 'P1', level: 'AS', maxMarks: () => 40 },
    { number: 2, label: 'Paper 2 AS Structured', shortLabel: 'P2', level: 'AS', maxMarks: () => 60 },
    { number: 3, label: 'Paper 3 Practical', shortLabel: 'P3', level: 'AS', maxMarks: () => 40 },
    { number: 4, label: 'Paper 4 A2 Structured', shortLabel: 'P4', level: 'A2', maxMarks: () => 100 },
    { number: 5, label: 'Paper 5 Planning/Analysis', shortLabel: 'P5', level: 'A2', maxMarks: () => 30 },
  ],
  '9708': [
    { number: 1, label: 'Paper 1 AS MCQ', shortLabel: 'P1', level: 'AS', maxMarks: () => 30 },
    {
      number: 2,
      label: 'Paper 2 AS Data/Essay',
      shortLabel: 'P2',
      level: 'AS',
      maxMarks: (y) => (y >= 2023 ? 60 : 40),
    },
    { number: 3, label: 'Paper 3 A2 MCQ', shortLabel: 'P3', level: 'A2', maxMarks: () => 30 },
    {
      number: 4,
      label: 'Paper 4 A2 Data/Essay',
      shortLabel: 'P4',
      level: 'A2',
      maxMarks: (y) => (y >= 2023 ? 60 : 70),
    },
  ],
  '9709': [
    { number: 1, label: 'Paper 1 Pure 1', shortLabel: 'P1', level: 'AS', maxMarks: () => 75 },
    { number: 2, label: 'Paper 2 Pure 2', shortLabel: 'P2', level: 'AS', maxMarks: () => 50 },
    { number: 3, label: 'Paper 3 Pure 3', shortLabel: 'P3', level: 'A2', maxMarks: () => 75 },
    { number: 4, label: 'Paper 4 Mechanics', shortLabel: 'P4', level: 'AS', maxMarks: () => 50 },
    { number: 5, label: 'Paper 5 Prob & Stats 1', shortLabel: 'P5', level: 'AS', maxMarks: () => 50 },
    { number: 6, label: 'Paper 6 Prob & Stats 2', shortLabel: 'P6', level: 'A2', maxMarks: () => 50 },
  ],
};

const JUNE_2026_9701_THRESHOLDS: Record<string, number> = {
  '11': 30,
  '12': 25,
  '13': 27,
  '21': 44,
  '22': 37,
  '23': 39,
  '31': 25,
  '32': 22,
  '33': 22,
  '41': 71,
  '42': 66,
  '43': 71,
  '51': 21,
  '52': 23,
  '53': 21,
};

function generatePaperBank(): PaperBankEntry[] {
  const entries: PaperBankEntry[] = [];
  const subjects: SubjectCode[] = ['9701', '9702', '9708', '9709'];

  for (const year of PAPER_BANK_YEARS) {
    const yr2 = String(year).slice(-2);
    for (const sess of PAPER_BANK_SESSIONS) {
      // Remove unreleased Oct/Nov 2026 (w26) series
      if (year === 2026 && sess.session === 'Oct/Nov') {
        continue;
      }
      for (const subject of subjects) {
        const specs = SUBJECT_COMPONENT_SPECS[subject];
        for (const comp of specs) {
          for (const variant of sess.variants) {
            const compVar = `${comp.number}${variant}`;
            const maxMarks = comp.maxMarks(year);

            let hasVerifiedThreshold = false;
            let verifiedThresholdA: number | null = null;
            let thresholdAPct: number | null = null;

            if (subject === '9701' && year === 2026 && sess.session === 'May/June') {
              const cut = JUNE_2026_9701_THRESHOLDS[compVar];
              if (cut != null) {
                hasVerifiedThreshold = true;
                verifiedThresholdA = cut;
                thresholdAPct = Math.round((cut / maxMarks) * 100);
              }
            }

            entries.push({
              id: `${subject}_${sess.char}${yr2}_${compVar}`,
              subject,
              paperCode: `${subject}/${compVar}/${sess.code}/${yr2}`,
              componentNumber: comp.number,
              componentLabel: comp.label,
              shortComponent: comp.shortLabel,
              level: comp.level,
              session: sess.session,
              sessionChar: sess.char,
              sessionCode: sess.code,
              year,
              yr2,
              variant,
              maxMarks,
              hasVerifiedThreshold,
              verifiedThresholdA,
              thresholdAPct,
              files: {
                qp: `${subject}_${sess.char}${yr2}_qp_${compVar}.pdf`,
                ms: `${subject}_${sess.char}${yr2}_ms_${compVar}.pdf`,
                er: `${subject}_${sess.char}${yr2}_er.pdf`,
                gt: `${subject}_${sess.char}${yr2}_gt.pdf`,
              },
            });
          }
        }
      }
    }
  }

  return entries;
}

export const FULL_PAPER_BANK: PaperBankEntry[] = generatePaperBank();

export const PAPER_BANK_BY_SUBJECT: Record<SubjectCode, PaperBankEntry[]> = {
  '9701': FULL_PAPER_BANK.filter((e) => e.subject === '9701'),
  '9702': FULL_PAPER_BANK.filter((e) => e.subject === '9702'),
  '9708': FULL_PAPER_BANK.filter((e) => e.subject === '9708'),
  '9709': FULL_PAPER_BANK.filter((e) => e.subject === '9709'),
};

export function filterPaperBank(
  entries: PaperBankEntry[],
  filters: PaperBankFilters,
  completedSet: Set<string>
): PaperBankEntry[] {
  return entries.filter((entry) => {
    if (filters.subject && entry.subject !== filters.subject) return false;

    // Component filter (multi-select array or single string)
    if (Array.isArray(filters.component)) {
      if (
        filters.component.length > 0 &&
        !filters.component.includes('ALL') &&
        !filters.component.includes(String(entry.componentNumber))
      ) {
        return false;
      }
    } else if (filters.component && filters.component !== 'ALL' && String(entry.componentNumber) !== filters.component) {
      return false;
    }

    // Session filter (multi-select array or single session string)
    if (Array.isArray(filters.session)) {
      if (
        filters.session.length > 0 &&
        !filters.session.includes('ALL' as any) &&
        !filters.session.includes(entry.session)
      ) {
        return false;
      }
    } else if (filters.session && filters.session !== 'ALL' && entry.session !== filters.session) {
      return false;
    }

    // Year filter (multi-select array or single year string)
    if (Array.isArray(filters.year)) {
      if (
        filters.year.length > 0 &&
        !filters.year.includes('ALL') &&
        !filters.year.includes(String(entry.year))
      ) {
        return false;
      }
    } else if (filters.year && filters.year !== 'ALL' && String(entry.year) !== filters.year) {
      return false;
    }

    // Variant filter (multi-select array or single variant string/number)
    if (Array.isArray(filters.variant)) {
      const stringVariants = filters.variant.map(String);
      if (
        stringVariants.length > 0 &&
        !stringVariants.includes('ALL') &&
        !stringVariants.includes(String(entry.variant))
      ) {
        return false;
      }
    } else if (filters.variant && filters.variant !== 'ALL' && String(entry.variant) !== String(filters.variant)) {
      return false;
    }

    if (filters.completedOnly && !completedSet.has(entry.id)) {
      return false;
    }
    if (filters.searchQuery && filters.searchQuery.trim().length > 0) {
      const q = filters.searchQuery.trim().toLowerCase();
      const hay = `${entry.paperCode} ${entry.files.qp} ${entry.files.ms} ${entry.componentLabel} ${entry.session} ${entry.year}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export interface ErTrapInsight {
  topicCode: string;
  topicTitle: string;
  trap: string;
  requiredKeywords: string[];
  level: 'AS' | 'A2';
}

function hashInt(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function getErTrapsForPaper(entry: PaperBankEntry): {
  summary: string;
  traps: ErTrapInsight[];
} {
  const subjectMeta = SUBJECTS[entry.subject];
  const compPrefix = `Paper ${entry.componentNumber}`;

  const matchingTopics = subjectMeta.topics.filter(
    (t) =>
      t.paperComponents.some((c) => c.includes(compPrefix)) ||
      (entry.level === 'A2' ? t.level === 'A2' : t.level === 'AS')
  );

  const pool = matchingTopics.length > 0 ? matchingTopics : subjectMeta.topics;
  const seed = hashInt(entry.id);
  const picked: ErTrapInsight[] = [];

  for (let i = 0; i < Math.min(4, pool.length); i += 1) {
    const topic = pool[(seed + i * 3) % pool.length];
    const trap = topic.examinerTraps[seed % topic.examinerTraps.length] ?? topic.examinerTraps[0];
    if (trap && !picked.some((p) => p.topicCode === topic.code)) {
      picked.push({
        topicCode: topic.code,
        topicTitle: topic.title,
        trap,
        requiredKeywords: topic.requiredKeywords.slice(0, 4),
        level: topic.level,
      });
    }
  }

  const summary = entry.hasVerifiedThreshold
    ? `Official June 2026 Grade Threshold indexed (${entry.thresholdAPct}% for Grade A) — focus on the precision examiner warnings below.`
    : `Historical sitting — highest mark loss occurs when candidates miss the required ${entry.subject} syllabus phrasing below.`;

  return { summary, traps: picked };
}

export const COMPLETED_PAPERS_STORAGE_KEY = 'meridian.paperBank.completed.v1';

export function loadCompletedPaperIds(): string[] {
  try {
    if (typeof window === 'undefined') return [];
    const raw = window.localStorage.getItem(COMPLETED_PAPERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveCompletedPaperIds(ids: string[]): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(COMPLETED_PAPERS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore quota errors
  }
}

const BASE_URL =
  'https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/';

export function getDirectPdfUrl(entry: PaperBankEntry, resource: PaperResourceType): string {
  const fileName = entry.files[resource];
  return `${BASE_URL}${fileName}`;
}

export function getBestExamHelpUrl(entry: PaperBankEntry, resource: PaperResourceType): string {
  const fileName = entry.files[resource];
  const subjectSlug =
    entry.subject === '9701'
      ? 'chemistry-9701'
      : entry.subject === '9702'
        ? 'physics-9702'
        : entry.subject === '9708'
          ? 'economics-9708'
          : 'mathematics-9709';
  return `https://bestexamhelp.com/exam/cambridge-international-a-level/${subjectSlug}/${entry.year}/${fileName}`;
}

export interface ResourceMirrorLink {
  id: string;
  label: string;
  subtitle: string;
  url: string;
  primary?: boolean;
}

export function buildResourceMirrorLinks(
  entry: PaperBankEntry,
  resource: PaperResourceType
): ResourceMirrorLink[] {
  const fileName = entry.files[resource];
  const directUrl = getDirectPdfUrl(entry, resource);
  const bestUrl = getBestExamHelpUrl(entry, resource);
  return [
    {
      id: 'official-direct',
      label: 'Open Direct PDF',
      subtitle: `Direct PapaCambridge CDN for ${fileName}`,
      url: directUrl,
      primary: true,
    },
    {
      id: 'bestexamhelp',
      label: 'BestExamHelp Mirror',
      subtitle: `${entry.subject} ${entry.year} archive`,
      url: bestUrl,
    },
  ];
}
