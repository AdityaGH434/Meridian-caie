import test from 'node:test';
import assert from 'node:assert/strict';
import { KRILLION_ANSWERS, KRILLION_PROMPTS } from '../data/krillion';
import {
  buildKrillionShareText,
  classifyRarityTier,
  computeKrillionTotal,
  formatRarityPct,
  getUltraRareSuggestions,
  matchLocalKrillionAnswer,
  pickDailyKrillionPrompts,
} from './krillionLogic';

test('Every CAIE subject has at least 40 weighted valid Krillion answers', () => {
  for (const code of ['9701', '9702', '9708', '9709'] as const) {
    assert.ok(
      KRILLION_ANSWERS[code].length >= 40,
      `Expected >=40 entries for ${code}, got ${KRILLION_ANSWERS[code].length}`
    );
  }
});

test('matchLocalKrillionAnswer matches exact formulas, aliases, and rejects off-syllabus input', () => {
  const chemHit = matchLocalKrillionAnswer('kmno4', KRILLION_ANSWERS['9701']);
  assert.equal(chemHit?.canonical, 'KMnO4');
  assert.equal(chemHit?.rarityPct, 42.0);

  const ultraChem = matchLocalKrillionAnswer('[Cu(NH3)4(H2O)2]2+', KRILLION_ANSWERS['9701']);
  assert.equal(ultraChem?.canonical, '[Cu(NH3)4(H2O)2]2+');
  assert.ok((ultraChem?.rarityPct ?? 100) < 1);

  const mathsHit = matchLocalKrillionAnswer('sec^2x = 1 + tan^2x', KRILLION_ANSWERS['9709']);
  assert.equal(mathsHit?.canonical, 'sec²x = 1 + tan²x');
  assert.equal(mathsHit?.rarityPct, 19.0);

  const physHit = matchLocalKrillionAnswer('charm antiquark', KRILLION_ANSWERS['9702']);
  assert.equal(physHit?.rarityPct, 0.8);

  const econHit = matchLocalKrillionAnswer('hysteresis', KRILLION_ANSWERS['9708']);
  assert.equal(econHit?.rarityPct, 0.9);

  // Off-syllabus / wrong subject rejected cleanly
  assert.equal(matchLocalKrillionAnswer('pepperoni pizza', KRILLION_ANSWERS['9701']), null);
  assert.equal(matchLocalKrillionAnswer('Newton', KRILLION_ANSWERS['9701']), null);
  assert.equal(matchLocalKrillionAnswer('not a newton', KRILLION_ANSWERS['9702']), null);
});

test('classifyRarityTier maps rarity percentages and rejections accurately', () => {
  assert.equal(classifyRarityTier(0.4, true).tier, 'krillion');
  assert.equal(classifyRarityTier(0.4, true).badge, '💎');
  assert.equal(classifyRarityTier(3.5, true).tier, 'ultra');
  assert.equal(classifyRarityTier(12.0, true).tier, 'rare');
  assert.equal(classifyRarityTier(12.0, true).badge, '🟩');
  assert.equal(classifyRarityTier(19.0, true).tier, 'common');
  assert.equal(classifyRarityTier(19.0, true).badge, '🟨');
  assert.equal(classifyRarityTier(45.0, true).tier, 'textbook');
  assert.equal(classifyRarityTier(100, false).tier, 'rejected');
  assert.equal(classifyRarityTier(100, false).badge, '🟥');
});

test('pickDailyKrillionPrompts picks 3 subject rounds or 3 deterministic mixed rounds', () => {
  const chemRounds = pickDailyKrillionPrompts(KRILLION_PROMPTS, '9701', false, '2026-12-23');
  assert.equal(chemRounds.length, 3);
  assert.ok(chemRounds.every((r) => r.subject === '9701'));

  const mixA = pickDailyKrillionPrompts(KRILLION_PROMPTS, '9701', true, '2026-12-23');
  const mixB = pickDailyKrillionPrompts(KRILLION_PROMPTS, '9701', true, '2026-12-23');
  assert.equal(mixA.length, 3);
  assert.deepEqual(mixA.map((r) => r.id), mixB.map((r) => r.id));
  assert.equal(new Set(mixA.map((r) => r.subject)).size, 3);
});

test('getUltraRareSuggestions returns lowest rarity items and share card formats cleanly', () => {
  const suggestions = getUltraRareSuggestions(KRILLION_ANSWERS['9701'], ['complex', 'test', 'reagent'], 3);
  assert.equal(suggestions.length, 3);
  assert.ok(suggestions[0].rarityPct <= suggestions[1].rarityPct);
  assert.ok(suggestions[1].rarityPct <= suggestions[2].rarityPct);

  const rounds = [
    {
      roundNumber: 1,
      promptId: 'kr-9702-1',
      promptTitle: 'Units',
      subject: '9702' as const,
      rawInput: 'Sievert',
      matchedCanonical: 'Sievert',
      valid: true,
      rarityPct: 0.8,
      tier: 'krillion' as const,
      tierLabel: '1 IN A KRILLION!',
      badge: '🟩',
      note: 'Derived unit',
      source: 'local' as const,
      suggestions: [],
    },
    {
      roundNumber: 2,
      promptId: 'kr-9708-1',
      promptTitle: 'Failures',
      subject: '9708' as const,
      rawInput: 'asymmetric information',
      matchedCanonical: 'Asymmetric information',
      valid: true,
      rarityPct: 14,
      tier: 'rare' as const,
      tierLabel: 'RARE PICK',
      badge: '🟨',
      note: 'Info failure',
      source: 'local' as const,
      suggestions: [],
    },
    {
      roundNumber: 3,
      promptId: 'kr-9701-1',
      promptTitle: 'Complexes',
      subject: '9701' as const,
      rawInput: '[Ni(dmg)2]',
      matchedCanonical: '[Ni(dmg)2]',
      valid: true,
      rarityPct: 0.3,
      tier: 'krillion' as const,
      tierLabel: '1 IN A KRILLION!',
      badge: '💎',
      note: 'Ni2+ test',
      source: 'local' as const,
      suggestions: [],
    },
  ];
  const total = computeKrillionTotal(rounds);
  assert.equal(total, 15.1);
  assert.equal(formatRarityPct(14), '14%');
  assert.equal(formatRarityPct(0.3), '0.3%');
  const share = buildKrillionShareText({
    scopeLabel: 'All Subjects',
    dateLabel: '23 Dec',
    rounds,
    totalScore: total,
  });
  assert.ok(share.includes('Cambrillion — Daily CAIE Rarity Challenge'));
  assert.ok(share.includes('🟩 0.8% | 🟨 14% | 💎 0.3% — Total: 15.1%'));
  assert.ok(share.includes('Lower % wins'));
  assert.ok(share.includes('#Cambrillion'));
});
