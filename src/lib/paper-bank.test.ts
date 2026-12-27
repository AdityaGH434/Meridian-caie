import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FULL_PAPER_BANK,
  PAPER_BANK_BY_SUBJECT,
  classifyThresholdTier,
  filterPaperBank,
  sortPaperBank,
  getErTrapsForPaper,
  buildResourceMirrorLinks,
} from './paper-bank.ts';
import {
  VERIFIED_THRESHOLD_ROWS,
  VERIFIED_THRESHOLDS,
} from './verified-thresholds.ts';

test('FULL_PAPER_BANK generates authentic 2016-2026 papers up to May/June 2026 excluding cancelled May/June 2020', () => {
  assert.ok(FULL_PAPER_BANK.length >= 1000);
  // 2016-2026 for 9701:
  // 11 Feb/March (12,22,33,42,52 = 55) + 10 May/June excl. s20 (12 + 5 = 170) + 10 Oct/Nov excl. w26 (12 + 4 = 160) = 385
  assert.equal(PAPER_BANK_BY_SUBJECT['9701'].length, 385);

  const cancelledS20 = FULL_PAPER_BANK.filter(
    (p) => p.year === 2020 && p.session === 'May/June'
  );
  assert.equal(cancelledS20.length, 0);
});

test('Feb/March uses Variant 2 except 9701 Paper 33 Practical (Variant 3), while M/J and O/N match authentic variants', () => {
  const fm = FULL_PAPER_BANK.filter((p) => p.session === 'Feb/March');
  assert.ok(fm.length > 0);
  assert.ok(
    fm.every((p) =>
      p.subject === '9701' && p.componentNumber === 3
        ? p.variant === 3 && p.sessionChar === 'm' && p.sessionCode === 'F/M'
        : p.variant === 2 && p.sessionChar === 'm' && p.sessionCode === 'F/M'
    )
  );

  const chemMjP3 = new Set(
    PAPER_BANK_BY_SUBJECT['9701']
      .filter((p) => p.session === 'May/June' && p.componentNumber === 3)
      .map((p) => p.variant)
  );
  const chemOnP3 = new Set(
    PAPER_BANK_BY_SUBJECT['9701']
      .filter((p) => p.session === 'Oct/Nov' && p.componentNumber === 3)
      .map((p) => p.variant)
  );
  assert.deepEqual([...chemMjP3].sort(), [1, 2, 3, 4, 5]);
  assert.deepEqual([...chemOnP3].sort(), [1, 3, 4, 5]);
});

test('VERIFIED_THRESHOLDS covers all 31 sessions cleanly without duplicates or syllabus combinations', () => {
  assert.ok(VERIFIED_THRESHOLD_ROWS.length > 400);
  const seen = new Set<string>();
  const sessions = new Set<string>();

  for (const [key, max, a, b, c, d, e] of VERIFIED_THRESHOLD_ROWS) {
    assert.ok(!seen.has(key), `Duplicate key: ${key}`);
    seen.add(key);

    assert.match(key, /^9701_[msw]\d{2}_(?:1[1-4]|2[1-4]|3[1-8]|4[1-4]|5[1-4])$/);
    assert.ok(max > 0);
    assert.ok(a <= max && a >= b && b >= c && c >= d && d >= e && e >= 0);

    const sessCode = key.split('_')[1];
    assert.notEqual(sessCode, 's20');
    sessions.add(sessCode);
  }

  assert.equal(sessions.size, 31);
  assert.deepEqual(VERIFIED_THRESHOLDS['9701_m16_12'], { max: 40, a: 30, b: 27, c: 23, d: 19, e: 15 });
  assert.deepEqual(VERIFIED_THRESHOLDS['9701_s16_11'], { max: 40, a: 29, b: 26, c: 22, d: 18, e: 14 });
  assert.deepEqual(VERIFIED_THRESHOLDS['9701_s21_35'], { max: 40, a: 21, b: 17, c: 14, d: 11, e: 8 });
  assert.deepEqual(VERIFIED_THRESHOLDS['9701_w25_42'], { max: 100, a: 63, b: 53, c: 43, d: 32, e: 21 });
  assert.deepEqual(VERIFIED_THRESHOLDS['9701_s26_54'], { max: 30, a: 23, b: 21, c: 17, d: 14, e: 10 });
});

test('Official filenames, paper codes, and verified thresholds match PaperBankEntry records', () => {
  const sample = FULL_PAPER_BANK.find((p) => p.id === '9701_s24_22');
  assert.ok(sample);
  assert.equal(sample.paperCode, '9701/22/M/J/24');
  assert.equal(sample.files.qp, '9701_s24_qp_22.pdf');
  assert.equal(sample.files.ms, '9701_s24_ms_22.pdf');
  assert.equal(sample.files.er, '9701_s24_er.pdf');
  assert.equal(sample.files.gt, '9701_s24_gt.pdf');
  assert.equal(sample.hasVerifiedThreshold, true);
  assert.equal(sample.verifiedThresholdA, 38);
  assert.deepEqual(sample.verifiedThresholds, { max: 60, a: 38, b: 27, c: 22, d: 17, e: 11 });

  const jn26 = FULL_PAPER_BANK.find((p) => p.id === '9701_s26_22');
  assert.ok(jn26);
  assert.equal(jn26.hasVerifiedThreshold, true);
  assert.equal(jn26.verifiedThresholdA, 37);

  // 9701 Paper 3 Practical uses 33 in Feb/March and excludes non-existent 32 in Feb/March & Oct/Nov
  const fm33 = FULL_PAPER_BANK.find((p) => p.id === '9701_m25_33');
  assert.ok(fm33);
  assert.equal(fm33.variant, 3);
  assert.equal(fm33.hasVerifiedThreshold, true);
  assert.equal(fm33.verifiedThresholdA, 25);

  const on34 = FULL_PAPER_BANK.find((p) => p.id === '9701_w25_34');
  assert.ok(on34);
  assert.equal(on34.variant, 4);
  assert.equal(on34.hasVerifiedThreshold, true);

  assert.equal(FULL_PAPER_BANK.find((p) => p.id === '9701_m25_32'), undefined);
  assert.equal(FULL_PAPER_BANK.find((p) => p.id === '9701_w25_32'), undefined);

  // Other syllabuses without attached verified GT data stay unverified
  const phys = FULL_PAPER_BANK.find((p) => p.id === '9702_s24_22');
  assert.ok(phys);
  assert.equal(phys.hasVerifiedThreshold, false);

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

  const chemInsights = getErTrapsForPaper(chem2024[0]);
  assert.ok(chemInsights.traps.length > 0);
  assert.ok(chemInsights.summary.includes('May/June 2024'));

  const phys2024 = FULL_PAPER_BANK.find((p) => p.id === '9702_s24_22')!;
  const physInsights = getErTrapsForPaper(phys2024);
  assert.ok(physInsights.summary.includes('sitting'));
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

test('Relative component threshold tier strictly classifies verified papers and leaves unverified papers null', () => {
  assert.equal(classifyThresholdTier(-4.0), 'lower');
  assert.equal(classifyThresholdTier(-10.5), 'lower');
  assert.equal(classifyThresholdTier(-3.9), 'standard');
  assert.equal(classifyThresholdTier(0), 'standard');
  assert.equal(classifyThresholdTier(3.9), 'standard');
  assert.equal(classifyThresholdTier(4.0), 'higher');
  assert.equal(classifyThresholdTier(12.2), 'higher');

  // 9701_w20_21: 31/60 = 51.7% (way below P2 average ~65% -> lower / tougher paper)
  const toughP2 = FULL_PAPER_BANK.find((p) => p.id === '9701_w20_21')!;
  assert.equal(toughP2.thresholdTier, 'lower');
  assert.ok(toughP2.thresholdDeltaPct != null && toughP2.thresholdDeltaPct <= -4);

  // 9701_s18_22: 48/60 = 80.0% (way above P2 average -> higher cutoff)
  const highP2 = FULL_PAPER_BANK.find((p) => p.id === '9701_s18_22')!;
  assert.equal(highP2.thresholdTier, 'higher');
  assert.ok(highP2.thresholdDeltaPct != null && highP2.thresholdDeltaPct >= 4);

  // 9701_s24_22: 38/60 = 63.3% (within ±4% of P2 average -> standard)
  const stdP2 = FULL_PAPER_BANK.find((p) => p.id === '9701_s24_22')!;
  assert.equal(stdP2.thresholdTier, 'standard');
  assert.ok(
    stdP2.thresholdDeltaPct != null &&
      stdP2.thresholdDeltaPct > -4 &&
      stdP2.thresholdDeltaPct < 4
  );

  // All 385 9701 entries match VERIFIED_THRESHOLDS; non-9701 entries stay unverified
  assert.equal(PAPER_BANK_BY_SUBJECT['9701'].every((p) => p.hasVerifiedThreshold), true);
  const unverifiedSample = PAPER_BANK_BY_SUBJECT['9702'].find((p) => p.id === '9702_s24_22')!;
  assert.equal(unverifiedSample.hasVerifiedThreshold, false);
  assert.equal(unverifiedSample.thresholdTier, null);
  assert.equal(unverifiedSample.thresholdDeltaPct, null);
  assert.equal(unverifiedSample.thresholdAPctExact, null);
});

test('filterPaperBank gtTier and sortPaperBank keep unverified papers at bottom and never mislabel them', () => {
  const lowerOnly = filterPaperBank(
    FULL_PAPER_BANK,
    {
      subject: '9701',
      component: '2',
      session: 'ALL',
      year: 'ALL',
      variant: 'ALL',
      gtTier: 'lower',
    },
    new Set()
  );
  assert.ok(lowerOnly.length > 0);
  assert.ok(lowerOnly.every((p) => p.hasVerifiedThreshold && p.thresholdTier === 'lower'));

  const higherOnly = filterPaperBank(
    FULL_PAPER_BANK,
    {
      subject: '9701',
      component: '2',
      session: 'ALL',
      year: 'ALL',
      variant: 'ALL',
      gtTier: 'higher',
    },
    new Set()
  );
  assert.ok(higherOnly.length > 0);
  assert.ok(higherOnly.every((p) => p.hasVerifiedThreshold && p.thresholdTier === 'higher'));

  // Mix of verified 9701 P3 entries and unverified 9702 P3 entries
  const mixedP3 = FULL_PAPER_BANK.filter(
    (p) => (p.subject === '9701' || p.subject === '9702') && p.componentNumber === 3 && p.year >= 2024
  );

  const lowestSorted = sortPaperBank(mixedP3, 'lowest_gt');
  const firstUnverifiedLowest = lowestSorted.findIndex((p) => !p.hasVerifiedThreshold);
  assert.ok(firstUnverifiedLowest > 0);
  for (let i = 0; i < firstUnverifiedLowest; i += 1) {
    assert.equal(lowestSorted[i].hasVerifiedThreshold, true);
    if (i > 0) {
      assert.ok(lowestSorted[i - 1].thresholdAPctExact! <= lowestSorted[i].thresholdAPctExact!);
    }
  }
  for (let i = firstUnverifiedLowest; i < lowestSorted.length; i += 1) {
    assert.equal(lowestSorted[i].hasVerifiedThreshold, false);
  }

  const highestSorted = sortPaperBank(mixedP3, 'highest_gt');
  const firstUnverifiedHighest = highestSorted.findIndex((p) => !p.hasVerifiedThreshold);
  assert.ok(firstUnverifiedHighest > 0);
  for (let i = 0; i < firstUnverifiedHighest; i += 1) {
    assert.equal(highestSorted[i].hasVerifiedThreshold, true);
    if (i > 0) {
      assert.ok(highestSorted[i - 1].thresholdAPctExact! >= highestSorted[i].thresholdAPctExact!);
    }
  }
  for (let i = firstUnverifiedHighest; i < highestSorted.length; i += 1) {
    assert.equal(highestSorted[i].hasVerifiedThreshold, false);
  }
});
