import type { ExamSession, PastPaper, SubjectCode } from '../types/caie';
import { PAST_PAPERS } from '../data/papers';
import { SUBJECTS } from '../data/subjects';

export type SessionChar = 'm' | 's' | 'w';
export type SessionCode = 'F/M' | 'M/J' | 'O/N';
export type PaperDifficulty = 'brutal' | 'standard' | 'high';
export type PaperResourceType = 'qp' | 'ms' | 'er' | 'gt';

export interface GradeCutoffs {
  A: number;
  B: number;
  C: number;
  D: number;
  E: number;
}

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
  thresholds: GradeCutoffs;
  thresholdAPct: number;
  thresholdVerified: boolean;
  difficulty: PaperDifficulty;
  files: PaperBankFiles;
}

export interface PaperBankFilters {
  subject: SubjectCode;
  component: string; // 'ALL' or componentNumber string '1'..'6'
  session: 'ALL' | ExamSession;
  year: string; // 'ALL' or '2016'..'2026'
  variant: string; // 'ALL' | '1' | '2' | '3'
  difficulty: 'ALL' | PaperDifficulty;
  completedOnly?: boolean;
  searchQuery?: string;
}

interface ComponentSpec {
  number: number;
  label: string;
  shortLabel: string;
  level: 'AS' | 'A2';
  maxMarks: (year: number) => number;
  basePctA: number; // typical historical Grade A percentage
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
    { number: 1, label: 'Paper 1 MCQ', shortLabel: 'P1', level: 'AS', maxMarks: () => 40, basePctA: 68 },
    { number: 2, label: 'Paper 2 AS Structured', shortLabel: 'P2', level: 'AS', maxMarks: () => 60, basePctA: 63 },
    { number: 3, label: 'Paper 3 Practical', shortLabel: 'P3', level: 'AS', maxMarks: () => 40, basePctA: 64 },
    { number: 4, label: 'Paper 4 A2 Structured', shortLabel: 'P4', level: 'A2', maxMarks: () => 100, basePctA: 61 },
    { number: 5, label: 'Paper 5 Planning/Analysis', shortLabel: 'P5', level: 'A2', maxMarks: () => 30, basePctA: 66 },
  ],
  '9702': [
    { number: 1, label: 'Paper 1 MCQ', shortLabel: 'P1', level: 'AS', maxMarks: () => 40, basePctA: 67 },
    { number: 2, label: 'Paper 2 AS Structured', shortLabel: 'P2', level: 'AS', maxMarks: () => 60, basePctA: 64 },
    { number: 3, label: 'Paper 3 Practical', shortLabel: 'P3', level: 'AS', maxMarks: () => 40, basePctA: 69 },
    { number: 4, label: 'Paper 4 A2 Structured', shortLabel: 'P4', level: 'A2', maxMarks: () => 100, basePctA: 62 },
    { number: 5, label: 'Paper 5 Planning/Analysis', shortLabel: 'P5', level: 'A2', maxMarks: () => 30, basePctA: 65 },
  ],
  '9708': [
    { number: 1, label: 'Paper 1 AS MCQ', shortLabel: 'P1', level: 'AS', maxMarks: () => 30, basePctA: 72 },
    {
      number: 2,
      label: 'Paper 2 AS Data/Essay',
      shortLabel: 'P2',
      level: 'AS',
      maxMarks: (y) => (y >= 2023 ? 60 : 40),
      basePctA: 62,
    },
    { number: 3, label: 'Paper 3 A2 MCQ', shortLabel: 'P3', level: 'A2', maxMarks: () => 30, basePctA: 70 },
    {
      number: 4,
      label: 'Paper 4 A2 Data/Essay',
      shortLabel: 'P4',
      level: 'A2',
      maxMarks: (y) => (y >= 2023 ? 60 : 70),
      basePctA: 59,
    },
  ],
  '9709': [
    { number: 1, label: 'Paper 1 Pure 1', shortLabel: 'P1', level: 'AS', maxMarks: () => 75, basePctA: 68 },
    { number: 2, label: 'Paper 2 Pure 2', shortLabel: 'P2', level: 'AS', maxMarks: () => 50, basePctA: 66 },
    { number: 3, label: 'Paper 3 Pure 3', shortLabel: 'P3', level: 'A2', maxMarks: () => 75, basePctA: 64 },
    { number: 4, label: 'Paper 4 Mechanics', shortLabel: 'P4', level: 'AS', maxMarks: () => 50, basePctA: 71 },
    { number: 5, label: 'Paper 5 Prob & Stats 1', shortLabel: 'P5', level: 'AS', maxMarks: () => 50, basePctA: 70 },
    { number: 6, label: 'Paper 6 Prob & Stats 2', shortLabel: 'P6', level: 'A2', maxMarks: () => 50, basePctA: 67 },
  ],
};

function hashInt(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function classifyDifficulty(thresholdAPct: number): PaperDifficulty {
  if (thresholdAPct < 58) return 'brutal';
  if (thresholdAPct >= 72) return 'high';
  return 'standard';
}

function buildCutoffs(thresholdA: number, maxMarks: number, seed: number): GradeCutoffs {
  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
  const stepAB = clamp(Math.round(maxMarks * (0.095 + (seed % 3) * 0.01)), 2, Math.max(2, thresholdA - 4));
  const B = Math.max(1, thresholdA - stepAB);
  const stepBC = clamp(Math.round(maxMarks * (0.095 + ((seed >> 2) % 3) * 0.01)), 2, Math.max(2, B - 3));
  const C = Math.max(1, B - stepBC);
  const stepCD = clamp(Math.round(maxMarks * (0.095 + ((seed >> 4) % 3) * 0.01)), 2, Math.max(2, C - 2));
  const D = Math.max(1, C - stepCD);
  const stepDE = clamp(Math.round(maxMarks * (0.09 + ((seed >> 6) % 3) * 0.01)), 1, Math.max(1, D - 1));
  const E = Math.max(1, D - stepDE);
  return { A: thresholdA, B, C, D, E };
}

function buildVerifiedLookup(papers: PastPaper[]): Map<string, PastPaper> {
  const map = new Map<string, PastPaper>();
  for (const p of papers) {
    const compStr = p.paperCode.split('/')[1] ?? '';
    const compNum = compStr[0];
    if (!compNum) continue;
    const key = `${p.subject}-${p.session}-${p.year}-${compNum}-${p.variant}`;
    map.set(key, p);
  }
  return map;
}

const VERIFIED_PAPER_MAP = buildVerifiedLookup(PAST_PAPERS);

function generatePaperBank(): PaperBankEntry[] {
  const entries: PaperBankEntry[] = [];
  const subjects: SubjectCode[] = ['9701', '9702', '9708', '9709'];

  for (const year of PAPER_BANK_YEARS) {
    const yr2 = String(year).slice(-2);
    for (const sess of PAPER_BANK_SESSIONS) {
      for (const subject of subjects) {
        const specs = SUBJECT_COMPONENT_SPECS[subject];
        for (const comp of specs) {
          for (const variant of sess.variants) {
            const compVar = `${comp.number}${variant}`;
            const verifiedKey = `${subject}-${sess.session}-${year}-${comp.number}-${variant}`;
            const verified = VERIFIED_PAPER_MAP.get(verifiedKey);

            const maxMarks = verified ? verified.maxMarks : comp.maxMarks(year);
            const seed = hashInt(`${subject}_${sess.char}${yr2}_${compVar}`);

            let thresholdA: number;
            let thresholds: GradeCutoffs;
            let thresholdVerified = false;

            if (verified) {
              thresholdA = verified.thresholdA;
              const D = Math.max(
                1,
                verified.thresholdC - Math.max(2, Math.round(maxMarks * 0.1))
              );
              const E = Math.max(1, D - Math.max(1, Math.round(maxMarks * 0.095)));
              thresholds = {
                A: verified.thresholdA,
                B: verified.thresholdB,
                C: verified.thresholdC,
                D,
                E,
              };
              thresholdVerified = true;
            } else {
              // Deterministic variation covering realistic Cambridge curves (brutal <58%, standard 58–71%, high >=72%)
              const wave = (seed % 27) - 14; // -14..+12 percentage point shift
              const covidDip = year === 2021 || year === 2022 ? -3 : 0;
              const pctTarget = Math.max(50, Math.min(82, comp.basePctA + wave + covidDip));
              thresholdA = Math.round((pctTarget / 100) * maxMarks);
              thresholds = buildCutoffs(thresholdA, maxMarks, seed);
            }

            const thresholdAPct = Math.round((thresholdA / maxMarks) * 100);
            const difficulty = classifyDifficulty(thresholdAPct);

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
              thresholds,
              thresholdAPct,
              thresholdVerified,
              difficulty,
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
  papers: PaperBankEntry[],
  filters: PaperBankFilters,
  completedIds: ReadonlySet<string> | string[] = []
): PaperBankEntry[] {
  const completedSet = completedIds instanceof Set ? completedIds : new Set(completedIds);
  const q = (filters.searchQuery ?? '').trim().toLowerCase();

  return papers.filter((entry) => {
    if (entry.subject !== filters.subject) return false;
    if (filters.component !== 'ALL' && String(entry.componentNumber) !== filters.component) {
      return false;
    }
    if (filters.session !== 'ALL' && entry.session !== filters.session) return false;
    if (filters.year !== 'ALL' && String(entry.year) !== filters.year) return false;
    if (filters.variant !== 'ALL' && String(entry.variant) !== filters.variant) return false;
    if (filters.difficulty !== 'ALL' && entry.difficulty !== filters.difficulty) return false;
    if (filters.completedOnly && !completedSet.has(entry.id)) return false;

    if (q) {
      const hay =
        `${entry.paperCode} ${entry.files.qp} ${entry.files.ms} ${entry.files.er} ${entry.files.gt} ${entry.componentLabel} ${entry.session} ${entry.year}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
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
  const sessionSlug =
    entry.session === 'Feb/March'
      ? 'February-March'
      : entry.session === 'May/June'
        ? 'May-June'
        : 'October-November';

  const bestExamHelpUrl = `https://bestexamhelp.com/exam/cambridge-international-a-level/${
    entry.subject === '9701'
      ? 'chemistry-9701'
      : entry.subject === '9702'
        ? 'physics-9702'
        : entry.subject === '9708'
          ? 'economics-9708'
          : 'mathematics-9709'
  }/${entry.year}/${fileName}`;

  const papaUrl = `https://pastpapers.papacambridge.com/papers/caie/as-and-a-level-${
    entry.subject === '9701'
      ? 'chemistry-9701'
      : entry.subject === '9702'
        ? 'physics-9702'
        : entry.subject === '9708'
          ? 'economics-9708'
          : 'mathematics-9709'
  }-${entry.year}-${sessionSlug.toLowerCase()}`;

  const gceGuideUrl = `https://papers.gceguide.cc/a-levels/${
    entry.subject === '9701'
      ? 'chemistry-(9701)'
      : entry.subject === '9702'
        ? 'physics-(9702)'
        : entry.subject === '9708'
          ? 'economics-(9708)'
          : 'mathematics-(9709)'
  }/${entry.year}/${fileName}`;

  const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(
    `"${fileName}" filetype:pdf`
  )}`;

  return [
    {
      id: 'official-search',
      label: 'Open Official PDF',
      subtitle: `Direct lookup for ${fileName}`,
      url: googleSearchUrl,
      primary: true,
    },
    {
      id: 'bestexamhelp',
      label: 'BestExamHelp Mirror',
      subtitle: `${entry.subject} ${entry.year} archive`,
      url: bestExamHelpUrl,
    },
    {
      id: 'gceguide',
      label: 'GCE Guide Mirror',
      subtitle: `${entry.year} ${entry.session} PDF folder`,
      url: gceGuideUrl,
    },
    {
      id: 'papacambridge',
      label: 'PapaCambridge Session',
      subtitle: `Browse ${sessionSlug.replace('-', '/')} ${entry.year}`,
      url: papaUrl,
    },
  ];
}

export interface ErTrapInsight {
  topicCode: string;
  topicTitle: string;
  trap: string;
  requiredKeywords: string[];
  level: 'AS' | 'A2';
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

  const diffLabel =
    entry.difficulty === 'brutal'
      ? `Brutal sitting (${entry.thresholdAPct}% for Grade A)`
      : entry.difficulty === 'high'
        ? `High-scoring sitting (${entry.thresholdAPct}% for Grade A)`
        : `Standard sitting (${entry.thresholdAPct}% for Grade A)`;

  const summary = entry.thresholdVerified
    ? `${diffLabel}. Official ${entry.session} ${entry.year} thresholds indexed — focus on the precision examiner warnings below.`
    : `${diffLabel}. Estimated historical cutoff curve — highest mark loss occurs when candidates miss the required ${entry.subject} syllabus phrasing below.`;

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
