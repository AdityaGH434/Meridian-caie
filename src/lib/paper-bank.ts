import type { ExamSession, SubjectCode } from '../types/caie';
import { SUBJECTS } from '../data/subjects';
import {
  VERIFIED_THRESHOLDS,
  type VerifiedThresholdBreakdown,
} from './verified-thresholds';

export type SessionChar = 'm' | 's' | 'w';
export type SessionCode = 'F/M' | 'M/J' | 'O/N';
export type PaperResourceType = 'qp' | 'ms' | 'er' | 'gt';

export interface PaperBankFiles {
  qp: string;
  ms: string;
  er: string;
  gt: string;
}

export type ThresholdTier = 'lower' | 'standard' | 'higher';
export type PaperBankSortOption = 'newest' | 'lowest_gt' | 'highest_gt';
export type PaperBankGtFilter = 'ALL' | ThresholdTier;

export const THRESHOLD_TIER_DELTA_PCT = 4;

export function classifyThresholdTier(deltaPct: number): ThresholdTier {
  if (deltaPct <= -THRESHOLD_TIER_DELTA_PCT) return 'lower';
  if (deltaPct >= THRESHOLD_TIER_DELTA_PCT) return 'higher';
  return 'standard';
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
  variant: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  maxMarks: number;
  hasVerifiedThreshold: boolean;
  verifiedThresholdA: number | null;
  thresholdAPct: number | null;
  thresholdAPctExact: number | null;
  thresholdComponentAvgPct: number | null;
  thresholdDeltaPct: number | null;
  thresholdTier: ThresholdTier | null;
  verifiedThresholds: VerifiedThresholdBreakdown | null;
  files: PaperBankFiles;
}

export interface PaperBankFilters {
  subject: SubjectCode;
  component: string | string[]; // 'ALL' or componentNumber string '1'..'6' or array of component numbers
  session: 'ALL' | ExamSession | ExamSession[];
  year: string | string[]; // 'ALL' or '2016'..'2026' or array of years
  variant: string | string[] | number[]; // 'ALL' | '1'..'5' or array of variants
  gtTier?: PaperBankGtFilter;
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

const VERIFIED_9702_P3_VARIANTS_BY_SESSION: ReadonlyMap<
  string,
  readonly (1 | 2 | 3 | 4 | 5 | 6 | 7 | 8)[]
> = (() => {
  const grouped = new Map<string, Array<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8>>();
  for (const key of Object.keys(VERIFIED_THRESHOLDS)) {
    const match = /^9702_([msw]\d{2})_3(\d)$/.exec(key);
    if (!match) continue;
    const sessKey = match[1];
    const variant = Number(match[2]) as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
    if (variant < 1 || variant > 8) continue;
    const list = grouped.get(sessKey) ?? [];
    if (!list.includes(variant)) {
      list.push(variant);
    }
    grouped.set(sessKey, list);
  }
  for (const list of grouped.values()) {
    list.sort((a, b) => a - b);
  }
  return grouped;
})();

function getComponentVariants(
  subject: SubjectCode,
  componentNumber: number,
  sessionChar: SessionChar,
  yr2: string,
  defaultVariants: readonly (1 | 2 | 3)[]
): readonly (1 | 2 | 3 | 4 | 5 | 6 | 7 | 8)[] {
  if (subject === '9701' && componentNumber === 3) {
    if (sessionChar === 'm') return [3];
    if (sessionChar === 'w') return [1, 3, 4, 5];
    return [1, 2, 3, 4, 5];
  }
  if (subject === '9702' && componentNumber === 3) {
    const verifiedVariants = VERIFIED_9702_P3_VARIANTS_BY_SESSION.get(
      `${sessionChar}${yr2}`
    );
    if (verifiedVariants && verifiedVariants.length > 0) {
      return verifiedVariants;
    }
    return defaultVariants;
  }
  return defaultVariants;
}

function generatePaperBank(): PaperBankEntry[] {
  const entries: PaperBankEntry[] = [];
  const subjects: SubjectCode[] = ['9701', '9702', '9708', '9709'];

  for (const year of PAPER_BANK_YEARS) {
    const yr2 = String(year).slice(-2);
    for (const sess of PAPER_BANK_SESSIONS) {
      // Remove unreleased Oct/Nov 2026 (w26) series and cancelled May/June 2020 (s20) series
      if (year === 2026 && sess.session === 'Oct/Nov') {
        continue;
      }
      if (year === 2020 && sess.session === 'May/June') {
        continue;
      }
      for (const subject of subjects) {
        const specs = SUBJECT_COMPONENT_SPECS[subject];
        for (const comp of specs) {
          const variants = getComponentVariants(
            subject,
            comp.number,
            sess.char,
            yr2,
            sess.variants
          );
          for (const variant of variants) {
            const compVar = `${comp.number}${variant}`;
            const id = `${subject}_${sess.char}${yr2}_${compVar}`;
            const maxMarks = comp.maxMarks(year);
            const verified = VERIFIED_THRESHOLDS[id] ?? null;

            const hasVerifiedThreshold = verified != null && verified.max > 0;
            const verifiedThresholdA = hasVerifiedThreshold && verified ? verified.a : null;
            const thresholdAPctExact =
              hasVerifiedThreshold && verified ? (verified.a / verified.max) * 100 : null;
            const thresholdAPct =
              thresholdAPctExact != null ? Math.round(thresholdAPctExact) : null;

            entries.push({
              id,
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
              maxMarks: verified ? verified.max : maxMarks,
              hasVerifiedThreshold,
              verifiedThresholdA,
              thresholdAPct,
              thresholdAPctExact,
              thresholdComponentAvgPct: null,
              thresholdDeltaPct: null,
              thresholdTier: null,
              verifiedThresholds: verified,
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

  // Compute leave-one-out component average Grade A % strictly from verified entries of the same subject + component
  const componentTotals = new Map<string, { sumPct: number; count: number }>();
  for (const entry of entries) {
    if (!entry.hasVerifiedThreshold || entry.thresholdAPctExact == null) continue;
    const key = `${entry.subject}_${entry.componentNumber}`;
    const prev = componentTotals.get(key) ?? { sumPct: 0, count: 0 };
    prev.sumPct += entry.thresholdAPctExact;
    prev.count += 1;
    componentTotals.set(key, prev);
  }

  for (const entry of entries) {
    if (!entry.hasVerifiedThreshold || entry.thresholdAPctExact == null) continue;
    const key = `${entry.subject}_${entry.componentNumber}`;
    const group = componentTotals.get(key);
    if (!group || group.count === 0) continue;

    const otherAvg =
      group.count > 1
        ? (group.sumPct - entry.thresholdAPctExact) / (group.count - 1)
        : entry.thresholdAPctExact;
    const delta = entry.thresholdAPctExact - otherAvg;

    entry.thresholdComponentAvgPct = Number(otherAvg.toFixed(1));
    entry.thresholdDeltaPct = Number(delta.toFixed(1));
    entry.thresholdTier = classifyThresholdTier(delta);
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

export const PAPER_BANK_ENTRY_BY_ID: ReadonlyMap<string, PaperBankEntry> = new Map(
  FULL_PAPER_BANK.map((entry) => [entry.id, entry])
);

const SEARCH_HAYSTACK_BY_ID: ReadonlyMap<string, string> = new Map(
  FULL_PAPER_BANK.map((entry) => [
    entry.id,
    `${entry.paperCode} ${entry.files.qp} ${entry.files.ms} ${entry.componentLabel} ${entry.session} ${entry.year}`.toLowerCase(),
  ])
);

export const SUBJECT_HAS_UNVERIFIED: Record<SubjectCode, boolean> = {
  '9701': PAPER_BANK_BY_SUBJECT['9701'].some(
    (entry) => !entry.hasVerifiedThreshold || entry.thresholdAPctExact == null
  ),
  '9702': PAPER_BANK_BY_SUBJECT['9702'].some(
    (entry) => !entry.hasVerifiedThreshold || entry.thresholdAPctExact == null
  ),
  '9708': PAPER_BANK_BY_SUBJECT['9708'].some(
    (entry) => !entry.hasVerifiedThreshold || entry.thresholdAPctExact == null
  ),
  '9709': PAPER_BANK_BY_SUBJECT['9709'].some(
    (entry) => !entry.hasVerifiedThreshold || entry.thresholdAPctExact == null
  ),
};

export function groupPaperBankBySession(
  entries: PaperBankEntry[]
): Array<[string, PaperBankEntry[]]> {
  const map = new Map<string, PaperBankEntry[]>();
  for (const entry of entries) {
    const key = `${entry.session} ${entry.year}`;
    let bucket = map.get(key);
    if (!bucket) {
      bucket = [];
      map.set(key, bucket);
    }
    bucket.push(entry);
  }

  const sessionRank = (s: string) => {
    if (s.includes('Oct/Nov')) return 3;
    if (s.includes('May/June')) return 2;
    return 1;
  };

  return Array.from(map.entries()).sort(([aKey, aList], [bKey, bList]) => {
    const aYear = aList[0]?.year || 0;
    const bYear = bList[0]?.year || 0;
    if (aYear !== bYear) return bYear - aYear;
    return sessionRank(bKey) - sessionRank(aKey);
  });
}

export const GROUPED_SESSIONS_BY_SUBJECT: Record<
  SubjectCode,
  Array<[string, PaperBankEntry[]]>
> = {
  '9701': groupPaperBankBySession(PAPER_BANK_BY_SUBJECT['9701']),
  '9702': groupPaperBankBySession(PAPER_BANK_BY_SUBJECT['9702']),
  '9708': groupPaperBankBySession(PAPER_BANK_BY_SUBJECT['9708']),
  '9709': groupPaperBankBySession(PAPER_BANK_BY_SUBJECT['9709']),
};

export function filterPaperBank(
  entries: PaperBankEntry[],
  filters: PaperBankFilters,
  completedSet: Set<string>
): PaperBankEntry[] {
  const compArray = Array.isArray(filters.component) ? filters.component : null;
  const hasCompArrayFilter =
    compArray !== null && compArray.length > 0 && !compArray.includes('ALL');
  const compScalar = !Array.isArray(filters.component) ? filters.component : null;
  const hasCompScalarFilter = Boolean(compScalar && compScalar !== 'ALL');

  const sessArray = Array.isArray(filters.session) ? filters.session : null;
  const hasSessArrayFilter =
    sessArray !== null && sessArray.length > 0 && !sessArray.includes('ALL' as any);
  const sessScalar = !Array.isArray(filters.session) ? filters.session : null;
  const hasSessScalarFilter = Boolean(sessScalar && sessScalar !== 'ALL');

  const yearArray = Array.isArray(filters.year) ? filters.year : null;
  const hasYearArrayFilter =
    yearArray !== null && yearArray.length > 0 && !yearArray.includes('ALL');
  const yearScalar = !Array.isArray(filters.year) ? filters.year : null;
  const hasYearScalarFilter = Boolean(yearScalar && yearScalar !== 'ALL');

  const varArray = Array.isArray(filters.variant) ? filters.variant.map(String) : null;
  const hasVarArrayFilter =
    varArray !== null && varArray.length > 0 && !varArray.includes('ALL');
  const varScalar = !Array.isArray(filters.variant) ? String(filters.variant) : null;
  const hasVarScalarFilter = Boolean(
    !Array.isArray(filters.variant) && filters.variant && varScalar !== 'ALL'
  );

  const hasGtTierFilter = Boolean(filters.gtTier && filters.gtTier !== 'ALL');
  const completedOnly = Boolean(filters.completedOnly);
  const normalizedQuery = filters.searchQuery ? filters.searchQuery.trim().toLowerCase() : '';

  return entries.filter((entry) => {
    if (filters.subject && entry.subject !== filters.subject) return false;

    if (hasCompArrayFilter && !compArray!.includes(String(entry.componentNumber))) {
      return false;
    }
    if (hasCompScalarFilter && String(entry.componentNumber) !== compScalar) {
      return false;
    }

    if (hasSessArrayFilter && !sessArray!.includes(entry.session)) {
      return false;
    }
    if (hasSessScalarFilter && entry.session !== sessScalar) {
      return false;
    }

    if (hasYearArrayFilter && !yearArray!.includes(String(entry.year))) {
      return false;
    }
    if (hasYearScalarFilter && String(entry.year) !== yearScalar) {
      return false;
    }

    if (hasVarArrayFilter && !varArray!.includes(String(entry.variant))) {
      return false;
    }
    if (hasVarScalarFilter && String(entry.variant) !== varScalar) {
      return false;
    }

    if (hasGtTierFilter && (!entry.hasVerifiedThreshold || entry.thresholdTier !== filters.gtTier)) {
      return false;
    }

    if (completedOnly && !completedSet.has(entry.id)) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const hay =
        SEARCH_HAYSTACK_BY_ID.get(entry.id) ??
        `${entry.paperCode} ${entry.files.qp} ${entry.files.ms} ${entry.componentLabel} ${entry.session} ${entry.year}`.toLowerCase();
      if (!hay.includes(normalizedQuery)) return false;
    }

    return true;
  });
}

function getSessionRank(session: ExamSession): number {
  if (session === 'Oct/Nov') return 3;
  if (session === 'May/June') return 2;
  return 1;
}

function compareNewestFirst(a: PaperBankEntry, b: PaperBankEntry): number {
  if (a.year !== b.year) return b.year - a.year;
  const rankDiff = getSessionRank(b.session) - getSessionRank(a.session);
  if (rankDiff !== 0) return rankDiff;
  if (a.componentNumber !== b.componentNumber) return a.componentNumber - b.componentNumber;
  return a.variant - b.variant;
}

export function sortPaperBank(
  entries: PaperBankEntry[],
  sortBy: PaperBankSortOption
): PaperBankEntry[] {
  const copy = [...entries];
  if (sortBy === 'newest') {
    return copy.sort(compareNewestFirst);
  }

  return copy.sort((a, b) => {
    const aVerified = a.hasVerifiedThreshold && a.thresholdAPctExact != null;
    const bVerified = b.hasVerifiedThreshold && b.thresholdAPctExact != null;

    // Papers without verified thresholds stay grouped cleanly at the bottom
    if (aVerified !== bVerified) {
      return aVerified ? -1 : 1;
    }
    if (!aVerified && !bVerified) {
      return compareNewestFirst(a, b);
    }

    const pctDiff =
      sortBy === 'lowest_gt'
        ? a.thresholdAPctExact! - b.thresholdAPctExact!
        : b.thresholdAPctExact! - a.thresholdAPctExact!;

    if (Math.abs(pctDiff) > 1e-6) {
      return pctDiff;
    }
    return compareNewestFirst(a, b);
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
    ? `Official ${entry.session} ${entry.year} Grade Threshold indexed (${entry.thresholdAPct}% for Grade A) — focus on the precision examiner warnings below.`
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
