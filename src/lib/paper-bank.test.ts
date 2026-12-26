import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FULL_PAPER_BANK,
  PAPER_BANK_BY_SUBJECT,
  buildResourceMirrorLinks,
  classifyDifficulty,
  filterPaperBank,
  getErTrapsForPaper,
} from './paper-bank.ts';

test('FULL_PAPER_BANK generates 1,540 authentic 2016-2026 papers (1,200+)', () => {
  assert.ok(FULL_PAPER_BANK.length >= 1200);
  assert.equal(FULL_PAPER_BANK.length, 1540);
  assert.equal(PAPER_BANK_BY_SUBJECT['9701'].length, 5 * 11 * 7);
  assert.equal(PAPER_BANK_BY_SUBJECT['9702'].length, 5 * 11 * 7);
  assert.equal(PAPER_BANK_BY_SUBJECT['9708'].length, 4 * 11 * 7);
  assert.equal(PAPER_BANK_BY_SUBJECT['9709'].length, 6 * 11 * 7);
});

test('Feb/March papers strictly use Variant 2 while May/June and Oct/Nov use 1, 2, 3', () => {
  const fm = FULL_PAPER_BANK.filter((p) => p.session === 'Feb/March');
  assert.ok(fm.length > 0);
  assert.ok(fm.every((p) => p.variant === 2 && p.sessionChar === 'm' && p.sessionCode === 'F/M'));

  const mjVariants = new Set(
    FULL_PAPER_BANK.filter((p) => p.session === 'May/June').map((p) => p.variant)
  );
  const onVariants = new Set(
    FULL_PAPER_BANK.filter((p) => p.session === 'Oct/Nov').map((p) => p.variant)
  );
  assert.deepEqual([...mjVariants].sort(), [1, 2, 3]);
  assert.deepEqual([...onVariants].sort(), [1, 2, 3]);
});

test('Official filenames, paper codes, and A-E descending cutoffs are valid', () => {
  const sample = FULL_PAPER_BANK.find((p) => p.id === '9701_s24_22');
  assert.ok(sample);
  assert.equal(sample.paperCode, '9701/22/M/J/24');
  assert.equal(sample.files.qp, '9701_s24_qp_22.pdf');
  assert.equal(sample.files.ms, '9701_s24_ms_22.pdf');
  assert.equal(sample.files.er, '9701_s24_er.pdf');
  assert.equal(sample.files.gt, '9701_s24_gt.pdf');
  assert.equal(sample.thresholdVerified, true);
  assert.equal(sample.thresholds.A, 34);
  assert.equal(sample.difficulty, 'brutal');

  for (const p of FULL_PAPER_BANK) {
    assert.ok(p.year >= 2016 && p.year <= 2026);
    assert.ok(p.thresholds.A > p.thresholds.B);
    assert.ok(p.thresholds.B > p.thresholds.C);
    assert.ok(p.thresholds.C > p.thresholds.D);
    assert.ok(p.thresholds.D >= p.thresholds.E);
    assert.ok(p.thresholds.E >= 1);
    assert.equal(p.difficulty, classifyDifficulty(p.thresholdAPct));
  }
});

test('filterPaperBank, resource links, and ER trap insights work accurately', () => {
  const brutalChem2024 = filterPaperBank(FULL_PAPER_BANK, {
    subject: '9701',
    component: '2',
    session: 'May/June',
    year: '2024',
    variant: '2',
    difficulty: 'brutal',
  });
  assert.equal(brutalChem2024.length, 1);
  assert.equal(brutalChem2024[0].paperCode, '9701/22/M/J/24');

  const links = buildResourceMirrorLinks(brutalChem2024[0], 'qp');
  assert.ok(links.length >= 3);
  assert.ok(links[0].label === 'Open Official PDF');
  assert.ok(links[0].url.includes('9701_s24_qp_22.pdf'));

  const insights = getErTrapsForPaper(brutalChem2024[0]);
  assert.ok(insights.traps.length > 0);
  assert.ok(insights.summary.includes('57%'));
});
