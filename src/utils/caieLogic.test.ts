import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PAPER_COMPLETE_XP,
  applyDailyStreakActivity,
  auditKeywords,
  buildDefaultWorkspaceState,
  buildDiscordShareText,
  buildPriorityRevisionList,
  calculateBlitzScore,
  checkKeywordSniperAnswer,
  computeDifficultyTier,
  computeThresholdPct,
  diffLocalCalendarDays,
  evaluateThresholdGuess,
  filterBySubjectScope,
  filterPapers,
  normalizeStreakForToday,
  recordCambrillionCompletion,
  recordDecoderResult,
  recordPaperCompletion,
  updateWeakTopicStats,
} from './caieLogic';
import type { PastPaper } from '../types/caie';

const samplePapers: PastPaper[] = [
  {
    id: 'p1',
    subject: '9701',
    paperCode: '9701/22/M/J/24',
    component: 'Paper 2 Structured',
    session: 'May/June',
    year: 2024,
    variant: 2,
    maxMarks: 60,
    thresholdA: 34,
    thresholdB: 28,
    thresholdC: 22,
    durationMinutes: 75,
    topicsCovered: ['9701-14', '9701-15'],
    questions: [
      {
        id: 'q1',
        number: '1(a)',
        topicId: '9701-14',
        marks: 3,
        prompt: 'Explain the mechanism of electrophilic addition of HBr to propene.',
        markScheme: [],
        examinerNote: 'Arrow must originate from the C=C double bond.',
        modelAnswer: 'Dipole on H-Br, curly arrow from double bond to Hδ+.',
      },
    ],
  },
  {
    id: 'p2',
    subject: '9701',
    paperCode: '9701/11/O/N/23',
    component: 'Paper 1 MCQ',
    session: 'Oct/Nov',
    year: 2023,
    variant: 1,
    maxMarks: 40,
    thresholdA: 30,
    thresholdB: 26,
    thresholdC: 22,
    durationMinutes: 75,
    topicsCovered: ['9701-3'],
    questions: [],
  },
];

test('computeThresholdPct and computeDifficultyTier classify papers correctly', () => {
  assert.equal(computeThresholdPct(34, 60), 57);
  assert.equal(computeDifficultyTier(34, 60), 'Brutal Paper');
  assert.equal(computeDifficultyTier(40, 60), 'High Difficulty');
  assert.equal(computeDifficultyTier(44, 60), 'Standard');
  assert.equal(computeDifficultyTier(32, 40), 'Accessible');
  assert.equal(computeThresholdPct(10, 0), 0);
});

test('filterPapers filters by component, variant, topic, bookmark, and search', () => {
  const baseFilters = {
    subject: '9701' as const,
    component: 'ALL',
    session: 'ALL' as const,
    year: 'ALL',
    variant: 'ALL',
    topicId: 'ALL',
    bookmarkedOnly: false,
    searchQuery: '',
  };

  assert.equal(filterPapers(samplePapers, baseFilters, []).length, 2);
  assert.equal(
    filterPapers(samplePapers, { ...baseFilters, component: 'Paper 1 MCQ' }, []).length,
    1
  );
  assert.equal(
    filterPapers(samplePapers, { ...baseFilters, topicId: '9701-15' }, []).length,
    1
  );
  assert.equal(
    filterPapers(samplePapers, { ...baseFilters, bookmarkedOnly: true }, ['p2']).map((p) => p.id)[0],
    'p2'
  );
  assert.equal(
    filterPapers(samplePapers, { ...baseFilters, searchQuery: 'propene' }, []).length,
    1
  );
});

test('auditKeywords and checkKeywordSniperAnswer detect required CAIE phrasing', () => {
  const audit = auditKeywords(
    'The pi bond has delocalized electrons that overlap sideways.',
    ['delocalized electrons', 'ceteris paribus']
  );
  assert.deepEqual(audit.matched, ['delocalized electrons']);
  assert.deepEqual(audit.missing, ['ceteris paribus']);
  assert.equal(audit.scoreRatio, 0.5);

  assert.equal(checkKeywordSniperAnswer('Ceteris paribus!', ['ceteris paribus']), true);
  assert.equal(checkKeywordSniperAnswer('everything else', ['ceteris paribus']), false);
});

test('evaluateThresholdGuess compares percentage thresholds accurately', () => {
  const res1 = evaluateThresholdGuess(34, 60, 42, 60, 'higher');
  assert.equal(res1.correct, true);
  assert.equal(res1.basePct, 57);
  assert.equal(res1.challengerPct, 70);

  const res2 = evaluateThresholdGuess(30, 40, 28, 40, 'higher');
  assert.equal(res2.correct, false);
  assert.equal(res2.outcome, 'lower');

  const tie = evaluateThresholdGuess(30, 40, 45, 60, 'lower');
  assert.equal(tie.correct, true);
  assert.equal(tie.outcome, 'equal');
});

test('calculateBlitzScore and buildDiscordShareText generate XP and share grid', () => {
  const scored = calculateBlitzScore(
    [
      { correct: true, subject: '9701', topicId: '9701-15' },
      { correct: false, subject: '9701', topicId: '9701-14' },
      { correct: true, subject: '9702', topicId: '9702-7' },
    ],
    40
  );
  assert.equal(scored.correctCount, 2);
  assert.equal(scored.accuracyPct, 67);
  assert.equal(scored.shareGrid, '🟩🟥🟩');
  assert.equal(scored.xpEarned, 2 * 35 + 20);

  const text = buildDiscordShareText({
    mode: 'Examiner Trap Blitz',
    dateLabel: '23 Dec',
    scoreLabel: '2/3',
    grid: scored.shareGrid,
    xpEarned: scored.xpEarned,
    streakDays: 6,
  });
  assert.ok(text.includes('🟩🟥🟩'));
  assert.ok(text.includes('6d streak'));
});

test('updateWeakTopicStats and buildPriorityRevisionList rank weakest topics first', () => {
  let stats = updateWeakTopicStats({}, '9701-15', '9701', 1, 4, '2026-12-23T00:00:00Z');
  stats = updateWeakTopicStats(stats, '9701-3', '9701', 4, 4, '2026-12-23T00:00:00Z');
  stats = updateWeakTopicStats(stats, '9701-15', '9701', 1, 2, '2026-12-23T01:00:00Z');

  const ranked = buildPriorityRevisionList(stats, '9701');
  assert.equal(ranked[0].topicId, '9701-15');
  assert.equal(ranked[0].masteryPct, 33);
  assert.equal(ranked[0].urgency, 'Critical');
  assert.equal(ranked[1].urgency, 'Solid');
});

test('filterBySubjectScope filters by active subject or returns all subjects mix', () => {
  const deck = [
    { id: '1', subject: '9701' as const },
    { id: '2', subject: '9702' as const },
    { id: '3', subject: '9709' as const },
    { id: '4', subject: '9708' as const },
    { id: '5', subject: '9701' as const },
  ];
  assert.equal(filterBySubjectScope(deck, '9701', false).length, 2);
  assert.equal(filterBySubjectScope(deck, '9702', false).length, 1);
  assert.equal(filterBySubjectScope(deck, '9701', true).length, 5);
});

test('buildDefaultWorkspaceState starts new users at 0 streakDays and 0 totalXp', () => {
  const initial = buildDefaultWorkspaceState();
  assert.equal(initial.streakDays, 0);
  assert.equal(initial.totalXp, 0);
  assert.equal(initial.lastActiveDate, '');
  assert.equal(initial.progressResetV1, true);
  assert.deepEqual(initial.rewardedPaperIds, []);
  assert.deepEqual(initial.rewardedRunIds, []);
});

test('applyDailyStreakActivity and normalizeStreakForToday enforce local calendar day rules', () => {
  assert.equal(diffLocalCalendarDays('2026-12-26', '2026-12-27'), 1);
  assert.equal(diffLocalCalendarDays('2026-12-25', '2026-12-27'), 2);

  // First qualifying activity -> 1d streak
  const day1 = applyDailyStreakActivity(buildDefaultWorkspaceState(), '2026-12-25');
  assert.equal(day1.streakDays, 1);
  assert.equal(day1.lastActiveDate, '2026-12-25');

  // Multiple activities on the same calendar day never increment twice
  const day1Again = applyDailyStreakActivity(day1, '2026-12-25');
  assert.equal(day1Again.streakDays, 1);

  // Next consecutive calendar day -> 2d streak
  const day2 = applyDailyStreakActivity(day1Again, '2026-12-26');
  assert.equal(day2.streakDays, 2);

  // Normalize on same day or yesterday preserves streak; missed day (>=2 days gap) resets to 0
  assert.equal(normalizeStreakForToday(2, '2026-12-26', '2026-12-26'), 2);
  assert.equal(normalizeStreakForToday(2, '2026-12-26', '2026-12-27'), 2);
  assert.equal(normalizeStreakForToday(2, '2026-12-26', '2026-12-28'), 0);

  // New activity after a missed day restarts streak at 1
  const restarted = applyDailyStreakActivity(day2, '2026-12-28');
  assert.equal(restarted.streakDays, 1);
  assert.equal(restarted.lastActiveDate, '2026-12-28');
});

test('recordPaperCompletion awards XP once per paper and never double-credits on recheck', () => {
  let state = buildDefaultWorkspaceState();
  state = recordPaperCompletion(state, '9701_s24_22', '2026-12-27');
  assert.equal(state.totalXp, PAPER_COMPLETE_XP);
  assert.equal(state.streakDays, 1);

  // Re-checking the same paper must not add XP or change streak
  const rechecked = recordPaperCompletion(state, '9701_s24_22', '2026-12-27');
  assert.equal(rechecked.totalXp, PAPER_COMPLETE_XP);
  assert.equal(rechecked.streakDays, 1);

  // Second distinct paper same day adds XP once, keeps streak capped at 1 for the day
  const secondPaper = recordPaperCompletion(rechecked, '9701_s24_12', '2026-12-27');
  assert.equal(secondPaper.totalXp, PAPER_COMPLETE_XP * 2);
  assert.equal(secondPaper.streakDays, 1);
});

test('recordDecoderResult credits XP and advances streak once per calendar day', () => {
  let state = buildDefaultWorkspaceState();
  state = recordDecoderResult(state, {
    topicId: '9701-14',
    subject: '9701',
    marksEarned: 3,
    marksAvailable: 4,
    todayKey: '2026-12-27',
    nowIso: '2026-12-27T10:00:00Z',
  });
  assert.equal(state.totalXp, 45);
  assert.equal(state.streakDays, 1);

  // Even without a detected topicId, a non-sample Decoder result still credits XP & streak
  state = recordDecoderResult(state, {
    topicId: '',
    subject: '9701',
    marksEarned: 2,
    marksAvailable: 3,
    todayKey: '2026-12-27',
    nowIso: '2026-12-27T10:05:00Z',
  });
  assert.equal(state.totalXp, 75);
  assert.equal(state.streakDays, 1);
});

test('recordCambrillionCompletion awards XP once per runId and updates streak only on Daily 7', () => {
  let state = buildDefaultWorkspaceState();

  // Practice Topic Pack run adds XP once per runId, updates best score, does not increment daily streak
  state = recordCambrillionCompletion(state, 420, 168, {
    isDaily: false,
    updateBestScore: true,
    runId: 'packs-1',
    todayKey: '2026-12-27',
  });
  assert.equal(state.totalXp, 168);
  assert.equal(state.cambrillionBestScore, 420);
  assert.equal(state.streakDays, 0);

  // Duplicate completion with same runId is ignored
  state = recordCambrillionCompletion(state, 420, 168, {
    isDaily: false,
    updateBestScore: true,
    runId: 'packs-1',
    todayKey: '2026-12-27',
  });
  assert.equal(state.totalXp, 168);

  // Daily 7 completion awards XP once and advances streak
  state = recordCambrillionCompletion(state, 510, 204, {
    isDaily: true,
    updateBestScore: true,
    runId: 'daily:2026-12-27',
    todayKey: '2026-12-27',
  });
  assert.equal(state.totalXp, 168 + 204);
  assert.equal(state.cambrillionBestScore, 510);
  assert.equal(state.streakDays, 1);

  // Practice Random Run awards XP once without touching best score or streak
  state = recordCambrillionCompletion(state, 650, 260, {
    isDaily: false,
    updateBestScore: false,
    runId: 'random-1',
    todayKey: '2026-12-27',
  });
  assert.equal(state.totalXp, 168 + 204 + 260);
  assert.equal(state.cambrillionBestScore, 510);
  assert.equal(state.streakDays, 1);
});
