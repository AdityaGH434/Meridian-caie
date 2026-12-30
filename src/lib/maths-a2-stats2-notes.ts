import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International A Level Mathematics (9709) 2026–2027 Syllabus (Version 5)
 * Paper 6: Probability & Statistics 2 (Topics 6.1–6.5)
 * Strictly aligned to 9709 syllabus pages 37–39 & MF19 pages 49, 51 (no Further Stats 9231).
 */
export const MATHS_9709_A2_STATS2_NOTES: Record<string, SyllabusSubtopicNote[]> = {
  '9709-6.1': [
    {
      code: '6.1',
      title: 'The Poisson distribution, interval scaling & B → Po / Po → N approximations',
      intuition:
        'The Poisson model counts rare, random arrivals happening independently over a stretch of time or space — like phone calls in an hour or flaws per metre of cloth. Its beauty is that one single rate number λ sets both its average count and its variance.',
      summary:
        'Po(λ) models rare, independent events occurring singly at a constant average rate λ. Always scale λ proportionally to the interval before applying Po(λ) or approximating from B(n, p) or into N(λ, λ).',
      definitions: [
        {
          term: 'Poisson model conditions',
          text: 'Events occur singly (never simultaneously), independently of one another, at random in time or space, and at a constant average rate λ per unit interval.',
          keywords: ['singly', 'independently', 'at random', 'constant average rate'],
        },
      ],
      equations: [
        {
          label: 'Poisson probabilities, mean & variance · Given in MF19',
          expr: 'P(X = r) = e^{−λ} · (λ)^r / r!   (r = 0, 1, 2, …)   |   μ = λ,   σ² = λ',
          note: 'Why: A single parameter λ governs both centre and spread; notice P(X ≥ 1) = 1 − e^{−λ}.',
          example: 'X ~ Po(3): P(X = 2) = e⁻³ × 3² / 2! = 4.5e⁻³ ≈ 0.224; μ = 3, σ² = 3.',
        },
        {
          label: 'Approximation conditions & continuity correction · Must Memorize',
          expr: 'B(n, p) → Po(np)  when  n > 50  and  np < 5   |   Po(λ) → N(λ, λ)  when  λ > 15',
          note: 'Why: When approximating discrete Po(λ) by continuous N(λ, λ), apply ±0.5 continuity correction before standardising Z = (Y − λ) / √λ.',
          example: 'B(100, 0.02): n > 50 & np = 2 < 5 ⇒ Po(2). Po(24): λ = 24 > 15 ⇒ N(24, 24) with σ = √24 ≈ 4.90.',
        },
      ],
      table: {
        caption: 'Choosing between Binomial, Poisson, and Normal models in Paper 6',
        headers: ['Scenario', 'Model / Approximation', 'Key exam check'],
        rows: [
          ['Events at rate λ per unit time/space', 'X ~ Po(λ′)', 'Scale λ proportionally to the exact interval length asked'],
          ['Sum of independent Po(λ₁) and Po(λ₂)', 'X + Y ~ Po(λ₁ + λ₂)', 'Only valid when X and Y are independent'],
          ['Large n (> 50) & small p (np < 5) in B(n, p)', 'X ≈ Po(λ) with λ = np', 'State both n > 50 and np < 5 to justify'],
          ['Large Poisson mean (λ > 15)', 'X ≈ N(λ, λ) with σ = √λ', 'Apply ±0.5 continuity correction (e.g. X ≥ k → Y > k − 0.5)'],
        ],
      },
      points: [
        'Worked Example (Po → N approximation): Faults arrive at average rate 2.4 per hour. Estimate the probability of at least 30 faults in 10 hours.\nStep 1: Scale λ → λ = 2.4 × 10 = 24. Since λ = 24 > 15, use X ≈ N(24, 24).\nStep 2: Apply ±0.5 continuity correction → P(X ≥ 30) ≈ P(Y > 29.5).\nStep 3: Standardise → Z = (29.5 − 24) / √24 = 5.5 / 4.8990 = 1.123 → 1 − Φ(1.123) = 1 − 0.8692 = 0.131 (3 s.f.).',
        'Examiner Trap: Two common mistakes lose accuracy marks: (1) forgetting to scale λ when the time or area changes, and (2) using variance 24 instead of standard deviation √24 in the denominator of Z!',
      ],
      diagramIds: ['maths-a2-poisson-approx'],
    },
  ],

  '9709-6.2': [
    {
      code: '6.2',
      title: 'Linear combinations of random variables (E, Var, Normal & Poisson)',
      intuition:
        'When you scale or combine independent measurements, their averages combine straightforwardly by addition or subtraction. Their uncertainties (variances) never cancel out, however — every random ingredient adds more wobble, and scaling a measurement squares its variance.',
      summary:
        'Expectations combine linearly in every case, whereas variances scale by the square of each coefficient and ALWAYS ADD for independent variables — even when subtracting X − Y.',
      equations: [
        {
          label: 'Single-variable scaling & shift · Must Memorize',
          expr: 'E(aX + b) = a E(X) + b   and   Var(aX + b) = a^2 Var(X)',
          note: 'Why: Shifting every value by +b moves the mean by +b but leaves spread (variance) unchanged; scaling by a multiplies variance by a^2.',
          example: 'E(X) = 10, Var(X) = 4 ⇒ E(3X + 5) = 3(10) + 5 = 35; Var(3X + 5) = 3²(4) = 36.',
        },
        {
          label: 'Two independent variables aX ± bY · Must Memorize',
          expr: 'E(aX ± bY) = a E(X) ± b E(Y)   and   Var(aX ± bY) = a^2 Var(X) + b^2 Var(Y)',
          note: 'Why: Variances ALWAYS ADD when X and Y are independent because uncertainty accumulates regardless of whether you add or subtract.',
          example: 'A ~ N(150, 12), P ~ N(180, 18): E(A − 2P) = 150 − 360 = −210; Var(A − 2P) = 12 + 2²(18) = 84.',
        },
        {
          label: '2X vs X_1 + X_2 distinction · Must Memorize',
          expr: 'Var(2X) = 4 Var(X)   vs   Var(X_1 + X_2) = Var(X_1) + Var(X_2) = 2 Var(X)',
          note: 'Why: 2X doubles ONE draw (4× variance), whereas X_1 + X_2 sums TWO independent draws from the same distribution (2× variance).',
          example: 'If Var(X) = 12: Var(2X) = 4(12) = 48, whereas Var(X₁ + X₂) = 12 + 12 = 24.',
        },
      ],
      points: [
        'Preservation rules (no proofs required): If X is Normal then aX + b is Normal; if X and Y are independent Normals then aX + bY is Normal; if X and Y are independent Poissons then X + Y ~ Po(λₓ + λᵧ).',
        'Worked Example (2X vs X_1 + X_2): Apples have mass A ~ N(150, 12) and pears P ~ N(180, 18). Find P(A_1 + A_2 > 2P − 40).\nStep 1: Define D = A_1 + A_2 − 2P ~ Normal (independent variables).\nStep 2: E(D) = 150 + 150 − 2(180) = −60; Var(D) = 12 + 12 + 2^2(18) = 24 + 72 = 96.\nStep 3: Want P(D > −40) → Z = (−40 − (−60)) / √96 = 20 / 9.7980 = 2.041 → 1 − Φ(2.041) = 0.0206.',
        'Examiner Trap: NEVER subtract variances in Var(X − Y), NEVER confuse Var(2X) = 4σ² with Var(X_1 + X_2) = 2σ², and note that X − Y (or 2X) for Poisson variables is NOT Poisson!',
      ],
    },
  ],

  '9709-6.3': [
    {
      code: '6.3',
      title: 'Continuous random variables, PDFs, mean, variance & percentiles',
      intuition:
        'For continuous measurements like height or time, the chance of hitting one razor-thin exact number is zero, so probability lives in area under a smooth density curve. Total area equals 1, and integration simply replaces the discrete table sums you used in Paper 5.',
      summary:
        'A probability density function f(x) over a single interval encodes probability as area under the curve, requiring total area ∫f(x) dx = 1 and non-negativity f(x) ≥ 0 everywhere.',
      definitions: [
        {
          term: 'Probability density function (PDF)',
          text: 'On a single interval [a, b] (where b may be ∞), f(x) ≥ 0 and ∫ f(x) dx = 1 over [a, b]; P(X = c) = 0 for any exact single point c.',
          keywords: ['f(x) ≥ 0', 'total area = 1', 'single interval'],
        },
        {
          term: 'Median & percentiles (direct area)',
          text: 'The median m satisfies ∫ f(x) dx = 0.5 (from a to m), and the p-th percentile satisfies ∫ f(x) dx = p / 100 (from a to x_p) directly without formal CDF F(x) notation.',
          keywords: ['area = 0.5', 'direct integration', 'median'],
        },
      ],
      equations: [
        {
          label: 'Normalisation & probability · Must Memorize',
          expr: '∫ f(x) dx = 1  (over domain)   and   P(c ≤ X ≤ d) = ∫ f(x) dx  (from c to d)',
          note: 'Why: Integration sums probability density across an interval; strict (<) and non-strict (≤) inequalities give identical probabilities for continuous variables.',
          example: 'f(x) = 3x⁻⁴ for x ≥ 1: ∫ 3x⁻⁴ dx (1 to ∞) = [−x⁻³] from 1 to ∞ = 0 − (−1) = 1.',
        },
        {
          label: 'Mean & variance of continuous X · Given in MF19',
          expr: 'E(X) = ∫ x f(x) dx   and   Var(X) = ∫ x^2 f(x) dx − [E(X)]^2',
          note: 'Why: Integrals run over the exact support interval where f(x) > 0; take care when integrating improper infinite upper limits x → ∞.',
          example: 'For f(x) = 3x⁻⁴ (x ≥ 1): E(X) = ∫ 3x⁻³ dx (1 to ∞) = 1.5; E(X²) = ∫ 3x⁻² dx = 3 ⇒ Var(X) = 3 − 1.5² = 0.75.',
        },
      ],
      points: [
        'Worked Example (Infinite domain from syllabus): Let f(x) = 3 / x^4 for x ≥ 1 (and 0 otherwise). Verify total area = 1, then find E(X) and upper quartile Q_3.\nStep 1: Total area = ∫ 3 x^{−4} dx from 1 to ∞ = [ −x^{−3} ] evaluated from 1 to ∞ = 0 − (−1) = 1.\nStep 2: E(X) = ∫ x · (3 x^{−4}) dx from 1 to ∞ = ∫ 3 x^{−3} dx from 1 to ∞ = [ −(3 / 2) x^{−2} ] from 1 to ∞ = 3 / 2 = 1.5.\nStep 3: For Q_3 (75th percentile), ∫ 3 x^{−4} dx from 1 to Q_3 = 0.75 → 1 − Q_3^{−3} = 0.75 → Q_3^{−3} = 0.25 → Q_3^3 = 4 → Q_3 = 4^{1/3} = 1.59 (3 s.f.).',
        'Examiner Trap: In Paper 6, PDFs are defined over a SINGLE interval only (no multi-piece PDFs or explicit F(x) notation required). Always check symmetric curves first: if f(x) is symmetric about x = c, then E(X) = median = c immediately without integration!',
      ],
      diagramIds: ['maths-a2-continuous-pdf'],
    },
  ],

  '9709-6.4': [
    {
      code: '6.4',
      title: 'Random sampling, unbiased estimators, CLT & confidence intervals',
      intuition:
        'Because averaging smooths out individual highs and lows, a sample mean bounces around far less than a single observation — shrinking in spread by √n. Confidence intervals build an honest margin of error around that sample estimate to capture the true population figure.',
      summary:
        'Random sampling avoids selection bias so sample mean X̄ has mean μ and variance σ² / n. The Central Limit Theorem makes X̄ approximately Normal for large n, powering confidence intervals for μ and population proportion p.',
      definitions: [
        {
          term: 'Random sample & unsatisfactory sampling',
          text: 'Every member of the population has an equal, independent chance of selection (e.g. via random number tables). Convenience, voluntary, or time-of-day sampling introduces bias and fails representativeness.',
          keywords: ['equal chance', 'random numbers', 'selection bias'],
        },
        {
          term: 'Unbiased estimator',
          text: 'Although individual sample estimates vary, the expected value of the estimator equals the true population parameter on average: E(X̄) = μ and E(S^2) = σ².',
          keywords: ['on average', 'E(S^2) = σ²', 'divide by n − 1'],
        },
      ],
      equations: [
        {
          label: 'Unbiased sample mean & variance · Given in MF19',
          expr: 'x̄ = Σx / n   and   s^2 = Σ(x − x̄)^2 / (n − 1) = (1 / (n − 1)) [ Σx^2 − (Σx)^2 / n ]',
          note: 'Why: Dividing by (n − 1) instead of n corrects the slight downward bias caused by measuring spread around sample mean x̄ rather than true μ.',
          example: 'Sample 2, 4, 6 (n = 3): x̄ = 4; Σ(x − 4)² = 4 + 0 + 4 = 8 ⇒ s² = 8 / (3 − 1) = 4.',
        },
        {
          label: 'Central Limit Theorem (CLT) & sample proportion · Given in MF19',
          expr: 'X̄ ~ N(μ, σ² / n)   (exact if X Normal; approx for large n)   |   P̂ ≈ N(p, p(1 − p) / n)',
          note: 'Why: Spread shrinks by √n in the standard error σ / √n; note specific named sampling methods like quota or stratified sampling are NOT required.',
          example: 'μ = 50, σ² = 16, n = 64 ⇒ X̄ ~ N(50, 16 / 64) = N(50, 0.25), standard error = 4 / √64 = 0.5.',
        },
        {
          label: 'Confidence intervals for mean μ and proportion p · Must Memorize',
          expr: 'Mean:  x̄ ± z (σ / √n)   (use s if σ unknown & large n)   |   Proportion:  p̂ ± z √(p̂(1 − p̂) / n)',
          note: 'Why: Look up z for ½(1 + C) in MF19 (e.g. 95% CI uses Φ(z) = 0.975 ⇒ z = 1.960; 90% uses z = 1.645; 99% uses z = 2.576).',
          example: 'p̂ = 64/200 = 0.32, 95% CI (z = 1.960): 0.32 ± 1.960√(0.32 × 0.68 / 200) = (0.255, 0.385).',
        },
      ],
      points: [
        'Worked Example (CI for proportion): In a random sample of 200 voters, 64 support a bylaw. Find a 95% confidence interval for true proportion p.\nStep 1: p̂ = 64 / 200 = 0.32; critical z for 95% CI (p = 0.975) is 1.960.\nStep 2: Standard error = √(0.32 × 0.68 / 200) = √(0.001088) = 0.032985.\nStep 3: Margin = 1.960 × 0.032985 = 0.06465.\nFinal Answer: (0.255, 0.385) to 3 s.f. — meaning 95% of such random-sample intervals constructed by this method contain the true population proportion p.',
        'Examiner Trap: Never divide by n instead of (n − 1) for unbiased variance s^2, and never forget the square root on n inside standard error σ / √n! Also, never claim "there is a 95% probability that μ lies in this fixed interval" — say the METHOD produces intervals containing μ 95% of the time.',
      ],
      diagramIds: ['maths-a2-clt-ci'],
    },
  ],

  '9709-6.5': [
    {
      code: '6.5a',
      title: 'Hypothesis testing (1-tail vs 2-tail, Binomial, Poisson & Normal mean)',
      intuition:
        'A hypothesis test works like a courtroom trial: assume the status quo (H₀) is innocent until the sample data becomes too surprising to explain by pure luck alone. The significance level α draws the exact rarity line where we reject that assumption.',
      summary:
        'A hypothesis test weighs sample evidence against null H_0 under a chosen significance level α. Always write hypotheses in terms of population parameters, keep 2-tail tests split to α / 2 per tail, and conclude in non-assertive context.',
      definitions: [
        {
          term: 'Null (H_0) & Alternative (H_1) hypotheses',
          text: 'H_0 states the baseline parameter value (e.g. p = 0.3, λ = 4, μ = 50); H_1 states directional change (< or > for 1-tail) or any change (≠ for 2-tail).',
          keywords: ['population parameter', '1-tail', '2-tail', 'significance level'],
        },
        {
          term: 'Rejection (critical) vs acceptance region',
          text: 'Values of the test statistic whose tail probability (p-value) is at most α (or α / 2 for 2-tail) form the rejection region; all remaining values form the acceptance region.',
          keywords: ['rejection region', 'acceptance region', 'test statistic'],
        },
      ],
      equations: [
        {
          label: 'Normal mean test statistic · Must Memorize',
          expr: 'Z = (x̄ − μ₀) / (σ / √n)   (under H_0:  X̄ ~ N(μ₀, σ² / n))',
          note: 'Why: Measures how many standard errors sample mean x̄ sits from hypothesised μ₀; use s in place of σ only when σ is unknown and n is large.',
          example: 'μ₀ = 50, σ = 8, n = 16, x̄ = 54: Z = (54 − 50) / (8 / √16) = 4 / 2 = 2.00 (> 1.645, reject at 5% 1-tail).',
        },
      ],
      points: [
        'Worked Example (Single-observation Poisson test): Calls average λ = 4.2 per hour (H_0: λ = 4.2 vs H_1: λ > 4.2 at 5% level). In 1 hour, 9 calls arrive.\nStep 1: Compute exact upper tail under H_0 → P(X ≥ 9) = 1 − P(X ≤ 8).\nStep 2: Sum e^{−4.2} · (4.2)^r / r! for r = 0..8 = 0.9721 → P(X ≥ 9) = 0.0279.\nStep 3: Compare with significance level → 0.0279 < 0.05 (reject H_0).\nFinal Answer: Reject H_0; there is sufficient evidence at the 5% level that the mean call rate has increased.',
        'Examiner Trap: For 2-tail tests (H_1: ≠), ALWAYS halve α to α / 2 on each tail! Never state "H_0 is proven true" — use non-assertive wording: "There is insufficient evidence at the α% level to reject H_0 [in context]".',
      ],
    },
    {
      code: '6.5b',
      title: 'Type I and Type II errors (Normal, Binomial & Poisson)',
      intuition:
        'Because samples are random, even a well-built test can reach the wrong verdict in two ways. A Type I error is a false alarm (rejecting a true H₀), while a Type II error is a missed detection (failing to reject a false H₀ when the alternative is true).',
      summary:
        'A Type I error rejects a true H_0, whereas a Type II error accepts a false H_0. Exact Type I and Type II probabilities follow straight from the critical region boundary under H_0 and the specified alternative value under H_1.',
      table: {
        caption: 'Decision matrix and error probability definitions',
        headers: ['Decision made', 'H_0 is actually TRUE', 'H_0 is actually FALSE (given alternative)'],
        rows: [
          ['Reject H_0 (in critical region)', 'Type I Error — P(Reject H_0 | H_0 true)', 'Correct decision (Power = 1 − P(Type II))'],
          ['Do not reject H_0 (in acceptance region)', 'Correct decision', 'Type II Error — P(Accept H_0 | H_1 value true)'],
        ],
      },
      equations: [
        {
          label: 'Type I & Type II error probabilities · Must Memorize',
          expr: 'P(Type I) = P(test statistic ∈ Critical Region | H_0)   |   P(Type II) = P(test statistic ∈ Acceptance Region | H_1)',
          note: 'Why: For a continuous Normal test, P(Type I) equals the nominal significance level α; for discrete Binomial/Poisson tests, P(Type I) is the exact sum inside the critical region (which is strictly ≤ α).',
          example: 'B(10, 0.5), reject if X ≤ 1: P(Type I) = (1 + 10)/1024 = 0.0107. If true p = 0.2, P(Type II) = P(X ≥ 2) = 0.624.',
        },
      ],
      points: [
        'Worked Example (Discrete Binomial Type I & II): Test H_0: p = 0.5 vs H_1: p < 0.5 using n = 10 at nominal 5% level. Reject if X ≤ 1.\nStep 1 (Type I): Under p = 0.5, P(X ≤ 1) = (0.5)^{10} (1 + 10) = 11 / 1024 = 0.0107 (exact Type I probability, since P(X ≤ 2) = 56 / 1024 = 0.0547 > 0.05).\nStep 2 (Type II if true p = 0.2): Acceptance region is X ≥ 2 → P(Type II) = P(X ≥ 2 | B(10, 0.2)) = 1 − [ (0.8)^{10} + 10(0.2)(0.8)^9 ] = 1 − (0.10737 + 0.26844) = 0.624 (3 s.f.).',
        'Examiner Trap: For discrete Binomial or Poisson tests, NEVER just quote the nominal significance level (like 0.05) as P(Type I) — compute the EXACT discrete probability of the critical region! Conversely, for Type II under Normal mean, keep the SAME sample critical value x̄(crit) and re-standardise using the NEW alternative mean μ₁.',
      ],
      diagramIds: ['maths-a2-hypothesis-tails'],
    },
  ],
};
