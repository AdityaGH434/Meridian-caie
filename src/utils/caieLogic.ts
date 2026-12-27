import type {
  DifficultyTier,
  PastPaper,
  SubjectCode,
  VaultFilters,
  WeakTopicStat,
  WorkspaceState,
} from '../types/caie';

export function filterBySubjectScope<T extends { subject: SubjectCode }>(
  items: T[],
  activeSubject: SubjectCode,
  includeAllSubjects: boolean
): T[] {
  if (includeAllSubjects) return items;
  return items.filter((item) => item.subject === activeSubject);
}

export function computeThresholdPct(thresholdA: number, maxMarks: number): number {
  if (maxMarks <= 0) return 0;
  return Math.round((thresholdA / maxMarks) * 100);
}

export function computeDifficultyTier(
  thresholdA: number,
  maxMarks: number
): DifficultyTier {
  const pct = computeThresholdPct(thresholdA, maxMarks);
  if (pct < 60) return 'Brutal Paper';
  if (pct < 70) return 'High Difficulty';
  if (pct < 78) return 'Standard';
  return 'Accessible';
}

export function filterPapers(
  papers: PastPaper[],
  filters: VaultFilters,
  bookmarkedIds: string[]
): PastPaper[] {
  const query = filters.searchQuery.trim().toLowerCase();

  return papers.filter((paper) => {
    if (paper.subject !== filters.subject) return false;
    if (filters.component !== 'ALL' && paper.component !== filters.component) {
      return false;
    }
    if (filters.session !== 'ALL' && paper.session !== filters.session) {
      return false;
    }
    if (filters.year !== 'ALL' && String(paper.year) !== filters.year) {
      return false;
    }
    if (filters.variant !== 'ALL' && String(paper.variant) !== filters.variant) {
      return false;
    }
    if (
      filters.topicId !== 'ALL' &&
      !paper.topicsCovered.includes(filters.topicId)
    ) {
      return false;
    }
    if (filters.bookmarkedOnly && !bookmarkedIds.includes(paper.id)) {
      return false;
    }
    if (query) {
      const hay = [
        paper.paperCode,
        paper.component,
        paper.session,
        String(paper.year),
        ...paper.questions.map((q) => q.prompt),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

export interface KeywordCheckResult {
  matched: string[];
  missing: string[];
  scoreRatio: number;
}

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s\-+]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function auditKeywords(
  studentAnswer: string,
  requiredKeywords: string[]
): KeywordCheckResult {
  if (requiredKeywords.length === 0) {
    return { matched: [], missing: [], scoreRatio: 1 };
  }
  const normalized = normalizeText(studentAnswer);
  const matched: string[] = [];
  const missing: string[] = [];

  for (const kw of requiredKeywords) {
    const cleanKw = normalizeText(kw);
    if (cleanKw && normalized.includes(cleanKw)) {
      matched.push(kw);
    } else {
      missing.push(kw);
    }
  }

  return {
    matched,
    missing,
    scoreRatio: matched.length / requiredKeywords.length,
  };
}

export function checkKeywordSniperAnswer(
  userInput: string,
  acceptedAnswers: string[]
): boolean {
  const cleaned = normalizeText(userInput);
  if (!cleaned) return false;
  return acceptedAnswers.some((ans) => {
    const target = normalizeText(ans);
    if (!target) return false;
    return cleaned === target || cleaned.includes(target);
  });
}

export function evaluateThresholdGuess(
  baseThresholdA: number,
  baseMaxMarks: number,
  challengerThresholdA: number,
  challengerMaxMarks: number,
  guess: 'higher' | 'lower'
): {
  correct: boolean;
  basePct: number;
  challengerPct: number;
  outcome: 'higher' | 'lower' | 'equal';
} {
  const basePct = computeThresholdPct(baseThresholdA, baseMaxMarks);
  const challengerPct = computeThresholdPct(challengerThresholdA, challengerMaxMarks);

  if (challengerPct === basePct) {
    return { correct: true, basePct, challengerPct, outcome: 'equal' };
  }
  const outcome = challengerPct > basePct ? 'higher' : 'lower';
  return {
    correct: guess === outcome,
    basePct,
    challengerPct,
    outcome,
  };
}

export interface BlitzRoundResult {
  correct: boolean;
  subject: SubjectCode;
  topicId: string;
}

export function calculateBlitzScore(
  results: BlitzRoundResult[],
  remainingSeconds: number
): {
  correctCount: number;
  total: number;
  accuracyPct: number;
  xpEarned: number;
  shareGrid: string;
} {
  const total = results.length;
  const correctCount = results.filter((r) => r.correct).length;
  const accuracyPct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const timeBonus = correctCount > 0 ? Math.max(0, Math.round(remainingSeconds * 0.5)) : 0;
  const xpEarned = correctCount * 35 + timeBonus + (correctCount === total && total > 0 ? 50 : 0);
  const shareGrid = results.map((r) => (r.correct ? '🟩' : '🟥')).join('');
  return { correctCount, total, accuracyPct, xpEarned, shareGrid };
}

export function buildDiscordShareText(params: {
  mode: string;
  dateLabel: string;
  scoreLabel: string;
  grid: string;
  xpEarned: number;
  streakDays: number;
}): string {
  return [
    `Meridian CAIE — ${params.mode} (${params.dateLabel})`,
    `Score: ${params.scoreLabel} · +${params.xpEarned} XP · ${params.streakDays}d streak`,
    params.grid,
    `Beat the examiner traps at meridian-caie.app`,
  ].join('\n');
}

export function updateWeakTopicStats(
  current: Record<string, WeakTopicStat>,
  topicId: string,
  subject: SubjectCode,
  marksEarned: number,
  marksAvailable: number,
  nowIso: string = new Date().toISOString()
): Record<string, WeakTopicStat> {
  const existing = current[topicId];
  const next: WeakTopicStat = {
    topicId,
    subject,
    marksEarned: (existing?.marksEarned ?? 0) + Math.max(0, marksEarned),
    marksAvailable: (existing?.marksAvailable ?? 0) + Math.max(0, marksAvailable),
    attempts: (existing?.attempts ?? 0) + 1,
    lastPracticed: nowIso,
  };
  return { ...current, [topicId]: next };
}

export function getMasteryPct(stat: WeakTopicStat | undefined): number {
  if (!stat || stat.marksAvailable <= 0) return 0;
  return Math.round((stat.marksEarned / stat.marksAvailable) * 100);
}

export function buildPriorityRevisionList(
  stats: Record<string, WeakTopicStat>,
  subjectFilter?: SubjectCode
): Array<WeakTopicStat & { masteryPct: number; urgency: 'Critical' | 'Review' | 'Solid' }> {
  return Object.values(stats)
    .filter((s) => (!subjectFilter ? true : s.subject === subjectFilter))
    .map((s) => {
      const masteryPct = getMasteryPct(s);
      const urgency: 'Critical' | 'Review' | 'Solid' =
        masteryPct < 55 ? 'Critical' : masteryPct < 80 ? 'Review' : 'Solid';
      return { ...s, masteryPct, urgency };
    })
    .sort((a, b) => a.masteryPct - b.masteryPct || b.marksAvailable - a.marksAvailable);
}

export const PAPER_COMPLETE_XP = 25;

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function diffLocalCalendarDays(fromKey: string, toKey: string): number | null {
  const matchFrom = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fromKey);
  const matchTo = /^(\d{4})-(\d{2})-(\d{2})$/.exec(toKey);
  if (!matchFrom || !matchTo) return null;
  const fromUtc = Date.UTC(Number(matchFrom[1]), Number(matchFrom[2]) - 1, Number(matchFrom[3]));
  const toUtc = Date.UTC(Number(matchTo[1]), Number(matchTo[2]) - 1, Number(matchTo[3]));
  return Math.round((toUtc - fromUtc) / 86_400_000);
}

export function normalizeStreakForToday(
  streakDays: number,
  lastActiveDate: string,
  todayKey: string = getLocalDateKey()
): number {
  const cleanStreak = Math.max(0, Math.floor(Number(streakDays) || 0));
  if (cleanStreak === 0 || !lastActiveDate) return 0;
  const diff = diffLocalCalendarDays(lastActiveDate, todayKey);
  if (diff === 0 || diff === 1) {
    return cleanStreak;
  }
  return 0;
}

export function applyDailyStreakActivity(
  state: WorkspaceState,
  todayKey: string = getLocalDateKey()
): WorkspaceState {
  const cleanStreak = Math.max(0, Math.floor(Number(state.streakDays) || 0));
  const diff = state.lastActiveDate
    ? diffLocalCalendarDays(state.lastActiveDate, todayKey)
    : null;

  if (diff === 0) {
    return {
      ...state,
      streakDays: Math.max(1, cleanStreak),
      lastActiveDate: todayKey,
    };
  }
  if (diff === 1 && cleanStreak > 0) {
    return {
      ...state,
      streakDays: cleanStreak + 1,
      lastActiveDate: todayKey,
    };
  }
  return {
    ...state,
    streakDays: 1,
    lastActiveDate: todayKey,
  };
}

export interface CambrillionCompletionMeta {
  isDaily?: boolean;
  updateBestScore?: boolean;
  runId?: string;
  todayKey?: string;
}

export function recordCambrillionCompletion(
  state: WorkspaceState,
  totalScore: number,
  xpEarned: number,
  meta: CambrillionCompletionMeta = {}
): WorkspaceState {
  const runId = meta.runId?.trim();
  const awardedRuns = state.rewardedRunIds ?? [];
  if (runId && awardedRuns.includes(runId)) {
    return state;
  }

  const safeXp = Math.max(0, Math.round(xpEarned));
  const nextRewardedRuns = runId ? [...awardedRuns, runId].slice(-80) : awardedRuns;
  const nextBestScore =
    meta.updateBestScore === false
      ? state.cambrillionBestScore
      : state.cambrillionBestScore == null
        ? totalScore
        : Math.max(state.cambrillionBestScore, totalScore);

  const updated: WorkspaceState = {
    ...state,
    totalXp: Math.max(0, state.totalXp) + safeXp,
    rewardedRunIds: nextRewardedRuns,
    cambrillionBestScore: nextBestScore,
  };

  if (meta.isDaily) {
    return applyDailyStreakActivity(updated, meta.todayKey ?? getLocalDateKey());
  }
  return updated;
}

export function recordPaperCompletion(
  state: WorkspaceState,
  paperId: string,
  todayKey: string = getLocalDateKey()
): WorkspaceState {
  if (!paperId) return state;
  const rewardedPapers = state.rewardedPaperIds ?? [];
  if (rewardedPapers.includes(paperId)) {
    return state;
  }

  const updated: WorkspaceState = {
    ...state,
    totalXp: Math.max(0, state.totalXp) + PAPER_COMPLETE_XP,
    rewardedPaperIds: [...rewardedPapers, paperId],
  };

  return applyDailyStreakActivity(updated, todayKey);
}

export function recordDecoderResult(
  state: WorkspaceState,
  params: {
    topicId: string;
    subject: SubjectCode;
    marksEarned: number;
    marksAvailable: number;
    todayKey?: string;
    nowIso?: string;
  }
): WorkspaceState {
  const safeEarned = Math.max(0, params.marksEarned);
  const nextWeakTopics = params.topicId
    ? updateWeakTopicStats(
        state.weakTopics,
        params.topicId,
        params.subject,
        safeEarned,
        params.marksAvailable,
        params.nowIso
      )
    : state.weakTopics;

  const updated: WorkspaceState = {
    ...state,
    totalXp: Math.max(0, state.totalXp) + safeEarned * 15,
    weakTopics: nextWeakTopics,
  };

  return applyDailyStreakActivity(updated, params.todayKey ?? getLocalDateKey());
}

export function buildDefaultWorkspaceState(): WorkspaceState {
  return {
    activeSubject: '9701',
    activeWorkspace: 'blitz',
    theme: 'light',
    bookmarkedPaperIds: ['paper-9701-22-mj-24', 'paper-9709-12-mj-24'],
    streakDays: 0,
    totalXp: 0,
    lastActiveDate: '',
    progressResetV1: true,
    rewardedPaperIds: [],
    rewardedRunIds: [],
    blitzBestScore: 0,
    thresholdBestStreak: 0,
    weakTopics: {
      '9701-15': {
        topicId: '9701-15',
        subject: '9701',
        marksEarned: 4,
        marksAvailable: 10,
        attempts: 3,
        lastPracticed: '2026-12-22T18:10:00.000Z',
      },
      '9701-14': {
        topicId: '9701-14',
        subject: '9701',
        marksEarned: 7,
        marksAvailable: 12,
        attempts: 4,
        lastPracticed: '2026-12-21T15:30:00.000Z',
      },
      '9701-3': {
        topicId: '9701-3',
        subject: '9701',
        marksEarned: 9,
        marksAvailable: 10,
        attempts: 3,
        lastPracticed: '2026-12-20T12:00:00.000Z',
      },
      '9702-7': {
        topicId: '9702-7',
        subject: '9702',
        marksEarned: 5,
        marksAvailable: 11,
        attempts: 3,
        lastPracticed: '2026-12-22T09:00:00.000Z',
      },
      '9702-22': {
        topicId: '9702-22',
        subject: '9702',
        marksEarned: 6,
        marksAvailable: 8,
        attempts: 2,
        lastPracticed: '2026-12-21T19:00:00.000Z',
      },
      '9709-1.5': {
        topicId: '9709-1.5',
        subject: '9709',
        marksEarned: 6,
        marksAvailable: 13,
        attempts: 4,
        lastPracticed: '2026-12-22T14:20:00.000Z',
      },
      '9709-1.2': {
        topicId: '9709-1.2',
        subject: '9709',
        marksEarned: 8,
        marksAvailable: 10,
        attempts: 2,
        lastPracticed: '2026-12-19T11:00:00.000Z',
      },
      '9708-6': {
        topicId: '9708-6',
        subject: '9708',
        marksEarned: 4,
        marksAvailable: 8,
        attempts: 2,
        lastPracticed: '2026-12-21T17:45:00.000Z',
      },
      '9708-2': {
        topicId: '9708-2',
        subject: '9708',
        marksEarned: 9,
        marksAvailable: 11,
        attempts: 3,
        lastPracticed: '2026-12-20T08:15:00.000Z',
      },
    },
    customTools: [],
  };
}
