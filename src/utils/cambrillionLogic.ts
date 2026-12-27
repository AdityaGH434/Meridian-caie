import type { CambrillionEntry, CambrillionPrompt } from '../lib/cambrillion-data';
import type { SubjectCode } from '../types/caie';
import { foldSciUnicodeToAscii } from './sciText';

export const TOTAL_QUESTIONS = 7;
export const MAX_SCORE = 700;
export const QUESTION_TIME_LIMIT_SEC = 25;
export const REVEAL_DURATION_MS = 1200;
export const AUTO_ADVANCE_MS = 3500;

export interface OdysseyWaypoint {
  points: number;
  name: string;
  shortName: string;
}

export const ODYSSEY_WAYPOINTS: readonly OdysseyWaypoint[] = [
  { points: 0, name: 'Home Port', shortName: 'Home Port' },
  { points: 140, name: 'Strait of Fundamentals', shortName: 'Strait' },
  { points: 280, name: 'Mark-Scheme Reef', shortName: 'Reef' },
  { points: 420, name: 'Uncharted Waters', shortName: 'Uncharted' },
  { points: 560, name: "Examiner's Horizon", shortName: 'Horizon' },
  { points: 700, name: 'The Prime Meridian', shortName: 'Prime Meridian' },
] as const;

export function getVoyageWaypoint(score: number): {
  current: OdysseyWaypoint;
  currentIndex: number;
  next: OdysseyWaypoint | null;
  progressPct: number;
  isPrimeMeridian: boolean;
} {
  const clamped = Math.max(0, Math.min(MAX_SCORE, Math.round(score)));
  let currentIndex = 0;
  for (let i = 0; i < ODYSSEY_WAYPOINTS.length; i += 1) {
    if (clamped >= ODYSSEY_WAYPOINTS[i].points) {
      currentIndex = i;
    }
  }
  return {
    current: ODYSSEY_WAYPOINTS[currentIndex],
    currentIndex,
    next: ODYSSEY_WAYPOINTS[currentIndex + 1] ?? null,
    progressPct: (clamped / MAX_SCORE) * 100,
    isPrimeMeridian: clamped >= MAX_SCORE,
  };
}

export type CambrillionTierId =
  | 'prime_meridian'
  | 'celestial'
  | 'deep_water'
  | 'uncharted'
  | 'open_sea'
  | 'harbour'
  | 'off_course';

export interface CambrillionTierMeta {
  id: CambrillionTierId;
  label: string;
  tagline: string;
  emoji: string;
  badgeClass: string;
  textClass: string;
  barClass: string;
}

export interface CambrillionRoundResult {
  questionIndex: number;
  prompt: CambrillionPrompt;
  userAnswer: string;
  canonical: string;
  score: number; // 0 if invalid/timeout, else 10,20,...,100
  valid: boolean;
  reason: 'matched_local' | 'matched_ai' | 'invalid' | 'timeout' | 'duplicate';
  note: string;
  missedPull: CambrillionEntry | null;
  learningTrio: CambrillionEntry[];
}

const VALID_SINGLE_LETTER_SYMBOLS = new Set([
  'b', 'c', 'f', 'h', 'i', 'k', 'n', 'o', 'p', 's', 'u', 'v', 'w', 'y', 'g',
]);

export function normalizeCambrillion(raw: string): string {
  return foldSciUnicodeToAscii(raw)
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

function compactKey(raw: string): string {
  return normalizeCambrillion(raw).replace(/[^a-z0-9+\-≡=]/g, '');
}

/**
 * Anti-cheese input guard: rejects empty/whitespace or <2 chars
 * unless it is a legitimate single-letter chemical/physics/maths symbol (e.g., W, Fe, K, I, g, T).
 */
export function isAllowedCambrillionInput(raw: string): {
  ok: boolean;
  message?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, message: 'Enter an answer before time runs out.' };
  }
  if (trimmed.length === 1) {
    if (VALID_SINGLE_LETTER_SYMBOLS.has(trimmed.toLowerCase())) {
      return { ok: true };
    }
    return { ok: false, message: 'Too short — type a full syllabus term.' };
  }
  return { ok: true };
}

interface PromptMatchIndex {
  exact: Map<string, CambrillionEntry>;
  compact: Map<string, CambrillionEntry>;
}

const promptMatchIndexCache = new WeakMap<CambrillionPrompt, PromptMatchIndex>();
const sortedEntriesAscCache = new WeakMap<CambrillionPrompt, CambrillionEntry[]>();

function getPromptMatchIndex(prompt: CambrillionPrompt): PromptMatchIndex {
  const cached = promptMatchIndexCache.get(prompt);
  if (cached) return cached;

  const exact = new Map<string, CambrillionEntry>();
  const compact = new Map<string, CambrillionEntry>();

  for (const entry of prompt.entries) {
    const candidates = [entry.answer, ...(entry.aliases ?? [])];
    for (const c of candidates) {
      const norm = normalizeCambrillion(c);
      if (norm && !exact.has(norm)) exact.set(norm, entry);
      const comp = compactKey(c);
      if (comp.length >= 2 && !compact.has(comp)) compact.set(comp, entry);
    }
  }

  const index: PromptMatchIndex = { exact, compact };
  promptMatchIndexCache.set(prompt, index);
  return index;
}

function getSortedEntriesAsc(prompt: CambrillionPrompt): CambrillionEntry[] {
  const cached = sortedEntriesAscCache.get(prompt);
  if (cached) return cached;
  const sorted = [...prompt.entries].sort((a, b) => a.score - b.score);
  sortedEntriesAscCache.set(prompt, sorted);
  return sorted;
}

/**
 * Pairs/groups of distinct syllabus terms whose spellings are only 1–2 edits apart.
 * A student typing one of these must NEVER be auto-corrected to another.
 */
const CONFUSABLE_GROUPS: readonly (readonly string[])[] = [
  ['ethane', 'ethene', 'ethyne', 'ethanol', 'ethanal', 'ethanoic', 'ethanoate'],
  ['methane', 'methanol', 'methanal', 'methanoic', 'methanoate'],
  ['propane', 'propene', 'propyne', 'propanol', 'propanal', 'propanone', 'propanoic'],
  ['butane', 'butene', 'butyne', 'butanol', 'butanal', 'butanone', 'butanoic'],
  ['pentane', 'pentene', 'pentyne', 'pentanol', 'pentanal', 'pentanone'],
  ['hexane', 'hexene', 'hexyne', 'hexanol', 'hexanal', 'hexanone'],
  ['alkane', 'alkene', 'alkyne', 'alkanol', 'alkanal', 'alkanone'],
  ['nitrate', 'nitrite', 'nitride', 'nitrile', 'nitro'],
  ['sulfate', 'sulfite', 'sulfide', 'sulphate', 'sulphite', 'sulphide'],
  ['chlorate', 'chlorite', 'chloride', 'chlorine'],
  ['bromate', 'bromite', 'bromide', 'bromine'],
  ['iodate', 'iodite', 'iodide', 'iodine'],
  ['phosphate', 'phosphite', 'phosphide'],
  ['carbonate', 'bicarbonate'],
  ['amine', 'amide', 'imine'],
  ['anion', 'cation'],
  ['anode', 'cathode'],
  ['proton', 'photon'],
  ['neutron', 'neutrino'],
  ['fission', 'fusion'],
  ['reflection', 'refraction', 'diffraction'],
  ['exothermic', 'endothermic'],
  ['oxidation', 'reduction'],
  ['oxidise', 'reduce'],
  ['isomer', 'isotope', 'isobar'],
  ['enthalpy', 'entropy'],
  ['elastic', 'inelastic'],
  ['inflation', 'deflation', 'disinflation', 'stagflation', 'hyperinflation'],
  ['mean', 'median', 'mode'],
  ['sine', 'cosine', 'tangent'],
  ['concave', 'convex'],
  ['scalar', 'vector'],
  ['series', 'parallel'],
  ['alpha', 'beta', 'gamma'],
  ['monopoly', 'monopsony'],
  ['fiscal', 'monetary'],
  ['positive', 'normative'],
  ['homogeneous', 'heterogeneous'],
  ['homolytic', 'heterolytic'],
  ['nucleophile', 'electrophile'],
  ['nucleophilic', 'electrophilic'],
  ['hydration', 'hydrogenation', 'halogenation', 'hydrolysis'],
  ['revaluation', 'devaluation'],
  ['appreciation', 'depreciation'],
  ['addition', 'substitution', 'elimination'],
  ['longitudinal', 'transverse'],
  ['progressive', 'stationary'],
  ['constructive', 'destructive'],
  ['discrete', 'continuous'],
  ['convergent', 'divergent'],
  ['differentiation', 'integration'],
  ['injection', 'leakage'],
  ['surplus', 'deficit'],
  ['micro', 'macro'],
  ['primary', 'secondary', 'tertiary'],
  ['molar', 'molal'],
  ['ferric', 'ferrous'],
  ['cupric', 'cuprous'],
  ['static', 'dynamic'],
  ['merit', 'demerit'],
  ['normal', 'inferior'],
  ['public', 'private'],
  ['complement', 'substitute'],
  ['elastic', 'unitary'],
  ['accurate', 'precise'],
  ['accuracy', 'precision'],
  ['systematic', 'random'],
  ['recessive', 'dominant'],
  ['adsorption', 'absorption'],
  ['cation', 'carbon'],
  ['period', 'group'],
  ['node', 'antinode'],
  ['codon', 'anticodon'],
  ['redshift', 'blueshift'],
  ['max', 'min'],
  ['maximum', 'minimum'],
];

const CONFUSABLE_TOKENS = new Set<string>();
for (const group of CONFUSABLE_GROUPS) {
  for (const term of group) {
    CONFUSABLE_TOKENS.add(term);
  }
}

const CHEM_MEANING_SUFFIXES = [
  'anoate',
  'anoic',
  'anone',
  'anal',
  'anol',
  'amine',
  'amide',
  'imine',
  'nitrite',
  'nitrate',
  'nitride',
  'sulfite',
  'sulfate',
  'sulfide',
  'sulphite',
  'sulphate',
  'sulphide',
  'chlorite',
  'chlorate',
  'chloride',
  'ane',
  'ene',
  'yne',
  'ate',
  'ite',
  'ide',
  'ine',
  'ous',
  'ic',
  'al',
  'ol',
];

const MEANING_PREFIXES = [
  'hetero',
  'homo',
  'micro',
  'macro',
  'hyper',
  'super',
  'intra',
  'inter',
  'endo',
  'exo',
  'anti',
  'non',
  'dis',
  'sub',
  'pre',
  'un',
  'in',
  'de',
  're',
  'di',
  'bi',
  'tri',
];

function damerauLevenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 2) return 99;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i += 1) dp[i][0] = i;
  for (let j = 0; j <= n; j += 1) dp[0][j] = j;
  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = val;
    }
  }
  return dp[m][n];
}

function getMatchingSuffix(word: string): string | null {
  for (const sfx of CHEM_MEANING_SUFFIXES) {
    if (word.length > sfx.length + 2 && word.endsWith(sfx)) {
      return sfx;
    }
  }
  return null;
}

function hasPrefixContrast(a: string, b: string): boolean {
  for (const pfx of MEANING_PREFIXES) {
    const aHas = a.startsWith(pfx) && a.length > pfx.length + 2;
    const bHas = b.startsWith(pfx) && b.length > pfx.length + 2;
    if (aHas !== bHas) return true;
  }
  return false;
}

function isPureAlphaWord(w: string): boolean {
  return /^[a-z]+$/.test(w);
}

function isSingleVowelEndingSwap(a: string, b: string): boolean {
  if (a.length !== b.length || a.length < 5) return false;
  const vowels = new Set(['a', 'e', 'i', 'o', 'u', 'y']);
  let diffs = 0;
  let diffIdx = -1;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) {
      diffs += 1;
      diffIdx = i;
    }
  }
  // Reject a single-letter vowel substitution in the last 3 letters (e.g. pentane/pentene, chlorate/chlorite)
  if (diffs === 1 && diffIdx >= a.length - 3 && vowels.has(a[diffIdx]) && vowels.has(b[diffIdx])) {
    return true;
  }
  return false;
}

export function isSafeTokenTypo(userWord: string, targetWord: string): boolean {
  if (userWord === targetWord) return true;
  if (!isPureAlphaWord(userWord) || !isPureAlphaWord(targetWord)) return false;

  // Never auto-correct short words (e.g. sin/cos, ion/iron, mole/pole)
  if (userWord.length < 5 || targetWord.length < 5) return false;

  // Never auto-correct distinct syllabus terms that are close in spelling
  if (CONFUSABLE_TOKENS.has(userWord)) return false;

  // Guard chemical suffixes (-ane/-ene/-yne, -ate/-ite/-ide, -ol/-al/-one, etc.)
  const sfxA = getMatchingSuffix(userWord);
  const sfxB = getMatchingSuffix(targetWord);
  if (sfxA && sfxB && sfxA !== sfxB) return false;

  // Guard meaning-inverting prefixes (exo/endo, in/un/dis/de, homo/hetero, micro/macro)
  if (hasPrefixContrast(userWord, targetWord)) return false;

  // Guard single-vowel swaps at the end of a chemical/scientific term
  if (isSingleVowelEndingSwap(userWord, targetWord)) return false;

  const dist = damerauLevenshtein(userWord, targetWord);
  const maxLen = Math.max(userWord.length, targetWord.length);
  const maxAllowed = maxLen >= 9 ? 2 : 1;
  return dist > 0 && dist <= maxAllowed;
}

function isSafePhraseTypo(userNorm: string, targetNorm: string): boolean {
  // Never fuzzy-match formulas, numbers, ions, charges, or equations
  if (!/^[a-z\s-]+$/.test(userNorm) || !/^[a-z\s-]+$/.test(targetNorm)) return false;
  if (CONFUSABLE_TOKENS.has(userNorm)) return false;

  const uTokens = userNorm.split(/[\s-]+/).filter(Boolean);
  const tTokens = targetNorm.split(/[\s-]+/).filter(Boolean);
  if (uTokens.length === 0 || uTokens.length !== tTokens.length) return false;

  let totalEdits = 0;
  for (let i = 0; i < uTokens.length; i += 1) {
    const ut = uTokens[i];
    const tt = tTokens[i];
    if (ut === tt) continue;
    if (!isSafeTokenTypo(ut, tt)) return false;
    totalEdits += damerauLevenshtein(ut, tt);
    if (totalEdits > 2) return false;
  }
  return totalEdits > 0;
}

export function matchCambrillionEntry(
  prompt: CambrillionPrompt,
  rawInput: string
): CambrillionEntry | null {
  const norm = normalizeCambrillion(rawInput);
  if (!norm) return null;

  const index = getPromptMatchIndex(prompt);
  // 1. Exact normalized match
  const exactHit = index.exact.get(norm);
  if (exactHit) return exactHit;

  // 2. Compact match (spacing/punctuation differences only)
  const compact = compactKey(rawInput);
  if (compact.length >= 2) {
    const compactHit = index.compact.get(compact);
    if (compactHit) return compactHit;
  }

  // 3. Safe minor spelling-error tolerance (never meaning-changing pairs)
  if (norm.length >= 5 && !CONFUSABLE_TOKENS.has(norm) && /^[a-z\s-]+$/.test(norm)) {
    let bestEntry: CambrillionEntry | null = null;
    let bestDist = 99;
    for (const [candidateNorm, entry] of index.exact.entries()) {
      if (isSafePhraseTypo(norm, candidateNorm)) {
        const d = damerauLevenshtein(norm, candidateNorm);
        if (d < bestDist) {
          bestDist = d;
          bestEntry = entry;
        }
      }
    }
    return bestEntry;
  }

  return null;
}

export function mapScoreToTier(score: number): CambrillionTierMeta {
  if (score >= 100) {
    return {
      id: 'prime_meridian',
      label: 'PRIME MERIDIAN',
      tagline: 'True north of the syllabus.',
      emoji: '💎',
      badgeClass:
        'bg-gradient-to-r from-[#0071E3] via-[#5E5CE6] to-[#30D158] text-white shadow-[0_0_24px_rgba(94,92,230,0.45)]',
      textClass:
        'bg-gradient-to-r from-[#0071E3] via-[#5E5CE6] to-[#00C7BE] bg-clip-text text-transparent',
      barClass: 'bg-gradient-to-r from-[#0071E3] via-[#5E5CE6] to-[#30D158]',
    };
  }
  if (score >= 90) {
    return {
      id: 'celestial',
      label: 'CELESTIAL',
      tagline: 'Rarely charted by candidates.',
      emoji: '🟨',
      badgeClass:
        'bg-[#FF9F0A]/15 text-[#B25000] dark:bg-[#FF9F0A]/25 dark:text-[#FFD60A] border border-[#FF9F0A]/30',
      textClass: 'text-[#C96B00] dark:text-[#FFD60A]',
      barClass: 'bg-[#FF9F0A]',
    };
  }
  if (score >= 70) {
    return {
      id: 'deep_water',
      label: 'DEEP WATER',
      tagline: 'Far beyond the core notes.',
      emoji: '🟪',
      badgeClass:
        'bg-[#AF52DE]/14 text-[#7D2CA8] dark:bg-[#BF5AF2]/25 dark:text-[#DA8FFF] border border-[#AF52DE]/25',
      textClass: 'text-[#8944AB] dark:text-[#BF5AF2]',
      barClass: 'bg-[#AF52DE] dark:bg-[#BF5AF2]',
    };
  }
  if (score >= 50) {
    return {
      id: 'uncharted',
      label: 'UNCHARTED',
      tagline: 'Sharp recall beyond the basics.',
      emoji: '🟩',
      badgeClass:
        'bg-[#34C759]/14 text-[#1E7E34] dark:bg-[#30D158]/22 dark:text-[#30D158] border border-[#34C759]/25',
      textClass: 'text-[#248A3D] dark:text-[#30D158]',
      barClass: 'bg-[#34C759] dark:bg-[#30D158]',
    };
  }
  if (score >= 30) {
    return {
      id: 'open_sea',
      label: 'OPEN SEA',
      tagline: 'Solid AS-level navigation.',
      emoji: '🟦',
      badgeClass:
        'bg-[#0071E3]/12 text-[#005BB5] dark:bg-[#0A84FF]/22 dark:text-[#64D2FF] border border-[#0071E3]/25',
      textClass: 'text-[#0071E3] dark:text-[#0A84FF]',
      barClass: 'bg-[#0071E3] dark:bg-[#0A84FF]',
    };
  }
  if (score >= 10) {
    return {
      id: 'harbour',
      label: 'HARBOUR',
      tagline: 'A familiar first-thought pull.',
      emoji: '⬜',
      badgeClass:
        'bg-black/[0.06] text-[#48484A] dark:bg-white/[0.12] dark:text-[#D1D1D6]',
      textClass: 'text-[#6E6E73] dark:text-[#AEAEB2]',
      barClass: 'bg-[#8E8E93]',
    };
  }
  return {
    id: 'off_course',
    label: 'OFF COURSE',
    tagline: 'Not accepted for this prompt.',
    emoji: '🟥',
    badgeClass:
      'bg-[#FF3B30]/12 text-[#C92519] dark:bg-[#FF453A]/20 dark:text-[#FF6961]',
    textClass: 'text-[#FF3B30] dark:text-[#FF453A]',
    barClass: 'bg-[#FF3B30] dark:bg-[#FF453A]',
  };
}

/**
 * Strictly maps a student-recall percentage (0–100) to the 10–100 Cambrillion scale.
 * Lower student recall -> higher rarity score.
 */
export function mapRecallPctToScore(
  recallPct: number
): 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 {
  const pct = Math.max(0.1, Math.min(100, Number(recallPct) || 50));
  if (pct < 2) return 100;
  if (pct < 5) return 90;
  if (pct < 10) return 80;
  if (pct < 18) return 70;
  if (pct < 28) return 60;
  if (pct < 38) return 50;
  if (pct < 50) return 40;
  if (pct < 65) return 30;
  if (pct < 80) return 20;
  return 10;
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededShuffle<T>(arr: T[], seedStr: string): T[] {
  const copy = [...arr];
  let seed = hashSeed(seedStr);
  for (let i = copy.length - 1; i > 0; i -= 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getTodaySeed(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Deterministically selects the ONE shared global Daily 7 across ALL 4 AS subjects
 * using strictly the UTC date seed (identical for every player worldwide).
 * Guarantees at least 1 prompt from each of 9701, 9702, 9708, and 9709.
 */
export function pickSharedDailyRun(
  asPrompts: CambrillionPrompt[],
  seedDate: string = getTodaySeed()
): CambrillionPrompt[] {
  const subjects: SubjectCode[] = ['9701', '9702', '9708', '9709'];
  const picked: CambrillionPrompt[] = [];
  const usedIds = new Set<string>();

  for (const subj of subjects) {
    const group = asPrompts.filter((p) => p.subject === subj);
    if (group.length > 0) {
      const choice = seededShuffle(group, `daily-utc-${seedDate}-${subj}`)[0];
      picked.push(choice);
      usedIds.add(choice.id);
    }
  }

  const remaining = seededShuffle(
    asPrompts.filter((p) => !usedIds.has(p.id)),
    `daily-utc-${seedDate}-rest`
  );
  for (const p of remaining) {
    if (picked.length >= TOTAL_QUESTIONS) break;
    picked.push(p);
    usedIds.add(p.id);
  }

  return seededShuffle(picked, `daily-utc-${seedDate}-order`).slice(0, TOTAL_QUESTIONS);
}

/**
 * Selects a fresh 7-prompt Random Run from the AS pool (non-official practice run).
 * Attempts to exclude today's Daily 7 IDs when enough prompts exist so players get fresh questions.
 */
export function pickRandomAsRun(
  asPrompts: CambrillionPrompt[],
  avoidIds: string[] = [],
  randomSeed: string = `${Date.now()}-${Math.random()}`
): CambrillionPrompt[] {
  const avoid = new Set(avoidIds);
  const freshPool = asPrompts.filter((p) => !avoid.has(p.id));
  const pool = freshPool.length >= TOTAL_QUESTIONS ? freshPool : asPrompts;
  return seededShuffle(pool, `random-run-${randomSeed}`).slice(0, TOTAL_QUESTIONS);
}

/**
 * Deterministically selects 7 distinct prompts for the daily run.
 * Pass a runNonce > 0 when replaying so players get a fresh 7-prompt run.
 */
export function pickDailyCambrillionRun(
  allPrompts: CambrillionPrompt[],
  activeSubject: SubjectCode,
  allSubjectsMix: boolean,
  seedDate: string = getTodaySeed(),
  runNonce = 0
): CambrillionPrompt[] {
  const pool = allSubjectsMix
    ? allPrompts
    : allPrompts.filter((p) => p.subject === activeSubject);

  const seed = `${seedDate}-${allSubjectsMix ? 'ALL' : activeSubject}-r${runNonce}`;
  const shuffled = seededShuffle(pool, seed);
  return shuffled.slice(0, TOTAL_QUESTIONS);
}

/**
 * Returns 3 educational valid answers for an invalid/timeout reveal:
 * Common (10–20 pts), Rare/Mid (50–70 pts), and 1 in a Cambrillion (100 pts).
 */
export function getThreeLearningAnswers(prompt: CambrillionPrompt): CambrillionEntry[] {
  const sorted = getSortedEntriesAsc(prompt);
  if (sorted.length <= 3) return sorted;

  const common = sorted.find((e) => e.score <= 20) ?? sorted[0];
  const rare =
    sorted.find((e) => e.score >= 50 && e.score <= 80 && e.answer !== common.answer) ??
    sorted[Math.floor(sorted.length / 2)];
  const top =
    [...sorted].reverse().find((e) => e.score === 100 && e.answer !== common.answer && e.answer !== rare.answer) ??
    sorted[sorted.length - 1];

  return [common, rare, top];
}

/**
 * Picks a 100-pt "1 in a Cambrillion" pull to flex as a missed opportunity.
 */
export function getMissedCambrillionPull(
  prompt: CambrillionPrompt,
  avoidAnswer?: string
): CambrillionEntry | null {
  const avoidNorm = avoidAnswer ? normalizeCambrillion(avoidAnswer) : '';
  const sortedAsc = getSortedEntriesAsc(prompt);
  for (let i = sortedAsc.length - 1; i >= 0; i -= 1) {
    const entry = sortedAsc[i];
    if (entry.score === 100 && normalizeCambrillion(entry.answer) !== avoidNorm) {
      return entry;
    }
  }
  for (let i = sortedAsc.length - 1; i >= 0; i -= 1) {
    const entry = sortedAsc[i];
    if (normalizeCambrillion(entry.answer) !== avoidNorm) {
      return entry;
    }
  }
  return null;
}

export function buildCambrillionShareCard(params: {
  scopeLabel: string;
  dateLabel: string;
  results: CambrillionRoundResult[];
}): {
  text: string;
  totalScore: number;
  grid: string;
  bestPull: CambrillionRoundResult | null;
  waypoint: OdysseyWaypoint;
} {
  const totalScore = params.results.reduce((sum, r) => sum + r.score, 0);
  const { current: waypoint } = getVoyageWaypoint(totalScore);
  const grid = params.results.map((r) => mapScoreToTier(r.score).emoji).join('');

  const validResults = params.results.filter((r) => r.valid && r.score > 0);
  const bestPull =
    validResults.length > 0
      ? [...validResults].sort((a, b) => b.score - a.score)[0]
      : null;

  const bestLine = bestPull
    ? `Best Pull: ${mapScoreToTier(bestPull.score).emoji} ${bestPull.score} pts — ${bestPull.canonical}`
    : 'Best Pull: None this voyage';

  const text = [
    `Cambrillion — The Odyssey Meridian Voyage (${params.scopeLabel} · ${params.dateLabel})`,
    `⛵ Waypoint: ${waypoint.name} • ${totalScore}/${MAX_SCORE} pts`,
    bestLine,
    grid,
    `#Cambrillion`,
  ].join('\n');

  return { text, totalScore, grid, bestPull, waypoint };
}

export interface CachedAiVerdict {
  valid: boolean;
  canonical: string;
  recallPct?: number;
  score: number;
  note: string;
  cachedAt: number;
}

const AI_CACHE_KEY = 'meridian.cambrillion.aiCache.v1';
const AI_CACHE_MAX_ENTRIES = 250;

export function buildAiCacheKey(
  subjectCode: SubjectCode,
  promptId: string,
  answer: string
): string {
  return `${subjectCode}:${promptId}:${normalizeCambrillion(answer)}`;
}

export function getCachedAiVerdict(
  subjectCode: SubjectCode,
  promptId: string,
  answer: string
): CachedAiVerdict | null {
  try {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(AI_CACHE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, CachedAiVerdict>;
    const key = buildAiCacheKey(subjectCode, promptId, answer);
    return map[key] ?? null;
  } catch {
    return null;
  }
}

export function setCachedAiVerdict(
  subjectCode: SubjectCode,
  promptId: string,
  answer: string,
  verdict: Omit<CachedAiVerdict, 'cachedAt'>
): void {
  try {
    if (typeof window === 'undefined') return;
    const raw = window.localStorage.getItem(AI_CACHE_KEY);
    const map: Record<string, CachedAiVerdict> = raw ? JSON.parse(raw) : {};
    const key = buildAiCacheKey(subjectCode, promptId, answer);
    map[key] = { ...verdict, cachedAt: Date.now() };

    const entries = Object.entries(map);
    if (entries.length > AI_CACHE_MAX_ENTRIES) {
      entries.sort((a, b) => b[1].cachedAt - a[1].cachedAt);
      const trimmed = Object.fromEntries(entries.slice(0, AI_CACHE_MAX_ENTRIES));
      window.localStorage.setItem(AI_CACHE_KEY, JSON.stringify(trimmed));
    } else {
      window.localStorage.setItem(AI_CACHE_KEY, JSON.stringify(map));
    }
  } catch {
    // ignore quota errors
  }
}

export function pickTopicPackRun(
  allPrompts: CambrillionPrompt[],
  promptIds: string[],
  runNonce = 0
): CambrillionPrompt[] {
  const byId = new Map(allPrompts.map((p) => [p.id, p]));
  const selected = promptIds
    .map((id) => byId.get(id))
    .filter((p): p is CambrillionPrompt => Boolean(p));

  const deck = runNonce > 0 ? seededShuffle(selected, `pack-${promptIds.join(',')}-r${runNonce}`) : selected;
  return deck.slice(0, TOTAL_QUESTIONS);
}

export interface PartyStanding {
  name: string;
  score: number;
  results: CambrillionRoundResult[];
}

export function buildPartyShareCard(params: {
  scopeLabel: string;
  standings: PartyStanding[];
}): string {
  const sorted = [...params.standings].sort((a, b) => b.score - a.score);
  const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣'];
  const leader = sorted[0];
  const leaderWaypoint = leader ? getVoyageWaypoint(leader.score).current.name : 'Home Port';
  const lines = sorted.map((p, i) => {
    const grid = p.results.map((r) => mapScoreToTier(r.score).emoji).join('');
    return `${medals[i] ?? `${i + 1}.`} ${p.name}: ${p.score}/${MAX_SCORE} ${grid}`;
  });
  return [
    `Cambrillion Party Voyage (${params.scopeLabel})`,
    ...(leader ? [`⛵ Lead Waypoint: ${leaderWaypoint} • ${leader.score}/${MAX_SCORE} pts`] : []),
    ...lines,
    `#Cambrillion`,
  ].join('\n');
}

const DAILY_EPOCH_UTC = Date.UTC(2026, 10, 12); // #1 anchored so 2026-12-26 = #45

export function getDailySeedNumber(seedDate: string = getTodaySeed()): number {
  const [y, m, d] = seedDate.split('-').map(Number);
  if (!y || !m || !d) return 1;
  const targetUtc = Date.UTC(y, m - 1, d);
  const diffDays = Math.floor((targetUtc - DAILY_EPOCH_UTC) / 86_400_000);
  return Math.max(1, diffDays + 1);
}

const SEEN_PROMPTS_KEY = 'meridian.cambrillion.seenPrompts.v1';
const SEEN_MAX_IDS = 120;

export function getSeenPromptIds(): string[] {
  try {
    if (typeof window === 'undefined') return [];
    const raw = window.localStorage.getItem(SEEN_PROMPTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function markPromptSeen(promptId: string): string[] {
  const current = getSeenPromptIds();
  const next = [promptId, ...current.filter((id) => id !== promptId)].slice(0, SEEN_MAX_IDS);
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(SEEN_PROMPTS_KEY, JSON.stringify(next));
    }
  } catch {
    // ignore quota errors
  }
  return next;
}

export function pickNextUnseenPrompt(
  pool: CambrillionPrompt[],
  seenIds: string[]
): CambrillionPrompt | null {
  if (pool.length === 0) return null;
  const seenSet = new Set(seenIds);
  const unseen = pool.filter((p) => !seenSet.has(p.id));
  if (unseen.length === 0) return null;
  const idx = Math.floor(Math.random() * unseen.length);
  return unseen[idx];
}

export interface OfficialDailyResultRow {
  promptId: string;
  subject: SubjectCode;
  category: string;
  userAnswer: string;
  canonical: string;
  score: number;
  valid: boolean;
  reason: CambrillionRoundResult['reason'];
  note: string;
}

export interface OfficialDailyRecord {
  seedDate: string;
  seedNumber: number;
  totalScore: number;
  xpEarned: number;
  grid: string;
  shareText: string;
  results: OfficialDailyResultRow[];
  completedAt: number;
}

const DAILY_RECORD_KEY = 'meridian.cambrillion.dailyRecord.v1';

export function getOfficialDailyRecord(seedDate: string = getTodaySeed()): OfficialDailyRecord | null {
  try {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(DAILY_RECORD_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, OfficialDailyRecord>;
    return map[seedDate] ?? null;
  } catch {
    return null;
  }
}

/**
 * Persists the official Daily 7 score and share card strictly once per UTC date.
 * Never overwrites an existing completed record for that date.
 */
export function saveOfficialDailyRecord(record: OfficialDailyRecord): OfficialDailyRecord {
  try {
    if (typeof window === 'undefined') return record;
    const raw = window.localStorage.getItem(DAILY_RECORD_KEY);
    const map: Record<string, OfficialDailyRecord> = raw ? JSON.parse(raw) : {};
    if (map[record.seedDate]) {
      return map[record.seedDate];
    }
    map[record.seedDate] = record;
    // Retain latest 30 days
    const keys = Object.keys(map).sort().reverse();
    if (keys.length > 30) {
      const trimmed: Record<string, OfficialDailyRecord> = {};
      for (const k of keys.slice(0, 30)) trimmed[k] = map[k];
      window.localStorage.setItem(DAILY_RECORD_KEY, JSON.stringify(trimmed));
    } else {
      window.localStorage.setItem(DAILY_RECORD_KEY, JSON.stringify(map));
    }
  } catch {
    // ignore quota errors
  }
  return record;
}

export function buildRandomRunShareCard(params: {
  results: CambrillionRoundResult[];
}): {
  text: string;
  totalScore: number;
  grid: string;
  waypoint: OdysseyWaypoint;
} {
  const totalScore = params.results.reduce((sum, r) => sum + r.score, 0);
  const { current: waypoint } = getVoyageWaypoint(totalScore);
  const grid = params.results.map((r) => mapScoreToTier(r.score).emoji).join('');
  const validResults = params.results.filter((r) => r.valid && r.score > 0);
  const bestPull =
    validResults.length > 0
      ? [...validResults].sort((a, b) => b.score - a.score)[0]
      : null;

  const text = [
    `Cambrillion Random Run (Practice — does not count toward Daily 7)`,
    `⛵ Waypoint: ${waypoint.name} • ${totalScore}/${MAX_SCORE} pts`,
    bestPull
      ? `Best Pull: ${mapScoreToTier(bestPull.score).emoji} ${bestPull.score} pts — ${bestPull.canonical}`
      : 'Best Pull: None this run',
    grid,
    `#Cambrillion`,
  ].join('\n');

  return { text, totalScore, grid, waypoint };
}

export function buildEndlessShareCard(params: {
  scopeLabel: string;
  results: CambrillionRoundResult[];
}): string {
  const totalScore = params.results.reduce((sum, r) => sum + r.score, 0);
  const streak = params.results.filter((r) => r.valid && r.score > 0).length;
  const { current: waypoint } = getVoyageWaypoint(Math.min(MAX_SCORE, totalScore));
  const grid = params.results.slice(-14).map((r) => mapScoreToTier(r.score).emoji).join('');
  const validResults = params.results.filter((r) => r.valid && r.score > 0);
  const bestPull =
    validResults.length > 0
      ? [...validResults].sort((a, b) => b.score - a.score)[0]
      : null;

  return [
    `Cambrillion Endless (${params.scopeLabel})`,
    `⛵ Waypoint: ${waypoint.name} • ${totalScore} pts · ${params.results.length} rounds (${streak} valid)`,
    bestPull
      ? `Best Pull: ${mapScoreToTier(bestPull.score).emoji} ${bestPull.score} pts — ${bestPull.canonical}`
      : 'Best Pull: None yet',
    grid,
    `#Cambrillion`,
  ].join('\n');
}
