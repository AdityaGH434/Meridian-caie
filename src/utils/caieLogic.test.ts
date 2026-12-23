import test from 'node:test';
import assert from 'node:assert/strict';
import {
  auditKeywords,
  buildDiscordShareText,
  buildPriorityRevisionList,
  calculateBlitzScore,
  checkKeywordSniperAnswer,
  computeDifficultyTier,
  computeThresholdPct,
  evaluateThresholdGuess,
  filterBySubjectScope,
  filterPapers,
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
