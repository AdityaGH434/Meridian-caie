import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FULL_PAPER_BANK,
  PAPER_BANK_BY_SUBJECT,
  filterPaperBank,
  getErTrapsForPaper,
  buildResourceMirrorLinks,
} from './paper-bank.ts';

test('FULL_PAPER_BANK generates authentic 2016-2026 papers up to May/June 2026', () => {
  assert.ok(FULL_PAPER_BANK.length >= 1000);
  assert.equal(PAPER_BANK_BY_SUBJECT['9701'].length, 370);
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

test('Official filenames, paper codes, and June 2026 verified thresholds are valid', () => {
  const sample = FULL_PAPER_BANK.find((p) => p.id === '9701_s24_22');
  assert.ok(sample);
  assert.equal(sample.paperCode, '9701/22/M/J/24');
  assert.equal(sample.files.qp, '9701_s24_qp_22.pdf');
  assert.equal(sample.files.ms, '9701_s24_ms_22.pdf');
  assert.equal(sample.files.er, '9701_s24_er.pdf');
  assert.equal(sample.files.gt, '9701_s24_gt.pdf');
  assert.equal(sample.hasVerifiedThreshold, false);

  const jn26 = FULL_PAPER_BANK.find((p) => p.id === '9701_s26_22');
  assert.ok(jn26);
  assert.equal(jn26.hasVerifiedThreshold, true);
  assert.equal(jn26.verifiedThresholdA, 37);

  for (const p of FULL_PAPER_BANK) {
    assert.ok(p.year >= 2016 && p.year <= 2026);
  }
});

test('filterPaperBank, resource links, and ER trap insights work accurately', () => {
  const chem2024 = filterPaperBank(
    FULL_PAPER_BANK,
    {
      subject: '9701',
      component: '2',
      session: 'May/June',
      year: '2024',
      variant: '2',
    },
    new Set()
  );
  assert.ok(chem2024.length >= 1);
  assert.equal(chem2024[0].paperCode, '9701/22/M/J/24');

  const links = buildResourceMirrorLinks(chem2024[0], 'qp');
  assert.ok(links.length >= 2);
  assert.ok(links[0].label === 'Open Direct PDF');
  assert.ok(links[0].url.includes('9701_s24_qp_22.pdf'));

  const insights = getErTrapsForPaper(chem2024[0]);
  assert.ok(insights.traps.length > 0);
  assert.ok(insights.summary.includes('sitting'));
});

test('filterPaperBank supports multi-select options across component, session, year, and variant', () => {
  const multiFiltered = filterPaperBank(
    FULL_PAPER_BANK,
    {
      subject: '9701',
      component: ['1', '2'], // Component (2)
      session: ['May/June', 'Oct/Nov'],
      year: ['2024', '2025'],
      variant: ['1', '2'], // Variant 1, 2
    },
    new Set()
  );

  assert.ok(multiFiltered.length > 0);
  for (const paper of multiFiltered) {
    assert.equal(paper.subject, '9701');
    assert.ok(paper.componentNumber === 1 || paper.componentNumber === 2);
    assert.ok(paper.session === 'May/June' || paper.session === 'Oct/Nov');
    assert.ok(paper.year === 2024 || paper.year === 2025);
    assert.ok(paper.variant === 1 || paper.variant === 2);
  }
});

