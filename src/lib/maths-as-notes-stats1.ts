import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International AS Level Mathematics (9709) 2026–2027 Syllabus (Version 5)
 * Paper 5: Probability & Statistics 1 (Topics 5.1–5.5)
 * Strictly AS Level Stats 1 only — zero Stats 2 or Mechanics content.
 */
export const MATHS_9709_AS_NOTES_STATS1: Record<string, SyllabusSubtopicNote[]> = {
  '9709-5.1': [
    {
      code: '5.1a',
      title: 'Statistical diagrams, histograms & cumulative frequency',
      intuition:
        'Raw lists of numbers hide patterns until you turn them into a picture that respects scale. In a histogram, bar area — not height — shows how many values sit in a group, so wide classes have to be drawn shorter to stay honest.',
      summary:
        'Select plots by whether data is raw vs grouped: stem-and-leaf keeps every raw value, box plots compare spread and skew, and histograms use area to represent frequency.',
      table: {
        caption: 'Choosing & reading AS Paper 5 statistical representations',
        headers: ['Diagram', 'Best used for', 'Examiner rule'],
        rows: [
          ['Stem-and-leaf (or back-to-back)', 'Small raw datasets; comparing two distributions directly.', 'Leaves sorted ascending; ALWAYS include a key (e.g. 2 | 5 = 25).'],
          ['Box-and-whisker', 'Comparing median, IQR, range, and skewness side by side.', 'Plot all 5 values: Min, Q_1, Median (Q_2), Q_3, Max on one shared scale.'],
          ['Histogram', 'Continuous grouped data (especially unequal class widths).', 'y-axis is Frequency Density; close discrete gaps by ±0.5 first.'],
          ['Cumulative frequency curve', 'Large grouped datasets; estimating quartiles & percentiles.', 'Plot upper class boundaries against cumulative frequency; join smoothly.'],
        ],
      },
      equations: [
        {
          label: 'Frequency density · Must Memorize',
          expr: 'Frequency Density = Frequency / Class Width',
          note: 'Why: Bar area (Width × Height) must equal frequency so wider classes do not look disproportionately tall.',
          example: '10–14 (width 5, freq 12): FD = 12 / 5 = 2.4; 15–24 (width 10, freq 30): FD = 30 / 10 = 3.0.',
        },
        {
          label: 'Interquartile range · Must Memorize',
          expr: 'IQR = Q_3 − Q_1',
          note: 'Why: Spans the middle 50% of values, ignoring extreme outliers that distort the full range.',
          example: 'If Q₁ = 24 and Q₃ = 42, then IQR = 42 − 24 = 18.',
        },
      ],
      points: [
        'Worked Example (Histogram class boundaries): Classes are recorded as 10–14, 15–24 with frequencies 12 and 30. Find frequency densities.\nStep 1: Close gaps using ±0.5 real boundaries → 9.5 ≤ x < 14.5 (width 5) and 14.5 ≤ x < 24.5 (width 10).\nStep 2: FD_1 = 12 / 5 = 2.4;  FD_2 = 30 / 10 = 3.0.\nFinal Answer: Plot bar heights 2.4 and 3.0 over [9.5, 14.5] and [14.5, 24.5].',
        'Examiner Trap: From a cumulative frequency graph of n values, read Q_1 at n / 4, Median at n / 2, and Q_3 at 3n / 4 (do NOT use (n + 1)/2 on continuous grouped cf curves!).',
      ],
      diagramIds: ['maths-stats-plots'],
    },
    {
      code: '5.1b',
      title: 'Mean, standard deviation, coded totals & combined sets',
      intuition:
        'The mean locates the balance point of a dataset, while standard deviation measures a typical distance away from that centre. Subtracting the same constant from every value slides the whole cloud sideways without stretching or squeezing it, so spread stays identical.',
      summary:
        'Standard deviation measures root-mean-square spread from the mean. Subtracting a constant a shifts the mean by a while leaving variance and standard deviation unchanged.',
      equations: [
        {
          label: 'Ungrouped mean & standard deviation · Given in MF19',
          expr: 'x̄ = Σx / n  and  sd = √(Σ(x − x̄)^2 / n) = √(Σx^2 / n − x̄²)',
          note: 'Why: Variance equals the mean of squares minus the square of the mean.',
          example: 'Data 2, 4, 6 (n = 3): x̄ = 12 / 3 = 4; Σx² = 56 ⇒ sd = √(56 / 3 − 16) = √(8 / 3) ≈ 1.63.',
        },
        {
          label: 'Grouped mean & standard deviation · Given in MF19',
          expr: 'x̄ = Σxf / Σf  and  sd = √(Σx^2 f / Σf − x̄²)',
          note: 'Why: Uses each class midpoint x weighted by class frequency f.',
          example: 'Midpoints 10 (f = 2) and 20 (f = 3): Σf = 5, x̄ = 80 / 5 = 16; Σx²f = 1400 ⇒ sd = √(280 − 256) = √24 ≈ 4.90.',
        },
        {
          label: 'Coded data (shift by constant a) · Must Memorize',
          expr: 'x̄ = a + Σ(x − a) / n  and  sd(x) = √(Σ(x − a)^2 / n − (Σ(x − a) / n)^2)',
          note: 'Why: Shifting every data point by −a leaves distances between points identical, so sd is unchanged.',
          example: 'n = 20, a = 50, Σ(x − 50) = 60, Σ(x − 50)² = 980: x̄ = 50 + 3 = 53; sd = √(49 − 9) = √40 ≈ 6.32.',
        },
      ],
      points: [
        'Worked Example (Coded data & combining two groups): For n = 20 values, Σ(x − 50) = 60 and Σ(x − 50)^2 = 980. Find mean and standard deviation.\nStep 1: Mean of (x − 50) = 60 / 20 = 3 ⇒ x̄ = 50 + 3 = 53.\nStep 2: Variance = 980 / 20 − 3^2 = 49 − 9 = 40 ⇒ sd = √40.\nFinal Answer: Mean = 53, Standard deviation = 6.32 (3 s.f.).',
        'Combining two datasets A and B: ALWAYS pool raw sums first — Σx_{all} = Σx_A + Σx_B and Σ(x^2)_{all} = Σ(x^2)_A + Σ(x^2)_B — then divide by (n_A + n_B). Never average two standard deviations directly!',
        'Examiner Trap: Remember variance is sd^2 (in MF19 the printed formula gives standard deviation with the square root over the whole fraction).',
      ],
    },
  ],

  '9709-5.2': [
    {
      code: '5.2',
      title: 'Permutations, repetitions, restrictions & selections',
      intuition:
        'Counting huge lists of outcomes starts with one question: does the order of the line matter? When swapping two chosen items counts as a different result use permutations; when only the chosen team matters, divide out the duplicate reshuffles to get combinations.',
      summary:
        'Use permutations when arrangement order matters (lines, rows, digits) and combinations C(n, r) when choosing unordered groups. Handle restrictions constructively using blocks or the gaps method.',
      definitions: [
        {
          term: 'Permutation vs Combination',
          text: 'A permutation counts ordered arrangements in positions (e.g. a queue or code); a combination counts unordered selections of items where arrangement inside the group does not matter.',
          keywords: ['ordered arrangements', 'unordered selections'],
        },
      ],
      equations: [
        {
          label: 'Permutations & combinations · Given in MF19 / Must Memorize',
          expr: 'nPr = n! / (n − r)!  and  C(n, r) = n! / (r!(n − r)!)',
          note: 'Why: Selecting r ordered slots gives nPr; dividing by r! removes the internal ordering to give C(n, r).',
          example: 'From 6 items, choosing 3: 6P3 = 6! / 3! = 120 ordered lines; C(6, 3) = 120 / 3! = 20 unordered groups.',
        },
        {
          label: 'Line arrangements with repeats · Must Memorize',
          expr: 'Arrangements = n! / (p! q! ...)',
          note: 'Why: Dividing by p! and q! cancels indistinguishable swaps among identical repeated letters/objects.',
          example: 'NEEDLESS (8 letters: 3 E’s, 2 S’s): 8! / (3! × 2!) = 40320 / 12 = 3360.',
        },
      ],
      points: [
        'Worked Example (Repeats + restrictions): Find how many ways the letters of NEEDLESS can be arranged if the 3 E’s are NOT all next to each other.\nStep 1: Total distinct arrangements (8 letters: 3 E, 2 S) = 8! / (3! 2!) = 3360.\nStep 2: Treat EEE as 1 fused block with N, D, L, S, S (6 items, 2 S’s) → 6! / 2! = 360.\nStep 3: Subtract → 3360 − 360 = 3000.\nFinal Answer: 3000 arrangements. (Note: if NO TWO E’s may be adjacent, you MUST use the Gaps Method below!).',
        'Worked Example (Gaps Method — no two restricted items adjacent): In how many ways can 5 boys and 3 girls stand in a line if no two girls are next to each other?\nStep 1: Arrange the 5 boys first → 5! = 120 ways, creating 6 gaps (_ B _ B _ B _ B _ B _).\nStep 2: Place the 3 girls into 3 distinct gaps in order → 6P3 = 6 × 5 × 4 = 120 (or C(6, 3) × 3!).\nFinal Answer: 120 × 120 = 14400.',
        'Examiner Trap: Subtracting "all together" from total ONLY excludes all 3 items together — it still leaves pairs adjacent! Whenever "no two may sit together" appears for 3+ items, use the Gaps Method (no circular permutations are tested in 9709).',
      ],
      diagramIds: ['maths-perm-gaps'],
    },
  ],

  '9709-5.3': [
    {
      code: '5.3',
      title: 'Mutually exclusive, independent & conditional probability',
      intuition:
        'Conditional probability simply shrinks the universe down to the outcomes where you already know event B happened. Independence is a separate idea: it asks whether learning B changes the chance of A at all, which you always prove with numbers rather than intuition alone.',
      summary:
        'Test independence strictly by comparing P(A ∩ B) with P(A)P(B), and restrict the sample space to B when calculating conditional probability P(A | B).',
      definitions: [
        {
          term: 'Mutually exclusive vs Independent events',
          text: 'Mutually exclusive events cannot occur together (P(A ∩ B) = 0); independent events satisfy P(A ∩ B) = P(A) × P(B), meaning knowledge of B leaves P(A) unchanged.',
          keywords: ['cannot occur together', 'P(A ∩ B) = 0', 'P(A) × P(B)'],
        },
      ],
      equations: [
        {
          label: 'Conditional probability · Must Memorize',
          expr: 'P(A | B) = P(A ∩ B) / P(B)',
          note: 'Why: Given B has occurred, B becomes the new 100% denominator and only A ∩ B succeeds.',
          example: 'From 4 red, 6 blue without replacement: P(R₁ ∩ R₂) = 12/90, P(R₂) = 36/90 ⇒ P(R₁ | R₂) = 12 / 36 = ⅓.',
        },
        {
          label: 'Independence vs mutual exclusivity tests · Must Memorize',
          expr: 'Independent: P(A ∩ B) = P(A) P(B)  |  Mutually exclusive: P(A ∩ B) = 0',
          note: 'Why: Two positive-probability events CANNOT be both mutually exclusive and independent since 0 ≠ P(A)P(B).',
          example: 'Fair die — A = even (3/6), B = > 4 (2/6): P(A ∩ B) = P({6}) = 1/6 = (3/6)(2/6) ⇒ independent.',
        },
      ],
      points: [
        'Worked Example (Tree diagram & reverse conditional): Bag contains 4 red and 6 blue balls; two are drawn without replacement. Given the 2nd ball is red, find the probability the 1st was red.\nStep 1: P(R_1 ∩ R_2) = (4 / 10) × (3 / 9) = 12 / 90.\nStep 2: P(R_2) = P(R_1 ∩ R_2) + P(B_1 ∩ R_2) = (4 / 10)(3 / 9) + (6 / 10)(4 / 9) = 36 / 90 = 2 / 5.\nStep 3: P(R_1 | R_2) = (12 / 90) / (36 / 90) = 12 / 36.\nFinal Answer: 1 / 3.',
        'Examiner Trap: Never claim independence verbally alone — compute BOTH P(A ∩ B) and P(A) × P(B) numerically and state whether they are equal!',
      ],
      diagramIds: ['maths-prob-tree-venn'],
    },
  ],

  '9709-5.4': [
    {
      code: '5.4a',
      title: 'Discrete probability tables, E(X) & Var(X)',
      intuition:
        'A probability distribution table is just a long-run forecast of what happens if you repeat a chance experiment forever. Expectation E(X) is the average score you would settle toward, and variance Var(X) tracks how wildly individual outcomes bounce around that average.',
      summary:
        'A valid discrete random variable table assigns non-negative probabilities summing to 1. Expectation acts as the balance point and variance measures expected squared deviation.',
      equations: [
        {
          label: 'Normalisation condition · Must Memorize',
          expr: 'Σp_i = 1  (with 0 ≤ p_i ≤ 1)',
          note: 'Why: Exhaustive outcomes of a sample space must hold 100% total probability.',
          example: 'If P(X = 0) = k, P(X = 1) = 2k, P(X = 2) = 0.4: k + 2k + 0.4 = 1 ⇒ 3k = 0.6 ⇒ k = 0.2.',
        },
        {
          label: 'Expectation & variance · Given in MF19',
          expr: 'E(X) = Σx p  and  Var(X) = Σx^2 p − [E(X)]^2',
          note: 'Why: Subtracting [E(X)]^2 removes the squared mean offset so Var(X) measures pure spread around E(X).',
          example: 'X = 0 (0.2), 1 (0.4), 2 (0.4): E(X) = 1.2; Σx²p = 0 + 0.4 + 1.6 = 2.0 ⇒ Var(X) = 2.0 − 1.2² = 0.56.',
        },
      ],
      points: [
        'Worked Example: Two fair dice are thrown and X is the larger score (or common score if equal). Find E(X) and Var(X).\nStep 1: List counts out of 36: P(X = 1) = 1/36, P(2) = 3/36, P(3) = 5/36, P(4) = 7/36, P(5) = 9/36, P(6) = 11/36 (sum = 36/36 = 1).\nStep 2: E(X) = (1×1 + 2×3 + 3×5 + 4×7 + 5×9 + 6×11) / 36 = 161 / 36 ≈ 4.47.\nStep 3: Σx^2 p = (1 + 12 + 45 + 112 + 225 + 396) / 36 = 791 / 36 ⇒ Var(X) = 791 / 36 − (161 / 36)^2 = 2555 / 1296 ≈ 1.97.\nFinal Answer: E(X) = 4.47, Var(X) = 1.97 (3 s.f.).',
        'Examiner Trap: Do NOT square Σx p before multiplying by p — compute Σ(x^2 p) row-by-row, then subtract [E(X)]^2 at the end.',
      ],
    },
    {
      code: '5.4b',
      title: 'Binomial B(n, p) & geometric Geo(p) distributions',
      intuition:
        'Both models repeat independent yes-or-no trials with the same chance of success, but they ask opposite questions. Binomial locks the number of trials and counts how many successes arrive, while Geometric keeps going until the very first success finally lands.',
      summary:
        'B(n, p) counts total successes in n fixed trials; Geo(p) counts how many trials are needed up to and including the first success.',
      table: {
        caption: 'Binomial vs Geometric model criteria (Paper 5)',
        headers: ['Distribution', 'Real-world condition', 'Support of r'],
        rows: [
          ['B(n, p)', 'Fixed number n of independent trials; constant p; 2 outcomes (success/fail).', 'r = 0, 1, 2, ..., n'],
          ['Geo(p)', 'Independent trials repeated UNTIL 1st success; constant probability p.', 'r = 1, 2, 3, ... (no 0!)'],
        ],
      },
      equations: [
        {
          label: 'Binomial distribution B(n, p) · Given in MF19',
          expr: 'p_r = C(n, r) p^r (1 − p)^{n−r} ,  μ = np ,  σ² = np(1 − p)',
          note: 'Why: Any sequence of r successes and n − r failures has probability p^r q^{n−r}, occurring in C(n, r) orders.',
          example: 'X ~ B(4, 0.5): P(X = 2) = C(4, 2)(0.5)²(0.5)² = 6 / 16 = 0.375; μ = 2, σ² = 4(0.5)(0.5) = 1.',
        },
        {
          label: 'Geometric distribution Geo(p) · Given in MF19',
          expr: 'p_r = p(1 − p)^{r−1}  (r = 1, 2, 3, ...)  and  μ = 1 / p',
          note: 'Why: Needs (r − 1) consecutive failures q^{r−1} followed by 1 success p on trial r.',
          example: 'Fair die until 6, X ~ Geo(1/6): P(X = 3) = (1/6)(5/6)² = 25 / 216 ≈ 0.116; μ = 1 / (1/6) = 6.',
        },
        {
          label: 'Geometric tail shortcuts · Must Memorize',
          expr: 'P(X > r) = (1 − p)^r  and  P(X ≤ r) = 1 − (1 − p)^r',
          note: 'Why: Taking more than r trials for the first success simply means all first r trials failed!',
          example: 'For X ~ Geo(1/6): P(X > 4) = (5/6)⁴ = 625 / 1296; P(X ≤ 4) = 1 − 625/1296 = 671/1296 ≈ 0.518.',
        },
      ],
      points: [
        'Worked Example: A fair die is rolled until a 6 appears, so X ~ Geo(1 / 6). Find P(X ≤ 4) and E(X).\nStep 1: P(X ≤ 4) = 1 − P(X > 4) = 1 − (5 / 6)^4 = 1 − 625 / 1296 = 671 / 1296 ≈ 0.518.\nStep 2: E(X) = 1 / (1 / 6) = 6.\nFinal Answer: P(X ≤ 4) = 0.518 (3 s.f.), E(X) = 6.',
        'Examiner Trap: Remember Geo(p) starts at r = 1, NOT r = 0, and carefully distinguish P(X ≥ r) = q^{r−1} from P(X > r) = q^r.',
      ],
    },
  ],

  '9709-5.5': [
    {
      code: '5.5a',
      title: 'Normal distribution N(μ, σ²), standardisation & MF19 lookup',
      intuition:
        'Instead of printing a separate probability table for every mean and spread in the world, we convert every measurement into a universal z-score counting how many standard deviations it sits from the mean. Symmetry of the bell curve then lets one table handle both left and right tails.',
      summary:
        'Every normal curve N(μ, σ²) maps onto the standard normal Z ~ N(0, 1) via Z = (X − μ) / σ so cumulative areas Φ(z) can be read directly from MF19.',
      equations: [
        {
          label: 'Standardisation formula · Must Memorize',
          expr: 'Z = (X − μ) / σ',
          note: 'Why: Measures how many standard deviations X sits above (positive) or below (negative) the mean μ.',
          example: 'X ~ N(50, 4²), X = 45: Z = (45 − 50) / 4 = −1.25.',
        },
        {
          label: 'Symmetry rule for negative z · Given in MF19',
          expr: 'Φ(−z) = 1 − Φ(z)  and  P(Z > z) = 1 − Φ(z)',
          note: 'Why: Because Z ~ N(0, 1) is symmetric about 0, the left tail below −z equals the right tail above +z.',
          example: 'Φ(−1.25) = 1 − Φ(1.25) = 1 − 0.8944 = 0.1056 ≈ 0.106.',
        },
      ],
      points: [
        'Worked Example (Forward & Inverse Normal): Masses follow X ~ N(50, 4^2). Find P(X < 45) and k such that P(X > k) = 0.10.\nStep 1: Z = (45 − 50) / 4 = −1.25 ⇒ P(X < 45) = Φ(−1.25) = 1 − Φ(1.25) = 1 − 0.8944 = 0.1056 ≈ 0.106.\nStep 2: P(X > k) = 0.10 ⇒ P(Z ≤ z) = 0.90. From MF19 critical values, z = 1.282.\nStep 3: (k − 50) / 4 = 1.282 ⇒ k = 50 + 5.128 = 55.128.\nFinal Answer: P(X < 45) = 0.106, k = 55.1 (3 s.f.).',
        'Examiner Trap: N(μ, 16) means VARIANCE σ² = 16, so σ = 4 — NEVER divide by 16! Always sketch a quick bell curve to check whether your probability should be < 0.5 or > 0.5.',
      ],
    },
    {
      code: '5.5b',
      title: 'Normal approximation to binomial & ±0.5 continuity correction',
      intuition:
        'With hundreds of coin flips or survey responses, the chunky binomial bars blend into a smooth bell curve that is far quicker to calculate with normal tables. Expanding or shrinking each boundary by 0.5 ensures you include or exclude the full width of the whole-number bar cleanly.',
      summary:
        'When n is large enough that both np > 5 and nq > 5, B(n, p) is closely approximated by N(np, npq), provided integer bars are widened by ±0.5.',
      equations: [
        {
          label: 'Approximation conditions & parameters · Must Memorize',
          expr: 'np > 5  and  nq > 5  ⇒  X ≈ N(np, npq)  where  q = 1 − p',
          note: 'Why: Both tails need > 5 expected events so the binomial histogram is roughly symmetric rather than skewed near 0 or n.',
          example: 'n = 150, p = 0.4, q = 0.6: np = 60 > 5 and nq = 90 > 5 ⇒ X ≈ N(60, 36) (σ = √36 = 6).',
        },
      ],
      table: {
        caption: 'Mandatory ±0.5 continuity corrections (discrete X → continuous Y)',
        headers: ['Discrete probability', 'Continuity-corrected interval', 'Reason'],
        rows: [
          ['P(X = k)', 'P(k − 0.5 < Y < k + 0.5)', 'Single bar centred at integer k'],
          ['P(X ≤ k)', 'P(Y < k + 0.5)', 'Includes bar k up to its right edge k + 0.5'],
          ['P(X < k)', 'P(Y < k − 0.5)', 'Excludes bar k, stopping at bar k − 1 right edge'],
          ['P(X ≥ k)', 'P(Y > k − 0.5)', 'Includes bar k from its left edge k − 0.5'],
          ['P(X > k)', 'P(Y > k + 0.5)', 'Excludes bar k, starting at bar k + 1 left edge'],
        ],
      },
      points: [
        'Worked Example: 40% of voters support a policy. In a random sample of 150, approximate P(X ≥ 68).\nStep 1: Check validity: np = 150(0.4) = 60 > 5 and nq = 150(0.6) = 90 > 5 ✓.\nStep 2: Mean μ = 60, Variance σ² = 150(0.4)(0.6) = 36 ⇒ σ = 6.\nStep 3: Continuity correction: P(X ≥ 68) → P(Y > 67.5). Z = (67.5 − 60) / 6 = 1.25.\nStep 4: P(Z > 1.25) = 1 − Φ(1.25) = 1 − 0.8944 = 0.1056.\nFinal Answer: 0.106 (3 s.f.).',
        'Examiner Trap: Show BOTH numerical checks np > 5 and nq > 5 explicitly when asked to justify the approximation, and show full standardisation working Z = (X − μ) / σ!',
      ],
      diagramIds: ['maths-normal-bell'],
    },
  ],
};
