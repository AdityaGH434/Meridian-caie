import test from 'node:test';
import assert from 'node:assert/strict';
import { CAIE_DOMAIN_ADAPTER, CAMBRILLION_PROMPTS } from '../lib/cambrillion-data';
import {
  MAX_SCORE,
  TOTAL_QUESTIONS,
  buildAiCacheKey,
  buildCambrillionShareCard,
  buildPartyShareCard,
  getMissedCambrillionPull,
  getThreeLearningAnswers,
  isAllowedCambrillionInput,
  mapRecallPctToScore,
  mapScoreToTier,
  matchCambrillionEntry,
  pickDailyCambrillionRun,
  pickTopicPackRun,
} from './cambrillionLogic';

test('Every CAIE subject has at least 10 Cambrillion prompts with 25-40 verified entries', () => {
  assert.ok(CAIE_DOMAIN_ADAPTER.prompts.length >= 40);
  for (const subj of ['9701', '9702', '9708', '9709'] as const) {
    const prompts = CAMBRILLION_PROMPTS.filter((p) => p.subject === subj);
    assert.ok(prompts.length >= 10, `Expected >= 10 prompts for ${subj}, got ${prompts.length}`);
    for (const p of prompts) {
      assert.ok(p.entries.length >= 25, `${p.id} has only ${p.entries.length} entries (expected >= 25)`);
      assert.ok(p.entries.length <= 40, `${p.id} has ${p.entries.length} entries (expected <= 40)`);
      assert.ok(p.entries.some((e) => e.score <= 20), `${p.id} missing common 10-20 pt answer`);
      assert.ok(p.entries.some((e) => e.score === 100), `${p.id} missing 100 pt Cambrillion pull`);
    }
  }
});

test('isAllowedCambrillionInput rejects empty/single-char junk while allowing valid chemical symbols', () => {
  assert.equal(isAllowedCambrillionInput('   ').ok, false);
  assert.equal(isAllowedCambrillionInput('!').ok, false);
  assert.equal(isAllowedCambrillionInput('z').ok, false);
  assert.equal(isAllowedCambrillionInput('a').ok, false);
  assert.equal(isAllowedCambrillionInput('W').ok, true);
  assert.equal(isAllowedCambrillionInput('K').ok, true);
  assert.equal(isAllowedCambrillionInput('Fe').ok, true);
});

test('matchCambrillionEntry and mapRecallPctToScore enforce strict 10-100 rarity calibration', () => {
  const chem1 = CAMBRILLION_PROMPTS.find((p) => p.id === 'chem-1')!;
  assert.equal(matchCambrillionEntry(chem1, 'ammonia')?.score, 10);
  assert.equal(matchCambrillionEntry(chem1, 'cis-platin')?.score, 90);
  assert.equal(matchCambrillionEntry(chem1, 'sodium nitroprusside')?.score, 100);
  assert.equal(matchCambrillionEntry(chem1, 'pepperoni pizza'), null);

  assert.equal(mapRecallPctToScore(0.8), 100);
  assert.equal(mapRecallPctToScore(3.5), 90);
  assert.equal(mapRecallPctToScore(14), 70);
  assert.equal(mapRecallPctToScore(45), 40);
  assert.equal(mapRecallPctToScore(85), 10);
});

test('pickDailyCambrillionRun and pickTopicPackRun return 7 distinct prompts', () => {
  const r1 = pickDailyCambrillionRun(CAMBRILLION_PROMPTS, '9701', false, '2026-12-23', 0);
  const r2 = pickDailyCambrillionRun(CAMBRILLION_PROMPTS, '9701', false, '2026-12-23', 0);
  const rReplay = pickDailyCambrillionRun(CAMBRILLION_PROMPTS, '9701', false, '2026-12-23', 1);
  assert.equal(r1.length, TOTAL_QUESTIONS);
  assert.equal(new Set(r1.map((p) => p.id)).size, TOTAL_QUESTIONS);
  assert.deepEqual(r1.map((p) => p.id), r2.map((p) => p.id));
  assert.notDeepEqual(r1.map((p) => p.id), rReplay.map((p) => p.id));

  const chemPacks = CAIE_DOMAIN_ADAPTER.getTopicPacks('9701', false);
  assert.ok(chemPacks.length >= 2);
  const packRun = pickTopicPackRun(CAIE_DOMAIN_ADAPTER.prompts, chemPacks[0].promptIds, 0);
  assert.equal(packRun.length, TOTAL_QUESTIONS);

  const mixed = pickDailyCambrillionRun(CAMBRILLION_PROMPTS, '9701', true, '2026-12-23', 0);
  assert.equal(mixed.length, TOTAL_QUESTIONS);
  assert.ok(new Set(mixed.map((p) => p.subject)).size >= 2);
});

test('AI cache key, learning trio, share cards, and party podium format correctly', () => {
  assert.equal(buildAiCacheKey('9701', 'chem-1', '  Oxalate  '), '9701:chem-1:oxalate');

  const p = CAMBRILLION_PROMPTS.find((x) => x.id === 'chem-1')!;
  const trio = getThreeLearningAnswers(p);
  assert.equal(trio.length, 3);
  assert.ok(trio[0].score <= 20);
  assert.equal(trio[2].score, 100);

  const missed = getMissedCambrillionPull(p, 'ammonia');
  assert.equal(missed?.score, 100);

  const rA = { questionIndex: 0, prompt: p, userAnswer: 'water', canonical: 'water', score: 10, valid: true, reason: 'matched_local' as const, note: '', missedPull: missed, learningTrio: trio };
  const rB = { questionIndex: 1, prompt: p, userAnswer: 'nitroprusside', canonical: 'sodium nitroprusside', score: 100, valid: true, reason: 'matched_local' as const, note: '', missedPull: null, learningTrio: trio };

  const card = buildCambrillionShareCard({
    scopeLabel: '9701 Chem',
    dateLabel: '23 Dec',
    results: [rA, rB],
  });
  assert.equal(card.totalScore, 110);
  assert.equal(mapScoreToTier(100).emoji, '💎');
  assert.ok(card.text.includes(`110 / ${MAX_SCORE}`));
  assert.ok(card.text.includes('Depth: 110m'));
  assert.ok(card.text.includes('#Cambrillion'));
  assert.ok(card.text.includes('Best Pull: 💎 100 pts — sodium nitroprusside'));

  const partyCard = buildPartyShareCard({
    scopeLabel: '9701 Chem',
    standings: [
      { name: 'Ada', score: 10, results: [rA] },
      { name: 'Linus', score: 100, results: [rB] },
    ],
  });
  assert.ok(partyCard.includes('🥇 Linus: 100/700 💎'));
  assert.ok(partyCard.includes('#Cambrillion'));
});
