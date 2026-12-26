import test from 'node:test';
import assert from 'node:assert/strict';
import { CAIE_DOMAIN_ADAPTER, CAMBRILLION_PROMPTS } from '../lib/cambrillion-data';
import {
  MAX_SCORE,
  ODYSSEY_WAYPOINTS,
  TOTAL_QUESTIONS,
  buildAiCacheKey,
  buildCambrillionShareCard,
  buildEndlessShareCard,
  buildPartyShareCard,
  getDailySeedNumber,
  getMissedCambrillionPull,
  getThreeLearningAnswers,
  getVoyageWaypoint,
  isAllowedCambrillionInput,
  mapRecallPctToScore,
  mapScoreToTier,
  matchCambrillionEntry,
  pickDailyCambrillionRun,
  pickNextUnseenPrompt,
  pickTopicPackRun,
} from './cambrillionLogic';

test('Every CAIE subject has at least 16 Cambrillion prompts (64+ total) with 25-40 verified entries', () => {
  assert.ok(CAIE_DOMAIN_ADAPTER.prompts.length >= 60);
  const ids = new Set<string>();
  for (const p of CAMBRILLION_PROMPTS) {
    assert.ok(!ids.has(p.id), `Duplicate prompt id: ${p.id}`);
    ids.add(p.id);
  }
  for (const subj of ['9701', '9702', '9708', '9709'] as const) {
    const prompts = CAMBRILLION_PROMPTS.filter((p) => p.subject === subj);
    assert.ok(prompts.length >= 16, `Expected >= 16 prompts for ${subj}, got ${prompts.length}`);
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

test('Odyssey Meridian Voyage waypoints map every threshold accurately', () => {
  assert.equal(ODYSSEY_WAYPOINTS.length, 6);
  assert.equal(getVoyageWaypoint(0).current.name, 'Home Port');
  assert.equal(getVoyageWaypoint(139).current.name, 'Home Port');
  assert.equal(getVoyageWaypoint(140).current.name, 'Strait of Fundamentals');
  assert.equal(getVoyageWaypoint(280).current.name, 'Mark-Scheme Reef');
  assert.equal(getVoyageWaypoint(480).current.name, 'Uncharted Waters');
  assert.equal(getVoyageWaypoint(590).current.name, "Examiner's Horizon");
  assert.equal(getVoyageWaypoint(700).current.name, 'The Prime Meridian');
  assert.equal(getVoyageWaypoint(700).isPrimeMeridian, true);
  assert.equal(getVoyageWaypoint(700).next, null);
  assert.equal(getVoyageWaypoint(-20).progressPct, 0);
  assert.equal(getVoyageWaypoint(999).progressPct, 100);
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
  assert.equal(card.waypoint.name, 'Home Port');
  assert.equal(mapScoreToTier(100).emoji, '💎');
  assert.ok(card.text.includes(`⛵ Waypoint: Home Port • 110/${MAX_SCORE} pts`));
  assert.ok(card.text.includes('#Cambrillion'));
  assert.ok(card.text.includes('Best Pull: 💎 100 pts — sodium nitroprusside'));

  const horizonCard = buildCambrillionShareCard({
    scopeLabel: '9701 Chem',
    dateLabel: '23 Dec',
    results: [
      { ...rB, score: 100 },
      { ...rB, score: 100 },
      { ...rB, score: 100 },
      { ...rB, score: 100 },
      { ...rB, score: 100 },
      { ...rB, score: 90 },
    ],
  });
  assert.ok(horizonCard.text.includes("⛵ Waypoint: Examiner's Horizon • 590/700 pts"));

  const partyCard = buildPartyShareCard({
    scopeLabel: '9701 Chem',
    standings: [
      { name: 'Ada', score: 10, results: [rA] },
      { name: 'Linus', score: 100, results: [rB] },
    ],
  });
  assert.ok(partyCard.includes('🥇 Linus: 100/700 💎'));
  assert.ok(partyCard.includes('⛵ Lead Waypoint: Home Port • 100/700 pts'));
  assert.ok(partyCard.includes('#Cambrillion'));
});

test('Daily seed number, unseen Endless picker, and Endless share card work accurately', () => {
  assert.equal(getDailySeedNumber('2026-12-26'), 45);
  assert.equal(getDailySeedNumber('2026-12-27'), 46);

  const chemPool = CAMBRILLION_PROMPTS.filter((p) => p.subject === '9701');
  const seenMost = chemPool.slice(0, chemPool.length - 1).map((p) => p.id);
  const lastUnseen = pickNextUnseenPrompt(chemPool, seenMost);
  assert.equal(lastUnseen?.id, chemPool[chemPool.length - 1].id);
  assert.equal(pickNextUnseenPrompt(chemPool, chemPool.map((p) => p.id)), null);

  const p = chemPool[0];
  const r = { questionIndex: 0, prompt: p, userAnswer: 'water', canonical: 'water', score: 90, valid: true, reason: 'matched_local' as const, note: '', missedPull: null, learningTrio: [] };
  const endlessCard = buildEndlessShareCard({ scopeLabel: '9701 Chem', results: [r] });
  assert.ok(endlessCard.includes('Cambrillion Endless (9701 Chem)'));
  assert.ok(endlessCard.includes('90 pts · 1 rounds (1 valid)'));
  assert.ok(endlessCard.includes('#Cambrillion'));
});
