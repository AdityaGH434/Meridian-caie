import test from 'node:test';
import assert from 'node:assert/strict';
import { CAMBRIDGE_COMMAND_WORDS } from './commandWords';
import { CAIE_SYLLABUS } from '../../lib/caie-syllabus';
import { VERIFIED_THRESHOLD_ROWS } from '../../lib/verified-thresholds';

test('CAMBRIDGE_COMMAND_WORDS contains all 24 official CAIE assessment terms', () => {
  assert.equal(CAMBRIDGE_COMMAND_WORDS.length, 24);
  const words = CAMBRIDGE_COMMAND_WORDS.map((c) => c.word);
  assert.ok(words.includes('Evaluate'));
  assert.ok(words.includes('Explain'));
  assert.ok(words.includes('Calculate'));
  assert.ok(words.includes('Analyse'));
  assert.ok(words.includes('Describe'));
  assert.ok(words.includes('Assess'));
  assert.ok(words.includes('Define'));
  assert.ok(words.includes('State'));
  assert.ok(words.includes('Suggest'));
});

test('Every command word has non-empty meaning, examiner advice, trap, and example', () => {
  for (const item of CAMBRIDGE_COMMAND_WORDS) {
    assert.ok(item.word.length > 0, 'Word must not be empty');
    assert.ok(item.meaning.length > 10, `${item.word} must have substantial meaning`);
    assert.ok(item.examinerAdvice.length > 10, `${item.word} must have examiner advice`);
    assert.ok(item.trapToAvoid.length > 10, `${item.word} must have a trap to avoid`);
    assert.ok(item.example.length > 10, `${item.word} must have an authentic example`);
    assert.ok(['AO1', 'AO2', 'AO3'].includes(item.aoTier), 'Must have valid AO tier');
  }
});

test('Deterministic syllabus topic and keyword metrics are accurate', () => {
  const allTopics = [
    ...CAIE_SYLLABUS['9701'],
    ...CAIE_SYLLABUS['9702'],
    ...CAIE_SYLLABUS['9708'],
    ...CAIE_SYLLABUS['9709'],
  ];
  assert.equal(allTopics.length, 106);
  assert.equal(CAIE_SYLLABUS['9701'].length, 37);
  assert.equal(CAIE_SYLLABUS['9702'].length, 25);
  assert.equal(CAIE_SYLLABUS['9708'].length, 11);
  assert.equal(CAIE_SYLLABUS['9709'].length, 33);

  const totalKeywords = allTopics.reduce(
    (sum, t) => sum + (t.requiredKeywords?.length || 0),
    0
  );
  assert.ok(totalKeywords >= 400, 'Must have at least 400 total verified keywords');
});

test('Deterministic verified threshold metrics calculate without NaN or zero division', () => {
  assert.ok(VERIFIED_THRESHOLD_ROWS.length > 1000);
  const matched9701 = VERIFIED_THRESHOLD_ROWS.filter((r) => r[0].startsWith('9701'));
  assert.ok(matched9701.length > 300);

  let totalMax = 0;
  let totalA = 0;
  for (const r of matched9701) {
    totalMax += r[1];
    totalA += r[2];
  }
  const pct = Math.round((totalA / totalMax) * 100);
  assert.ok(pct >= 50 && pct <= 85, `Expected reasonable average Grade A percentage: ${pct}`);
});
