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
  | 'cambrillion'
  | 'mythic'
  | 'ultra_rare'
  | 'rare'
  | 'uncommon'
  | 'common'
  | 'invalid';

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

export function matchCambrillionEntry(
  prompt: CambrillionPrompt,
  rawInput: string
): CambrillionEntry | null {
  const norm = normalizeCambrillion(rawInput);
  if (!norm) return null;

  const index = getPromptMatchIndex(prompt);
  const exactHit = index.exact.get(norm);
  if (exactHit) return exactHit;

  const compact = compactKey(rawInput);
  if (compact.length >= 2) {
    return index.compact.get(compact) ?? null;
  }
  return null;
}

export function mapScoreToTier(score: number): CambrillionTierMeta {
  if (score >= 100) {
    return {
      id: 'cambrillion',
      label: '1 IN A CAMBRILLION',
      tagline: 'Unbelievable syllabus pull.',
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
      id: 'mythic',
      label: 'MYTHIC',
      tagline: 'Examiner Report territory.',
      emoji: '🟨',
      badgeClass:
        'bg-[#FF9F0A]/15 text-[#B25000] dark:bg-[#FF9F0A]/25 dark:text-[#FFD60A] border border-[#FF9F0A]/30',
      textClass: 'text-[#C96B00] dark:text-[#FFD60A]',
      barClass: 'bg-[#FF9F0A]',
    };
  }
  if (score >= 70) {
    return {
      id: 'ultra_rare',
      label: 'ULTRA RARE',
      tagline: 'Top 5% of candidates.',
      emoji: '🟪',
      badgeClass:
        'bg-[#AF52DE]/14 text-[#7D2CA8] dark:bg-[#BF5AF2]/25 dark:text-[#DA8FFF] border border-[#AF52DE]/25',
      textClass: 'text-[#8944AB] dark:text-[#BF5AF2]',
      barClass: 'bg-[#AF52DE] dark:bg-[#BF5AF2]',
    };
  }
  if (score >= 50) {
    return {
      id: 'rare',
      label: 'RARE',
      tagline: 'Textbook deep cut.',
      emoji: '🟩',
      badgeClass:
        'bg-[#34C759]/14 text-[#1E7E34] dark:bg-[#30D158]/22 dark:text-[#30D158] border border-[#34C759]/25',
      textClass: 'text-[#248A3D] dark:text-[#30D158]',
      barClass: 'bg-[#34C759] dark:bg-[#30D158]',
    };
  }
  if (score >= 30) {
    return {
      id: 'uncommon',
      label: 'UNCOMMON',
      tagline: 'Solid recall.',
      emoji: '🟦',
      badgeClass:
        'bg-[#0071E3]/12 text-[#005BB5] dark:bg-[#0A84FF]/22 dark:text-[#64D2FF] border border-[#0071E3]/25',
      textClass: 'text-[#0071E3] dark:text-[#0A84FF]',
      barClass: 'bg-[#0071E3] dark:bg-[#0A84FF]',
    };
  }
  if (score >= 10) {
    return {
      id: 'common',
      label: 'COMMON',
      tagline: 'Everyone wrote this.',
      emoji: '⬜',
      badgeClass:
        'bg-black/[0.06] text-[#48484A] dark:bg-white/[0.12] dark:text-[#D1D1D6]',
      textClass: 'text-[#6E6E73] dark:text-[#AEAEB2]',
      barClass: 'bg-[#8E8E93]',
    };
  }
  return {
    id: 'invalid',
    label: 'MISS',
    tagline: 'Not on the syllabus.',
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
