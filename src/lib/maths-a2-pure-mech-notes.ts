import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International A Level Mathematics (9709) 2026–2027 Syllabus (Version 5)
 * Paper 3: Pure Mathematics 3 (Topics 3.1–3.9)
 * Paper 4: Mechanics (Topics 4.1–4.5)
 * Strictly aligned to 9709 syllabus pages 26–33 & MF19 pages 43–45, 48.
 */
export const MATHS_9709_A2_PURE_MECH_NOTES: Record<string, SyllabusSubtopicNote[]> = {
  // ═══════════════════════════════════════════════════════════════════════════
  // PAPER 3: PURE MATHEMATICS 3 (3.1–3.9)
  // ═══════════════════════════════════════════════════════════════════════════
  '9709-3.1': [
    {
      code: '3.1a',
      title: 'Modulus functions, polynomial division, Factor & Remainder theorems',
      intuition:
        'Modulus bars simply erase any minus sign to report distance from zero, folding negative parts of a straight line upward into a sharp V. Polynomial division works exactly like long division with whole numbers: you pull out a quotient until whatever remains has a smaller power than the divisor.',
      summary:
        'Modulus graphs y = |ax + b| form symmetric V-shapes reflecting negative y-values above the x-axis. Polynomials up to degree 4 divide cleanly into quotient plus remainder.',
      definitions: [
        {
          term: 'Modulus |x|',
          text: 'The non-negative magnitude of x: |x| = x for x ≥ 0 and |x| = −x for x < 0, giving y = |ax + b| a sharp vertex on the x-axis at x = −b / a.',
          keywords: ['non-negative magnitude', 'V-shape', 'x = −b / a'],
        },
        {
          term: 'Factor & Remainder Theorems',
          text: 'When polynomial P(x) is divided by (ax + b), the remainder is P(−b / a); thus (ax + b) is a factor of P(x) if and only if P(−b / a) = 0.',
          keywords: ['remainder P(−b/a)', 'factor', 'P(−b/a) = 0'],
        },
      ],
      equations: [
        {
          label: 'Modulus equation & interval equivalences · Must Memorize',
          expr: '|a| = |b| ⇔ a^2 = b^2   and   |x − a| < b ⇔ a − b < x < a + b',
          note: 'Why: Squaring eliminates both modulus bars safely when both sides are non-negative, while |x − a| < b measures distance less than b from centre a.',
          example: '|x − 3| < 2 ⇔ 3 − 2 < x < 3 + 2 ⇒ 1 < x < 5. For |x − 1| = |3x − 5|: (x − 1)² = (3x − 5)² ⇒ x = 2 or x = 1.5.',
        },
        {
          label: 'Polynomial division identity (degree ≤ 4) · Must Memorize',
          expr: 'P(x) ≡ D(x) Q(x) + R(x)   with   deg(R) < deg(D)',
          note: 'Why: Dividing by a linear factor leaves a constant remainder; dividing by a quadratic factor leaves at most a linear remainder Ax + B.',
          example: 'Divide x² + 5x + 7 by (x + 2): x² + 5x + 7 ≡ (x + 2)(x + 3) + 1 (check: P(−2) = 4 − 10 + 7 = 1).',
        },
      ],
      points: [
        'Worked Example (Modulus inequality): Solve 2x + 5 < |x + 1|.\nStep 1: Sketch y = 2x + 5 and y = |x + 1| (vertex at (−1, 0)). For x ≥ −1, 2x + 5 < x + 1 gives x < −4 (rejected since x ≥ −1).\nStep 2: For x < −1, 2x + 5 < −(x + 1) → 3x < −6 → x < −2 (valid since −2 < −1).\nFinal Answer: x < −2.',
        'Examiner Trap: Never square 2x + 5 < |x + 1| blindly! When one side lacks modulus bars, test the sign of each branch on a quick V-graph sketch so extraneous roots from squaring negative values are excluded. Note also that graphs of y = |f(x)| and y = f(|x|) for non-linear f are NOT in the 9709 syllabus.',
      ],
      diagramIds: ['maths-a2-modulus-graphs'],
    },
    {
      code: '3.1b',
      title: 'Partial fractions & rational binomial expansion (1 + x)^n',
      intuition:
        'Partial fractions reverse fraction addition, breaking a bulky fraction into simple building blocks you can actually integrate or expand. The generalised binomial series extends power expansion to negative and fractional powers — it only settles down to a meaningful answer when the variable term is smaller than 1.',
      summary:
        'Proper rational functions decompose into standard partial fractions for integration or series expansion. For rational n, (1 + x)^n expands as an infinite series valid strictly for |x| < 1.',
      equations: [
        {
          label: 'Binomial series for rational n · Given in MF19',
          expr: '(1 + x)^n = 1 + nx + (n(n − 1) / 2!) x^2 + (n(n − 1)(n − 2) / 3!) x^3 + …   (|x| < 1)',
          note: 'Why: Works for negative or fractional powers n as long as the constant term inside the bracket is scaled to 1 first.',
          example: '(1 + x)^{−1} = 1 + (−1)x + (−1)(−2)/2 · x² + … = 1 − x + x² − … (at x = 0.1: 1/1.1 ≈ 0.909 vs 1 − 0.1 + 0.01 = 0.91).',
        },
        {
          label: 'Adapting (a + bx)^n · Must Memorize',
          expr: '(a + bx)^n = a^n (1 + (b / a) x)^n   valid for   |(b / a) x| < 1  ⇔  |x| < |a / b|',
          note: 'Why: Factoring out a^n converts the bracket into (1 + u)^n so the MF19 series applies directly.',
          example: '(2 − ½x)⁻¹ = ½ (1 − ¼x)⁻¹ = ½ + (1/8)x + (1/32)x² + …, valid for |−¼x| < 1 ⇒ |x| < 4.',
        },
      ],
      table: {
        caption: 'Partial fraction templates when degree(numerator) < degree(denominator)',
        headers: ['Denominator form', 'Decomposition template', 'Best solving method'],
        rows: [
          ['(ax + b)(cx + d)(ex + f)', 'A / (ax + b) + B / (cx + d) + C / (ex + f)', 'Substitute roots x = −b/a, −d/c, −f/e after clearing denominators'],
          ['(ax + b)(cx + d)^2', 'A / (ax + b) + B / (cx + d) + C / (cx + d)^2', 'Substitute roots for A and C, then equate x^2 or constant coefficients for B'],
          ['(ax + b)(cx^2 + d)', 'A / (ax + b) + (Bx + C) / (cx^2 + d)', 'Substitute x = −b/a for A, then equate coefficients of x^2, x, and constants'],
        ],
      },
      points: [
        'Worked Example (Adapting binomial series): Expand (2 − ½x)^{-1} up to x^2 and state its validity.\nStep 1: Factor out 2^{-1} → ½ (1 − ¼x)^{-1}.\nStep 2: Apply MF19 with n = −1 and u = −¼x → ½ [1 + (−1)(−¼x) + ((−1)(−2) / 2)(−¼x)^2 + …] = ½ (1 + ¼x + (1 / 16) x^2 + …).\nFinal Answer: ½ + (1 / 8) x + (1 / 32) x^2, valid for |−¼x| < 1, i.e. |x| < 4.',
        'Examiner Trap: If degree(numerator) ≥ degree(denominator) (e.g. x^2 / (x^2 − 1)), perform polynomial long division FIRST to extract a polynomial quotient before writing partial fractions for the proper remainder. Also, finding a general r-th term in (1 + x)^n is NOT required.',
      ],
    },
  ],

  '9709-3.2': [
    {
      code: '3.2',
      title: 'Logarithmic & exponential functions and linearisation',
      intuition:
        'An exponential function grows by multiplying repeatedly, while a logarithm undoes it by asking which exponent produced that number. Taking ln of both sides pulls exponents down to earth so curved power or growth laws flatten into straight lines.',
      summary:
        'y = e^x and y = ln x are exact inverse functions reflected in y = x. Logarithms unlock unknowns trapped in exponents and turn power or exponential laws into straight-line graphs.',
      definitions: [
        {
          term: 'Inverse pair e^x and ln x',
          text: 'e^x > 0 for all real x (horizontal asymptote y = 0, passes through (0, 1)), while ln x = log_e x is defined strictly for x > 0 (vertical asymptote x = 0, passes through (1, 0)).',
          keywords: ['e^x > 0', 'x > 0', 'inverse functions', 'reflection in y = x'],
        },
      ],
      equations: [
        {
          label: 'Inverse & logarithm laws · Must Memorize',
          expr: 'e^{ln x} = x (x > 0),   ln(e^x) = x,   ln(ab) = ln a + ln b,   ln(a / b) = ln a − ln b,   ln(a^k) = k ln a',
          note: 'Why: Power law ln(a^k) = k ln a pulls unknown indices down to ground level; change-of-base formula is excluded from 9709.',
          example: '2ˣ = 8 ⇒ ln(2ˣ) = ln 8 ⇒ x ln 2 = 3 ln 2 ⇒ x = 3; also e^{ln 5} = 5.',
        },
        {
          label: 'Linearising power & exponential curves · Must Memorize',
          expr: 'y = k x^n ⇒ ln y = ln k + n ln x   |   y = k a^x ⇒ ln y = ln k + (ln a) x',
          note: 'Why: Plotting ln y against ln x (or x) gives Y = mX + c, reading the exponent or base from gradient m and ln k from the vertical intercept c.',
          example: 'y = 5x³ ⇒ ln y = ln 5 + 3 ln x (gradient 3, intercept ln 5). y = 2 × 4ˣ ⇒ ln y = ln 2 + (ln 4)x.',
        },
      ],
      points: [
        'Worked Example (Index inequality): Solve 3 × 2^{3x−1} < 5 to 3 s.f.\nStep 1: Isolate the exponential → 2^{3x−1} < 5 / 3.\nStep 2: Take ln of both sides (since ln is strictly increasing) → (3x − 1) ln 2 < ln(5 / 3).\nStep 3: Divide by ln 2 (> 0) → 3x − 1 < ln(5 / 3) / ln 2 = 0.7370 → 3x < 1.7370.\nFinal Answer: x < 0.579.',
        'Examiner Trap: When dividing an inequality by ln(a), check whether 0 < a < 1! Since ln(0.5) < 0, dividing by ln(0.5) REVERSES the inequality sign. Always reject any algebraic root that gives ln(≤ 0).',
      ],
      diagramIds: ['maths-a2-exp-log-inverse'],
    },
  ],

  '9709-3.3': [
    {
      code: '3.3a',
      title: 'Reciprocal trig functions, Pythagorean & compound/double-angle identities',
      intuition:
        'Reciprocal ratios (sec, cosec, cot) are just shorthand names for 1 divided by cos, sin, and tan so fractions stay tidy. Compound- and double-angle identities let you split or combine angles algebraically — like turning sin 2A into single-angle terms or flattening sin²A for integration.',
      summary:
        'sec θ, cosec θ, and cot θ extend trig ratios across all quadrants, while compound and double-angle expansions transform sums, products, and quadratic trig equations into solvable forms.',
      equations: [
        {
          label: 'Reciprocal & Pythagorean identities · Given in MF19',
          expr: 'sec θ ≡ 1 / cos θ,   cosec θ ≡ 1 / sin θ,   cot θ ≡ 1 / tan θ;   1 + tan^2 θ ≡ sec^2 θ,   cot^2 θ + 1 ≡ cosec^2 θ',
          note: 'Why: Dividing cos^2 θ + sin^2 θ ≡ 1 by cos^2 θ or sin^2 θ yields both reciprocal Pythagorean links instantly.',
          example: 'At θ = 60°: sec 60° = 2, tan 60° = √3 ⇒ 1 + (√3)² = 1 + 3 = 4 = 2² = sec² 60°.',
        },
        {
          label: 'Compound-angle expansions · Given in MF19',
          expr: 'sin(A ± B) ≡ sin A cos B ± cos A sin B   |   cos(A ± B) ≡ cos A cos B ∓ sin A sin B   |   tan(A ± B) ≡ (tan A ± tan B) / (1 ∓ tan A tan B)',
          note: 'Why: Notice the sign flips on cos(A ± B) and in the denominator of tan(A ± B).',
          example: 'sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(½) = (√6 + √2) / 4 ≈ 0.966 = sin 75°.',
        },
        {
          label: 'Double-angle identities · Given in MF19',
          expr: 'sin 2A ≡ 2 sin A cos A   |   cos 2A ≡ cos^2 A − sin^2 A ≡ 2 cos^2 A − 1 ≡ 1 − 2 sin^2 A   |   tan 2A ≡ 2 tan A / (1 − tan^2 A)',
          note: 'Why: Setting B = A in the compound-angle formulae yields all three cos 2A forms used in trig proofs, equations, and integration.',
          example: 'At A = 30°: sin 60° = 2(½)(√3/2) = √3 / 2; cos 60° = 2(√3/2)² − 1 = 3/2 − 1 = ½.',
        },
      ],
      points: [
        'Worked Example (Equation with sec^2 θ): Solve 2 sec^2 θ − tan θ = 5 for 0° ≤ θ ≤ 180°.\nStep 1: Replace sec^2 θ with 1 + tan^2 θ → 2(1 + tan^2 θ) − tan θ = 5 → 2 tan^2 θ − tan θ − 3 = 0.\nStep 2: Factorise → (2 tan θ − 3)(tan θ + 1) = 0 → tan θ = 1.5 or tan θ = −1.\nFinal Answer: θ = 56.3° or θ = 135.0° (1 d.p. for degrees).',
        'Examiner Trap: Never divide an equation by sin θ or cos θ (e.g. turning sin 2θ = sin θ into 2 cos θ = 1) — factorise instead so roots from sin θ = 0 are never lost!',
      ],
    },
    {
      code: '3.3b',
      title: 'Harmonic form R sin(θ ± α) & R cos(θ ± α)',
      intuition:
        'Adding two waves of the same frequency — a sine wave and a cosine wave — always produces just one single shifted wave of the same frequency. Finding R and α reveals the combined wave’s peak height and phase shift at a glance.',
      summary:
        'Any linear combination a sin θ + b cos θ collapses into a single shifted sine or cosine wave of amplitude R = √(a^2 + b^2), making equations and max/min values effortless.',
      equations: [
        {
          label: 'Harmonic form equivalence · Must Memorize',
          expr: 'a sin θ ± b cos θ ≡ R sin(θ ± α)   with   R = √(a^2 + b^2),   tan α = b / a   (R > 0,  0 < α < 90°)',
          note: 'Why: Expanding R(sin θ cos α ± cos θ sin α) and matching coefficients gives R cos α = a and R sin α = b.',
          example: '3 sin θ + 4 cos θ: R = √(3² + 4²) = 5, α = tan⁻¹(4/3) ≈ 53.13° ⇒ 5 sin(θ + 53.13°), max value 5.',
        },
        {
          label: 'Cosine harmonic form · Must Memorize',
          expr: 'a cos θ ∓ b sin θ ≡ R cos(θ ± α)   with   R = √(a^2 + b^2),   tan α = b / a   (R > 0,  0 < α < 90°)',
          note: 'Why: Match the requested form carefully — cos(θ + α) expands with a MINUS sign before sin θ.',
          example: '3 cos θ + 2 sin θ: R = √(3² + 2²) = √13, α = tan⁻¹(2/3) ≈ 33.69° ⇒ √13 cos(θ − 33.69°).',
        },
      ],
      points: [
        'Worked Example: Express 3 cos θ + 2 sin θ in the form R cos(θ − α) and hence solve 3 cos θ + 2 sin θ = 1 for 0° ≤ θ ≤ 360°.\nStep 1: Expand R cos(θ − α) = R cos θ cos α + R sin θ sin α → R cos α = 3, R sin α = 2.\nStep 2: R = √(3^2 + 2^2) = √13, tan α = 2 / 3 → α = 33.69° (keep 2 d.p. intermediate!).\nStep 3: √13 cos(θ − 33.69°) = 1 → cos(θ − 33.69°) = 1 / √13 → θ − 33.69° = −73.90°, +73.90°, 286.10°.\nFinal Answer: θ = 107.6° or 319.8° (note 33.69° − 73.90° < 0° is outside [0°, 360°], so add 360° to check!).',
        'Examiner Trap: Store α to at least 2 d.p. in degrees (or 4 s.f. in radians) before solving, and always adjust the search interval for θ ± α before discarding negative principal angles.',
      ],
      diagramIds: ['maths-a2-trig-harmonic'],
    },
  ],

  '9709-3.4': [
    {
      code: '3.4a',
      title: 'Derivatives of e^x, ln x, trig & tan⁻¹x; product & quotient rules',
      intuition:
        'When two functions are multiplied together, both parts contribute to the overall rate of change — so you differentiate one at a time while holding the other steady, then add the two effects. The quotient rule does the same careful balancing act when one function divides another.',
      summary:
        'Differentiating exponential, logarithmic, trigonometric, and inverse-tangent functions combines with the chain, product, and quotient rules to handle any composite expression.',
      table: {
        caption: 'Core Paper 3 derivatives (MF19 p. 44) plus chain-rule extensions',
        headers: ['f(x)', "f′(x)", 'Composite chain-rule form (MF19 + Chain Rule)'],
        rows: [
          ['e^x', 'e^x', 'd/dx [e^{g(x)}] = g′(x) e^{g(x)}  · Given in MF19'],
          ['ln x', '1 / x', 'd/dx [ln g(x)] = g′(x) / g(x)  · Given in MF19'],
          ['sin x  /  cos x', 'cos x  /  −sin x', 'd/dx [sin(kx)] = k cos(kx),  d/dx [cos(kx)] = −k sin(kx)  · Given in MF19'],
          ['tan x', 'sec^2 x', 'd/dx [tan(kx)] = k sec^2(kx)  · Given in MF19'],
          ['tan⁻¹ x', '1 / (1 + x^2)', 'd/dx [tan⁻¹(x / a)] = a / (a^2 + x^2)  · Given in MF19'],
        ],
      },
      equations: [
        {
          label: 'Product rule · Given in MF19',
          expr: 'd/dx (uv) = v du/dx + u dv/dx',
          note: 'Why: Differentiates products such as x^2 ln x or x e^{1 − x²} by holding one factor fixed while differentiating the other.',
          example: 'y = x e^{1−x²} (u = x, v = e^{1−x²}): dy/dx = 1·e^{1−x²} + x(−2x e^{1−x²}) = (1 − 2x²)e^{1−x²}.',
        },
        {
          label: 'Quotient rule · Given in MF19',
          expr: 'd/dx (u / v) = (v du/dx − u dv/dx) / v^2',
          note: 'Why: Order in the numerator matters because of the minus sign: bottom × d(top) − top × d(bottom).',
          example: 'y = x / (x + 1) (u = x, v = x + 1): dy/dx = ((x + 1)(1) − x(1)) / (x + 1)² = 1 / (x + 1)².',
        },
      ],
      points: [
        'Worked Example: Differentiate y = x e^{1 − x²} and locate its stationary points.\nStep 1: Product rule with u = x, v = e^{1 − x²} → dy/dx = 1·e^{1 − x²} + x(−2x e^{1 − x²}) = (1 − 2x^2) e^{1 − x²}.\nStep 2: Since e^{1 − x²} > 0 always, dy/dx = 0 ⇒ 1 − 2x^2 = 0.\nFinal Answer: Stationary points at x = ± 1 / √2.',
        'Examiner Trap: Derivatives of sin⁻¹ x and cos⁻¹ x are NOT required in 9709, and angles inside trig calculus MUST be in radians.',
      ],
    },
    {
      code: '3.4b',
      title: 'Parametric & implicit differentiation',
      intuition:
        'A curve does not always have y neatly isolated on the left side. Parametric differentiation simply tracks vertical speed divided by horizontal speed along time t, while implicit differentiation treats y as a hidden function of x and tags every y-derivative with dy/dx.',
      summary:
        'Parametric curves express x and y through a third variable t, while implicit relations mix x and y in one equation. Both yield dy/dx cleanly via the chain rule.',
      equations: [
        {
          label: 'Parametric first derivative · Given in MF19',
          expr: 'dy/dx = (dy/dt) ÷ (dx/dt)   (dx/dt ≠ 0)',
          note: 'Why: Rates of change with respect to parameter t cancel dt in the chain rule; horizontal tangents occur where dy/dt = 0 (and dx/dt ≠ 0).',
          example: 'x = t², y = 2t: dx/dt = 2t, dy/dt = 2 ⇒ dy/dx = 2 / (2t) = 1 / t (at t = 2, gradient = ½).',
        },
        {
          label: 'Implicit chain rule for f(y) · Must Memorize',
          expr: 'd/dx [f(y)] = f′(y) · dy/dx   and   d/dx (xy) = y + x dy/dx',
          note: 'Why: Treating y as an implicit function of x means every y-term picks up a dy/dx factor and products xy require the product rule.',
          example: 'x² + y² = xy + 7 at (3, 1): 2x + 2y(dy/dx) = y + x(dy/dx) ⇒ dy/dx = (1 − 6)/(2 − 3) = 5.',
        },
      ],
      points: [
        'Worked Example (Implicit curve): Find the gradient of x^2 + y^2 = xy + 7 at (3, 1).\nStep 1: Differentiate term-by-term with respect to x → 2x + 2y dy/dx = (y + x dy/dx) + 0.\nStep 2: Collect dy/dx terms → (2y − x) dy/dx = y − 2x → dy/dx = (y − 2x) / (2y − x).\nStep 3: Substitute (3, 1) → (1 − 6) / (2 − 3) = −5 / (−1) = 5.\nFinal Answer: Gradient is 5 (normal gradient is −1 / 5).',
        'Examiner Trap: On implicit terms like −3xy, remember BOTH terms of the product rule carry the minus sign: −3y − 3x dy/dx.',
      ],
    },
  ],

  '9709-3.5': [
    {
      code: '3.5a',
      title: 'Reverse differentiation, trig identities, f′(x)/f(x) & partial fractions',
      intuition:
        'Most tough integrals are simply disguised derivatives waiting to be recognised. Spotting the numerator as the derivative of the denominator immediately unlocks a natural log, and double-angle identities flatten squared trig waves into easy single cos 2x terms.',
      summary:
        'Paper 3 integration reverses every standard derivative, rewrites sin^2 x or cos^2 x using double-angle identities, spots logarithmic f′(x)/f(x) structures, and splits rational fractions.',
      equations: [
        {
          label: 'Reverse differentiation & inverse-tan integrals · Given in MF19',
          expr: '∫ 1 / (x^2 + a^2) dx = (1 / a) tan⁻¹(x / a) + c   |   ∫ 1 / (ax + b) dx = (1 / a) ln|ax + b| + c',
          note: 'Why: Always divide by the inner coefficient a (or scale x^2 + a^2 cleanly by factoring out the x^2 coefficient first).',
          example: '∫ 1 / (x² + 9) dx (a = 3) = ⅓ tan⁻¹(x / 3) + c; ∫ 1 / (2x + 5) dx = ½ ln|2x + 5| + c.',
        },
        {
          label: 'Logarithmic numerator–denominator form · Given in MF19',
          expr: '∫ f′(x) / f(x) dx = ln|f(x)| + c   ⇒   ∫ tan x dx = ∫ (sin x / cos x) dx = −ln|cos x| + c = ln|sec x| + c',
          note: 'Why: Multiply and divide by any missing constant k to turn the numerator into an exact multiple of f′(x).',
          example: '∫ x / (x² + 1) dx = ½ ∫ (2x) / (x² + 1) dx = ½ ln(x² + 1) + c.',
        },
        {
          label: 'Double-angle power reduction · Must Memorize',
          expr: 'sin^2 x ≡ ½ (1 − cos 2x)   and   cos^2 x ≡ ½ (1 + cos 2x)',
          note: 'Why: Converts squared trig functions into linear cos 2x terms that integrate directly to ½ sin 2x.',
          example: '∫ cos² x dx = ½ ∫ (1 + cos 2x) dx = ½x + ¼ sin 2x + c.',
        },
      ],
      points: [
        'Worked Example (Scaling to 1 / (x^2 + a^2)): Evaluate ∫ 1 / (2 + 3x^2) dx.\nStep 1: Factor out 3 from the denominator so the x^2 coefficient is 1 → (1 / 3) ∫ 1 / (2 / 3 + x^2) dx.\nStep 2: Identify a^2 = 2 / 3 so a = √(2 / 3) and apply MF19 → (1 / 3) · (1 / √(2 / 3)) tan⁻¹(x / √(2 / 3)) + c.\nFinal Answer: (1 / √6) tan⁻¹(x √(3 / 2)) + c.',
        'Examiner Trap: In definite integrals involving ln|f(x)|, keep the modulus bars until values are substituted, and remember to multiply by 1 / a when integrating e^{ax+b}, sin(ax + b), or cos(ax + b).',
      ],
    },
    {
      code: '3.5b',
      title: 'Integration by parts & given substitutions',
      intuition:
        'Integration by parts is just the product rule run in reverse, trading an awkward integral for a simpler one where one factor gets differentiated down. Substitution changes the measuring ruler from x to u — so every piece of the integral, including dx and both limits, must switch to u.',
      summary:
        'Integration by parts splits a product u dv/dx so the harder factor simplifies when differentiated. Given substitutions transform both the integrand and dx (plus limits for definite integrals).',
      equations: [
        {
          label: 'Integration by parts · Given in MF19',
          expr: '∫ u (dv/dx) dx = uv − ∫ v (du/dx) dx',
          note: 'Why: Choose u using LIATE priority (Logarithms, Inverse trig, Algebraic x^n, Trig, Exponential) so u simplifies on differentiating; treat ln x as 1 · ln x and tan⁻¹ x as 1 · tan⁻¹ x.',
          example: '∫ ln x dx (u = ln x, dv/dx = 1): x ln x − ∫ x(1/x) dx = x ln x − x + c.',
        },
        {
          label: 'Substitution transformation · Must Memorize',
          expr: '∫ g(x) dx  (x from a to b) = ∫ g(x(u)) (dx/du) du  (u from u(a) to u(b))',
          note: 'Why: Replace every x-factor, dx, and BOTH integration limits in terms of u before evaluating.',
          example: 'u = sin 2x (du = 2 cos 2x dx) on ∫ sin²(2x) cos(2x) dx (0 to π/6): ∫ ½u² du (0 to √3/2) = √3 / 16.',
        },
      ],
      points: [
        'Worked Example (By parts on ln x): Find ∫ ln x dx.\nStep 1: Write as ∫ (ln x) · 1 dx with u = ln x (du/dx = 1 / x) and dv/dx = 1 (v = x).\nStep 2: Apply MF19 → x ln x − ∫ x · (1 / x) dx = x ln x − ∫ 1 dx.\nFinal Answer: x ln x − x + c.',
        'Worked Example (Given substitution): Evaluate ∫ sin^2(2x) cos(2x) dx from x = 0 to π/6 using the substitution u = sin 2x (so du = 2 cos 2x dx).\nStep 1: Convert limits: x = 0 ⇒ u = 0; x = π/6 ⇒ u = sin(π/3) = √3 / 2.\nStep 2: Substitute → ∫ ½ u^2 du (from 0 to √3/2) = [ (1 / 6) u^3 ] evaluated from 0 to √3/2 = (1 / 6)(3√3 / 8) = √3 / 16.',
        'Examiner Trap: When integrating x^2 e^{-x} by parts, you must apply parts TWICE — watch the negative signs carefully around the second bracket!',
      ],
    },
  ],

  '9709-3.6': [
    {
      code: '3.6',
      title: 'Change-of-sign root location & fixed-point iteration',
      intuition:
        'Some equations cannot be rearranged to isolate x cleanly, so you trap the answer instead. A continuous graph that goes from below zero to above zero must cross the axis in between, and feeding guesses into a loop lets each output step closer to the exact crossing point.',
      summary:
        'When equations mix algebraic and transcendental terms (like e^x = 3 − x), sign changes trap a root in a narrow interval and fixed-point iterations x_{n+1} = F(x_n) zoom onto it numerically.',
      definitions: [
        {
          term: 'Sign-change justification',
          text: 'Writing f(x) = 0 and evaluating f(a) and f(b) with opposite signs guarantees a root in (a, b) ONLY when you explicitly state that f(x) is continuous on [a, b].',
          keywords: ['opposite signs', 'sign change', 'f(x) is continuous'],
        },
        {
          term: 'Fixed-point iteration x_{n+1} = F(x_n)',
          text: 'Rearranging f(x) = 0 into x = F(x) generates a sequence from x_0. Depending on the slope of y = F(x) near the intersection with y = x, the sequence either converges (staircase or cobweb) or diverges away.',
          keywords: ['x = F(x)', 'converges', 'fail to converge'],
        },
      ],
      equations: [
        {
          label: 'Fixed-point relation · Must Memorize',
          expr: 'f(α) = 0  ⇔  α = F(α),   iterate   x_{n+1} = F(x_n)',
          note: 'Why: Any converging limit L of x_{n+1} = F(x_n) satisfies L = F(L), which rearranges back to the original equation.',
          example: 'x³ + 2x − 5 = 0 ⇒ xₙ₊₁ = (5 − 2xₙ)^{1/3}: x₁ = 1.3 gives x₂ = (2.4)^{1/3} = 1.3389, settling at α = 1.33.',
        },
      ],
      points: [
        'Worked Example: Show x^3 + 2x − 5 = 0 has a root α between 1 and 2, then iterate x_{n+1} = (5 − 2x_n)^{1/3} from x_1 = 1.3 to find α to 2 d.p.\nStep 1: Let f(x) = x^3 + 2x − 5. f(1) = −2 < 0 and f(2) = 7 > 0. Since f is continuous and changes sign, 1 < α < 2.\nStep 2: Record iterates to 4 d.p. (2 extra d.p.): x_1 = 1.3, x_2 = 1.3389, x_3 = 1.3242, x_4 = 1.3298, x_5 = 1.3277, x_6 = 1.3285, x_7 = 1.3282.\nStep 3: Both 1.3285 and 1.3282 round to 1.33; confirm with sign change on f(1.325) = −0.0238 < 0 and f(1.335) = +0.0498 > 0.\nFinal Answer: α = 1.33 (2 d.p.).',
        'Examiner Trap: Always record every intermediate iterate to AT LEAST 2 more decimal places than the final accuracy required, and note that formal convergence condition |F′(α)| < 1 is NOT tested in 9709 (though you must recognise when an iteration diverges).',
      ],
      diagramIds: ['maths-a2-iteration-cobweb'],
    },
  ],

  '9709-3.7': [
    {
      code: '3.7a',
      title: '3D vectors, midpoints & vector equations of straight lines',
      intuition:
        'In 3D space, a single slope number m is no longer enough to describe a straight line. Instead, you stand at one starting coordinate a and walk any number of steps t along a fixed direction arrow b.',
      summary:
        'A 3D line is specified by any point a on the line plus scalar multiples of its direction vector b: r = a + tb. Comparing two lines distinguishes parallel, intersecting, and skew pairs.',
      equations: [
        {
          label: 'Vector line equation & midpoint · Must Memorize',
          expr: 'r = a + t b   (or  OA + t AB)   |   Midpoint M of AB:  OM = ½ (OA + OB)',
          note: 'Why: Position vector a anchors the line at t = 0, while t b steps along the direction vector b.',
          example: 'Line through A(1, 2, 0) along (2, −1, 2): r = (1, 2, 0) + t(2, −1, 2). Midpoint of A(1, 2, 0) and B(3, 4, 2) is (2, 3, 1).',
        },
        {
          label: 'Magnitude & unit vector · Must Memorize',
          expr: '|a| = √(a_1^2 + a_2^2 + a_3^2)   and   unit vector  â = a / |a|',
          note: 'Why: Normalising divides every component by the total 3D Euclidean length so |â| = 1.',
          example: 'For b = (2, −1, 2): |b| = √(4 + 1 + 4) = 3 ⇒ unit vector b̂ = (⅔, −⅓, ⅔).',
        },
      ],
      table: {
        caption: 'Classifying two 3D lines L_1: r = a_1 + λb_1 and L_2: r = a_2 + μb_2',
        headers: ['Relationship', 'Direction vectors test', 'Intersection equations test'],
        rows: [
          ['Parallel (or coincident)', 'b_1 = k b_2 for some scalar k ≠ 0', 'Coincident if point a_1 satisfies L_2; otherwise never meet'],
          ['Intersecting', 'b_1 ≠ k b_2 (not parallel)', 'Solving any two component equations gives (λ, μ) that ALSO satisfies the third component'],
          ['Skew (non-coplanar)', 'b_1 ≠ k b_2 (not parallel)', 'Solving two components gives (λ, μ) that CONTRADICTS the third component'],
        ],
      },
      points: [
        'Examiner Trap: Always assign DIFFERENT scalar parameters (such as λ and μ, or s and t) to two different lines! Using t for both checks whether two particles collide at the same parameter, NOT whether the lines cross.',
        'Syllabus Note: Shortest distance between two skew lines, equation of their common perpendicular, general ratio theorem, and vector cross product a × b are NOT included in 9709.',
      ],
    },
    {
      code: '3.7b',
      title: 'Scalar (dot) product, angles & foot of a perpendicular',
      intuition:
        'The dot product measures how strongly two arrows point in the same direction. It gives zero precisely when two vectors meet at a right angle, which lets you find both the angle between 3D lines and the exact closest point on a line.',
      summary:
        'The scalar product a · b bridges component arithmetic and geometry, computing angles between lines, perpendicularity tests (a · b = 0), and the closest point on a line to an external point.',
      equations: [
        {
          label: 'Scalar (dot) product formula · Given in MF19',
          expr: 'a · b = a_1 b_1 + a_2 b_2 + a_3 b_3 = |a| |b| cos θ',
          note: 'Why: Setting a · b = 0 immediately detects perpendicular vectors (θ = 90°), while acute angle between lines uses |cos θ|.',
          example: 'a = (1, 0, 2), b = (2, −1, 2): a · b = 2 + 0 + 4 = 6; |a| = √5, |b| = 3 ⇒ cos θ = 6 / (3√5) ⇒ θ ≈ 26.6°.',
        },
        {
          label: 'Foot of perpendicular N on r = a + tb from P · Must Memorize',
          expr: 'PN · b = 0   ⇒   (ON − OP) · b = 0',
          note: 'Why: Writing ON in terms of a single parameter t and enforcing PN ⊥ b solves directly for t_N, giving both N and shortest distance |PN|.',
          example: 'PN = (2t − 3, 1 − t, 2t − 3) dotted with (2, −1, 2) = 0 ⇒ 9t − 13 = 0 ⇒ t = 13 / 9.',
        },
      ],
      points: [
        'Worked Example (Foot of perpendicular): Line L has r = (1, 2, 0) + t(2, −1, 2) and point P is (4, 1, 3). Find foot N and shortest distance PN.\nStep 1: Let N be (1 + 2t, 2 − t, 2t), so PN = ON − OP = (2t − 3, 1 − t, 2t − 3).\nStep 2: Require PN · (2, −1, 2) = 0 → 2(2t − 3) − 1(1 − t) + 2(2t − 3) = 0 → 9t − 13 = 0 → t = 13 / 9.\nFinal Answer: ON = (35 / 9, 5 / 9, 26 / 9), and shortest distance = |PN|.',
        'Examiner Trap: For the angle between two lines, use their DIRECTION vectors b_1 and b_2 (not position vectors a_1, a_2!). If cos θ < 0, take |cos θ| or 180° − θ when the question asks for the acute angle.',
      ],
      diagramIds: ['maths-a2-vectors-3d'],
    },
  ],

  '9709-3.8': [
    {
      code: '3.8',
      title: 'Formulating & solving separable first-order differential equations',
      intuition:
        'A differential equation describes how fast a quantity changes based on its current size — like a hot drink cooling faster when it is very hot. Separating variables simply gathers every y-term on one side and every x-term on the other so you can integrate both halves cleanly.',
      summary:
        'Physical rate statements ("rate of change is proportional to...") translate directly into first-order differential equations whose variables separate onto opposite sides before integrating.',
      definitions: [
        {
          term: 'Rate-of-change formulation',
          text: 'Phrases like "increases at a rate proportional to y" write dy/dt = +ky (k > 0), whereas "decreases" or "decays" writes dy/dt = −ky (k > 0).',
          keywords: ['proportional to', 'constant k', 'dy/dt'],
        },
      ],
      equations: [
        {
          label: 'Separating variables · Must Memorize',
          expr: 'dy/dx = f(x) g(y)   ⇒   ∫ (1 / g(y)) dy = ∫ f(x) dx',
          note: 'Why: Gather every y-factor with dy on the left and every x-factor with dx on the right before integrating both sides.',
          example: 'dy/dx = 2xy ⇒ ∫ (1/y) dy = ∫ 2x dx ⇒ ln|y| = x² + c.',
        },
        {
          label: 'Immediate constant of integration · Must Memorize',
          expr: 'ln|y| = f(x) + c   ⇒   y = A e^{f(x)}   (where  A = ± e^c)',
          note: 'Why: Adding +c on the exact line you integrate ensures c sits inside the exponent (multiplying by A), NOT tacked on at the end as + A!',
          example: 'From ln|y| = x² + c with y(0) = 3: c = ln 3 ⇒ y = 3e^{x²}.',
        },
      ],
      points: [
        'Worked Example: A tank cools so dθ/dt = −k(θ − 20). Initially θ = 100 when t = 0, and θ = 60 when t = 5. Find θ in terms of t.\nStep 1: Separate variables → ∫ 1 / (θ − 20) dθ = ∫ −k dt → ln|θ − 20| = −kt + c.\nStep 2: Apply t = 0, θ = 100 → ln 80 = c ⇒ ln((θ − 20) / 80) = −kt ⇒ θ = 20 + 80 e^{-kt}.\nStep 3: Apply t = 5, θ = 60 → 40 = 80 e^{-5k} ⇒ e^{-5k} = ½ ⇒ k = (1 / 5) ln 2.\nFinal Answer: θ = 20 + 80 e^{-(t / 5) ln 2} (or 20 + 80(2)^{-t/5}); as t → ∞, θ approaches room temperature 20.',
        'Examiner Trap: Never omit +c on the integration line and add +c after exponentiating! Always use partial fractions when integrating 1 / (y(a − y)) before applying initial conditions.',
      ],
    },
  ],

  '9709-3.9': [
    {
      code: '3.9a',
      title: 'Cartesian arithmetic, conjugate roots & square roots of a + bi',
      intuition:
        'Introducing i = √(−1) turns the real number line into a full 2D plane so every quadratic equation finally has solutions. Real and imaginary parts never mix when adding or equating, so one complex equation quietly hides two ordinary real equations.',
      summary:
        'Complex numbers z = x + iy extend real algebra with i^2 = −1. Real-coefficient polynomials always pair non-real roots in complex conjugates z and z*, and square roots solve by equating real and imaginary parts.',
      definitions: [
        {
          term: 'Cartesian components & conjugate',
          text: 'For z = x + iy, Re(z) = x, Im(z) = y (real!), modulus |z| = √(x^2 + y^2), and complex conjugate z* = x − iy satisfies z z* = x^2 + y^2.',
          keywords: ['Re(z)', 'Im(z)', 'z* = x − iy', 'z z* = x^2 + y^2'],
        },
        {
          term: 'Conjugate root theorem',
          text: 'If a polynomial equation with REAL coefficients has root a + bi (b ≠ 0), then its conjugate a − bi is automatically a root too, giving real quadratic factor (z − a)^2 + b^2.',
          keywords: ['real coefficients', 'conjugate pairs', 'quadratic factor'],
        },
      ],
      equations: [
        {
          label: 'Complex division (Cartesian) · Must Memorize',
          expr: '(a + bi) / (c + di) = ((a + bi)(c − di)) / (c^2 + d^2)',
          note: 'Why: Multiplying numerator and denominator by the conjugate c − di turns the denominator into a purely real sum of squares.',
          example: '(5 + 5i) / (2 + i) = (5 + 5i)(2 − i) / (2² + 1²) = (15 + 5i) / 5 = 3 + i.',
        },
        {
          label: 'Equality of complex numbers · Must Memorize',
          expr: 'p + qi = r + si   ⇔   p = r  and  q = s',
          note: 'Why: Equating real and imaginary parts yields two real simultaneous equations (essential for finding square roots a + bi).',
          example: '(x² − y²) + 2xyi = 5 + 12i ⇒ x² − y² = 5 and 2xy = 12 ⇒ solutions (3, 2) and (−3, −2).',
        },
      ],
      points: [
        'Worked Example (Square roots of 5 + 12i): Let √(5 + 12i) = x + iy with x, y ∈ ℝ.\nStep 1: Square both sides → (x^2 − y^2) + 2xy i = 5 + 12i.\nStep 2: Equate real and imaginary parts → x^2 − y^2 = 5 and 2xy = 12 (so xy = 6, same sign!).\nStep 3: Substitute y = 6 / x → x^2 − 36 / x^2 = 5 → x^4 − 5x^2 − 36 = 0 → (x^2 − 9)(x^2 + 4) = 0 ⇒ x = ±3, y = ±2.\nFinal Answer: 3 + 2i  and  −3 − 2i.',
        'Examiner Trap: Im(3 − 4i) is −4 (NOT −4i), and when solving for square roots show full algebraic working rather than calculator output.',
      ],
    },
    {
      code: '3.9b',
      title: 'Polar/exponential form r e^{iθ}, geometric effects & Argand loci',
      intuition:
        'Think of a complex number as a compass vector with a length (modulus) and a heading angle (argument). Multiplying two complex numbers simply stretches the lengths and adds the angles, and locus equations just describe all points sitting at a fixed distance or heading from a marker.',
      summary:
        'Polar form r(cos θ + i sin θ) ≡ r e^{iθ} turns multiplication into scaling lengths and adding angles, while |z − a| = k, |z − a| = |z − b|, and arg(z − a) = α trace circles, bisectors, and half-lines on the Argand diagram.',
      equations: [
        {
          label: 'Modulus–argument & polar multiplication/division · Must Memorize',
          expr: '|z_1 z_2| = |z_1| |z_2|,   arg(z_1 z_2) = arg(z_1) + arg(z_2)   |   |z_1 / z_2| = |z_1| / |z_2|,   arg(z_1 / z_2) = arg(z_1) − arg(z_2)',
          note: 'Why: Multiplying by r e^{iθ} stretches modulus by r and rotates anticlockwise by θ about the origin; conjugating reflects in the real axis.',
          example: 'z₁ = 2e^{iπ/6}, z₂ = 3e^{iπ/3} ⇒ z₁z₂ = 6e^{iπ/2} = 6i (length 2×3 = 6, angle π/6 + π/3 = π/2).',
        },
        {
          label: 'Principal argument interval · Must Memorize',
          expr: '−π < arg(z) ≤ π   (or  0 ≤ arg(z) < 2π  if specified)',
          note: 'Why: Sketch the quadrant of z = x + iy first so Quadrant II gives π − α and Quadrant III gives −(π − α).',
          example: 'z = −1 + i (Quadrant II): |z| = √2 and arg(z) = π − tan⁻¹(1) = 3π / 4.',
        },
      ],
      table: {
        caption: 'Standard Argand diagram loci in 9709 Paper 3',
        headers: ['Equation or inequality', 'Geometric locus', 'Key drawing rule'],
        rows: [
          ['|z − a| = r  (or ≤ r, < r)', 'Circle (or disc) with centre a and radius r', 'Solid boundary for ≤, dashed boundary for <'],
          ['|z − a| = |z − b|', 'Perpendicular bisector of segment joining a and b', 'Shade half-plane closer to a when |z − a| < |z − b|'],
          ['arg(z − a) = α', 'Half-line starting strictly at a at angle α to +Re axis', 'Draw open circle at a (excluded!) — NEVER extend backwards through a'],
        ],
      },
      points: [
        'Examiner Trap: Two common locus errors cost method marks: (1) drawing a full straight line instead of a half-line starting at a for arg(z − a) = α, and (2) forgetting to adjust arg(−x + iy) = π − tan⁻¹(y/x) when Re(z) < 0.',
      ],
      diagramIds: ['maths-a2-argand-loci'],
    },
  ],

  // ═══════════════════════════════════════════════════════════════════════════
  // PAPER 4: MECHANICS (4.1–4.5)
  // ═══════════════════════════════════════════════════════════════════════════
  '9709-4.1': [
    {
      code: '4.1',
      title: 'Coplanar forces, inclined planes, limiting friction & Newton’s third law',
      intuition:
        'When a stationary object refuses to budge, all pushes and pulls must cancel completely in every direction — typically along the slope and perpendicular to it. Friction is a lazy force: it pushes back only as hard as needed to stop slipping, up to its ceiling μR.',
      summary:
        'All objects in Paper 4 are modelled as particles using g = 10 m s⁻² strictly. Equilibrium holds when resolved force components sum to zero in two perpendicular directions.',
      definitions: [
        {
          term: 'Particle model & smooth contact',
          text: 'Extended objects are treated as point masses so all forces pass through one point; a smooth surface exerts zero friction force (purely normal contact R), ignoring real surface roughness.',
          keywords: ['particle', 'single point', 'smooth contact', 'zero friction'],
        },
        {
          term: 'Limiting friction & Newton’s 3rd law',
          text: 'Friction obeys F ≤ μR and attains its maximum F = μR only in limiting equilibrium ("about to slip") or during motion. Newton’s 3rd law states the contact force exerted by A on B is equal and opposite to that of B on A.',
          keywords: ['F ≤ μR', 'limiting equilibrium', 'F = μR', 'equal and opposite'],
        },
      ],
      equations: [
        {
          label: 'Equilibrium & weight (g = 10 m s⁻²) · Must Memorize',
          expr: 'ΣF_x = 0,   ΣF_y = 0   |   W = mg   (use  g = 10 m s⁻²  strictly in 9709)',
          note: 'Why: Resolving parallel and perpendicular to an inclined plane splits weight into mg sin θ down the slope and mg cos θ into the slope.',
          example: '4 kg block on a 30° slope (g = 10): W = 40 N; W∥ = 40 sin 30° = 20 N, W⊥ = 40 cos 30° = 20√3 N.',
        },
        {
          label: 'Coulomb friction law · Must Memorize',
          expr: 'F ≤ μR   (general equilibrium)   |   F = μR   (about to slip or moving)',
          note: 'Why: Never substitute F = μR unless the particle is actually moving or explicitly stated to be in limiting equilibrium.',
          example: 'With μ = 0.25 and R = 20√3 ≈ 34.64 N, max friction F_max = 0.25 × 34.64 = 8.66 N.',
        },
      ],
      points: [
        'Worked Example (About to slip up vs down): A 4 kg block sits on a rough 30° slope (μ = 0.25) pushed horizontally by P.\nStep 1: Resolve perpendicular to slope → R = 4(10) cos 30° + P sin 30° = 20√3 + 0.5P.\nStep 2: When about to slip UP, friction μR acts DOWN the slope → P cos 30° = 40 sin 30° + 0.25R.\nStep 3: Substitute R → 0.8660P = 20 + 0.25(34.641 + 0.5P) → 0.7410P = 28.660 → P = 38.7 N (3 s.f.).',
        'Examiner Trap: Friction ALWAYS opposes the tendency of motion — if a force is just enough to prevent slipping DOWN, friction acts UP the plane; if it is about to push the block UP, friction reverses to act DOWN the plane! Also, never use g = 9.81 in 9709 Mechanics.',
      ],
      diagramIds: ['maths-a2-inclined-friction'],
    },
  ],

  '9709-4.2': [
    {
      code: '4.2',
      title: '1D kinematics, s–t & v–t graphs, SUVAT & Paper-1 calculus',
      intuition:
        'Kinematics is simply the geometry of motion along a straight line: slopes turn position into velocity and velocity into acceleration, while areas run the film backwards. Use SUVAT when acceleration never changes, and switch to calculus whenever acceleration varies with time.',
      summary:
        'Motion in Paper 4 is strictly 1D (scalar speed/distance vs vector velocity/displacement/acceleration). Constant-acceleration problems use SUVAT, while variable acceleration uses Paper-1 differentiation and integration.',
      equations: [
        {
          label: 'Uniformly accelerated motion (SUVAT) · Given in MF19',
          expr: 'v = u + at,   s = ½ (u + v) t,   s = ut + ½ at^2,   v^2 = u^2 + 2as',
          note: 'Why: Valid ONLY when acceleration a is strictly constant; assign a clear positive direction before inserting signed u, v, a, and s.',
          example: 'u = 2 m s⁻¹, a = 3 m s⁻², t = 4 s: v = 2 + 12 = 14 m s⁻¹; s = 2(4) + ½(3)(16) = 32 m.',
        },
        {
          label: 'Variable acceleration calculus (Paper 1 techniques) · Must Memorize',
          expr: 'v = ds/dt,   a = dv/dt   |   s = ∫ v dt,   v = ∫ a dt',
          note: 'Why: On s–t graphs gradient = velocity; on v–t graphs gradient = acceleration and signed area = displacement.',
          example: 'v = 3t² − 12: a = dv/dt = 6t; from t = 0 to 2, displacement s = [t³ − 12t]₀² = −16 m.',
        },
      ],
      points: [
        'Worked Example (Splitting distance when v changes sign): A particle moves with v = 3t^2 − 12 m s⁻¹ from t = 0 to t = 3.\nStep 1: Find when v = 0 → 3t^2 − 12 = 0 ⇒ t = 2 s (inside [0, 3]).\nStep 2: Integrate piecewise → ∫ (3t^2 − 12) dt from 0 to 2 = [t^3 − 12t] from 0 to 2 = 8 − 24 = −16 m, and ∫ (3t^2 − 12) dt from 2 to 3 = (27 − 36) − (−16) = +7 m.\nFinal Answer: Displacement = −16 + 7 = −9 m; total distance travelled = |−16| + |7| = 23 m.',
        'Examiner Trap: Never confuse distance with displacement! Whenever v(t) changes sign inside the time interval, split the integral at every root of v = 0 and sum absolute values to find total distance.',
      ],
      diagramIds: ['maths-a2-kinematics-momentum'],
    },
  ],

  '9709-4.3': [
    {
      code: '4.3',
      title: 'Linear momentum & conservation in 1D direct collisions',
      intuition:
        'Momentum captures how hard it is to stop a moving object by multiplying its mass and directed velocity. During a quick collision, internal push-and-pull forces between the two objects cancel in equal-and-opposite pairs, so total momentum stays locked at the exact same value.',
      summary:
        'Linear momentum p = mv is a signed 1D vector quantity. In any direct collision with no external horizontal impulse, total momentum before impact equals total momentum after impact.',
      definitions: [
        {
          term: 'Linear momentum p = mv',
          text: 'A vector quantity in N s (or kg m s⁻¹) sharing the exact direction and sign of velocity v.',
          keywords: ['p = mv', 'vector', 'direction', 'N s'],
        },
      ],
      equations: [
        {
          label: 'Conservation of linear momentum · Must Memorize',
          expr: 'm_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2',
          note: 'Why: When two bodies coalesce (stick together) on impact, set v_1 = v_2 = v so the right-hand side becomes (m_1 + m_2) v.',
          example: '3(+4) + 5(−2) = 3(−1) + 5v_B ⇒ 2 = −3 + 5v_B ⇒ v_B = +1 m s⁻¹ (right).',
        },
      ],
      points: [
        'Worked Example (Rebound & coalescence): Particle A (3 kg, moving right at 4 m s⁻¹) hits B (5 kg, moving left at 2 m s⁻¹). After impact A rebounds left at 1 m s⁻¹. Find B’s final velocity.\nStep 1: Choose right (+) as positive → u_A = +4, u_B = −2, v_A = −1.\nStep 2: Apply conservation → 3(4) + 5(−2) = 3(−1) + 5v_B → 12 − 10 = −3 + 5v_B → 5v_B = 5.\nFinal Answer: v_B = +1 m s⁻¹ (1 m s⁻¹ to the right).',
        'Examiner Trap: Draw a labelled before/after arrow diagram first so opposing velocities get negative signs! Note that impulse J and coefficient of restitution e are NOT in 9709.',
      ],
      diagramIds: ['maths-a2-kinematics-momentum'],
    },
  ],

  '9709-4.4': [
    {
      code: '4.4',
      title: 'Newton’s second law F = ma, inclined motion & connected particles',
      intuition:
        'An unbalanced net force is what makes an object accelerate, in exact proportion to its mass. When objects are linked by a string or tow-bar, writing F_net = ma for each body separately turns hidden internal tensions into two simple equations you can add to eliminate T.',
      summary:
        'Applying F_net = ma separately to each particle isolates internal tension in light inextensible strings over smooth pulleys or tension/thrust in rigid tow-bars.',
      equations: [
        {
          label: 'Newton’s second law · Must Memorize',
          expr: 'F_net = ma   (along the direction of acceleration  a)',
          note: 'Why: Include every driving force, component of weight mg sin θ, tension/thrust, and friction opposing actual motion.',
          example: '4 kg mass falling with upward tension T (g = 10): 40 − T = 4a (if a = 2.83 m s⁻², T = 28.7 N).',
        },
      ],
      table: {
        caption: 'Modelling assumptions tested in Paper 4 connected-particle questions',
        headers: ['Phrase in question', 'Exact mathematical consequence'],
        rows: [
          ['Light string / light rod', 'Mass of string or rod is 0, so it has zero weight and carries equal tension/thrust throughout'],
          ['Inextensible string / rigid tow-bar', 'Both connected particles share the exact same magnitude of speed and acceleration a'],
          ['Smooth pulley', 'Zero pulley friction, so string tension T is identical on both sides of the pulley'],
          ['Rigid tow-bar vs light rope', 'A rigid tow-bar can exert EITHER tension (pulling) OR thrust (braking/pushing); a rope can exert tension only'],
        ],
      },
      points: [
        'Worked Example (Rough incline + pulley): A 3 kg block on a 30° rough plane (μ = 0.2) is pulled up the plane by a 4 kg hanging mass via a light inextensible string over a smooth pulley. Find a and T (g = 10).\nStep 1: On the 3 kg block, R = 30 cos 30° = 15√3 N, so friction down the slope is F = 0.2(15√3) = 3√3 N.\nStep 2: Equation up the slope for 3 kg: T − 30 sin 30° − 3√3 = 3a → T − 15 − 3√3 = 3a.\nStep 3: Equation downwards for 4 kg: 40 − T = 4a.\nStep 4: Add both equations → 25 − 3√3 = 7a → a = 2.83 m s⁻²; substitute back → T = 40 − 4(2.829) = 28.7 N.',
        'Examiner Trap: When a particle slides UP a rough plane and then back DOWN, the acceleration magnitudes DIFFER because friction reverses from opposing upward motion (added to mg sin θ) to opposing downward motion (subtracted from mg sin θ)! Always write separate F = ma equations to find T.',
      ],
      diagramIds: ['maths-a2-pulley-connected'],
    },
  ],

  '9709-4.5': [
    {
      code: '4.5',
      title: 'Work, kinetic & gravitational potential energy, work–energy principle & power',
      intuition:
        'Energy acts like a strict budget: every joule put in by a driving force must end up as extra speed (KE), extra height (GPE), or heat lost to friction — even along curvy slides where acceleration changes constantly. Power simply measures how fast that engine supplies energy each second.',
      summary:
        'Work–energy links driving work, kinetic energy, height change, and resistive losses even along curved paths where F = ma fails. Power P = Fv governs vehicles accelerating or cruising at maximum speed.',
      equations: [
        {
          label: 'Work done, KE & GPE · Must Memorize',
          expr: 'WD = F d cos θ   |   KE = ½ m v^2   |   ΔGPE = m g Δh   (with  Δh = d sin α  on slope)',
          note: 'Why: Only the force component parallel to displacement does work; GPE depends purely on vertical height gain Δh.',
          example: 'm = 2 kg, v = 6 m s⁻¹, Δh = 3 m (g = 10): KE = ½(2)(36) = 36 J; ΔGPE = 2(10)(3) = 60 J.',
        },
        {
          label: 'Work–energy principle · Must Memorize',
          expr: 'WD by driving force = ΔKE + ΔPE + WD against resistance',
          note: 'Why: Applies on both straight slopes and smooth curved tracks; when no driving or resistive forces do work, mechanical energy KE + PE is conserved.',
          example: 'If engine does 500 J of work, ΔPE = 200 J, and resistance wastes 120 J, then ΔKE = 500 − 200 − 120 = 180 J.',
        },
        {
          label: 'Power & tractive force · Must Memorize',
          expr: 'Average Power = Work done / Time taken   |   Instantaneous Power:  P = F v',
          note: 'Why: Driving force F = P / v feeds directly into F − R − mg sin α = ma; at maximum speed, a = 0 so F = R + mg sin α.',
          example: 'At P = 24 kW (24000 W) and v = 15 m s⁻¹: driving force F = 24000 / 15 = 1600 N.',
        },
      ],
      points: [
        'Worked Example (Car on hill): A 1200 kg car climbs a hill of sin α = 1 / 20 at constant power 24 kW against 500 N resistance. Find acceleration at v = 15 m s⁻¹ and max speed.\nStep 1: At v = 15 m s⁻¹, driving force F = 24000 / 15 = 1600 N.\nStep 2: Apply F = ma up the slope → 1600 − 500 − 1200(10)(1 / 20) = 1200a → 1600 − 500 − 600 = 1200a → a = 500 / 1200 = 0.417 m s⁻².\nStep 3: At maximum speed, a = 0 ⇒ F_max = 500 + 600 = 1100 N ⇒ v_max = 24000 / 1100 = 21.8 m s⁻¹.',
        'Examiner Trap: On an inclined plane of length d at angle α, ALWAYS use vertical height Δh = d sin α (NOT d!) inside ΔPE = mgΔh, and double-check whether the slope is ascending (+ΔPE) or descending (−ΔPE).',
      ],
      diagramIds: ['maths-a2-work-energy'],
    },
  ],
};
