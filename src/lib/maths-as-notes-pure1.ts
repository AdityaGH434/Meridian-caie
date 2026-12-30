import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International AS Level Mathematics (9709) 2026–2027 Syllabus (Version 5)
 * Paper 1: Pure Mathematics 1 (Topics 1.1–1.8)
 * Strictly AS Level Pure 1 only — zero Pure 2/3, Mechanics, or Stats 2 content.
 */
export const MATHS_9709_AS_NOTES_PURE1: Record<string, SyllabusSubtopicNote[]> = {
  '9709-1.1': [
    {
      code: '1.1a',
      title: 'Completing the square & vertex form',
      intuition:
        'A quadratic curve is a symmetrical U-shape (or arch) whose highest or lowest point is hard to spot when x appears twice. Completing the square packs x into a single bracket squared, instantly exposing the curve’s exact turning point because a squared number can never drop below zero.',
      summary:
        'Rewriting ax^2 + bx + c into a(x + p)^2 + q reveals the turning point (vertex), line of symmetry, and minimum or maximum value directly without calculus.',
      definitions: [
        {
          term: 'Completed square form',
          text: 'Writing f(x) = a(x + p)^2 + q isolates x inside a single squared bracket whose minimum value is 0 when x = −p.',
          keywords: ['a(x + p)^2 + q', 'minimum value is 0', 'x = −p'],
        },
      ],
      equations: [
        {
          label: 'Completed square identity · Must Memorize',
          expr: 'ax^2 + bx + c = a(x + b / (2a))^2 + (c − b^2 / (4a))',
          note: 'Why: Factor out a from the x terms first so the square (x + p)^2 shifts the parabola horizontally by −p and vertically by q.',
          example: '2x² − 12x + 23 (a = 2, b = −12, c = 23): 2(x − 12/4)² + (23 − 144/8) = 2(x − 3)² + 5.',
        },
        {
          label: 'Vertex (turning point) & symmetry · Must Memorize',
          expr: 'Vertex = (−p, q)  and  line of symmetry: x = −p',
          note: 'Why: Since (x + p)^2 ≥ 0 for all real x, the vertex gives a global minimum if a > 0 or a global maximum if a < 0.',
          example: 'For 2(x − 3)² + 5: p = −3, q = 5 ⇒ minimum vertex (3, 5) and symmetry line x = 3.',
        },
      ],
      points: [
        'Worked Example: Express 2x^2 − 12x + 23 in the form a(x − p)^2 + q and state its minimum value.\nStep 1: Factor out 2 from the first two terms → 2(x^2 − 6x) + 23.\nStep 2: Complete the square inside → 2[(x − 3)^2 − 9] + 23 = 2(x − 3)^2 − 18 + 23.\nFinal Answer: 2(x − 3)^2 + 5; minimum value is 5 when x = 3 (vertex (3, 5)).',
        'Examiner Trap: Always multiply the subtracted constant (−p^2) by the leading factor a before combining it with c!',
      ],
    },
    {
      code: '1.1b',
      title: 'Discriminant, inequalities, simultaneous & disguised quadratics',
      intuition:
        'Before solving a quadratic or finding where a line meets a curve, you only need to look inside the square root of the quadratic formula. That single number tells you whether the graph crosses twice, kisses at one tangent point, or misses completely.',
      summary:
        'The discriminant b^2 − 4ac classifies real roots and line–curve intersections. Always pair algebraic roots with a quick parabola sketch for quadratic inequalities.',
      equations: [
        {
          label: 'Quadratic formula · Given in MF19',
          expr: 'x = (−b ± √(b^2 − 4ac)) / (2a)',
          note: 'Why: Directly extracts both x-intercepts from the completed-square form whenever factorisation is not obvious.',
          example: '2x² − 5x + 2 = 0 (a = 2, b = −5, c = 2): x = (5 ± √(25 − 16)) / 4 = (5 ± 3) / 4 ⇒ x = 2 or ½.',
        },
        {
          label: 'Discriminant conditions · Must Memorize',
          expr: 'Δ = b^2 − 4ac  (> 0: 2 distinct roots | = 0: repeated root | < 0: 0 real roots)',
          note: 'Why: Determines whether the parabola crosses, touches tangentially, or sits strictly away from the x-axis.',
          example: '2x² − 5x + 2: Δ = (−5)² − 4(2)(2) = 9 > 0 ⇒ 2 distinct real roots (2 and ½).',
        },
        {
          label: 'Real roots (possibly equal) · Must Memorize',
          expr: 'b^2 − 4ac ≥ 0',
          note: 'Why: Combines two distinct real intersections (> 0) and tangent contact (= 0) when a question says "has real roots" or "meets".',
          example: 'x² − 4x + 4 = 0: Δ = (−4)² − 4(1)(4) = 0 ≥ 0 ⇒ repeated real root x = 2.',
        },
      ],
      table: {
        caption: 'Quadratic inequality regions for a(x − α)(x − β) with a > 0 and α < β',
        headers: ['Inequality', 'Parabola visual region', 'Solution set'],
        rows: [
          ['(x − α)(x − β) < 0', 'Curve lies BELOW x-axis (between the roots)', 'α < x < β (single interval)'],
          ['(x − α)(x − β) > 0', 'Curve lies ABOVE x-axis (outer tails)', 'x < α  or  x > β (two separate regions)'],
          ['(x − α)(x − β) ≤ 0', 'Below or touching x-axis at roots', 'α ≤ x ≤ β'],
        ],
      },
      points: [
        'Worked Example (Disguised quadratic & inequality): Solve x^4 − 5x^2 + 4 > 0.\nStep 1: Let u = x^2 (note u ≥ 0) → u^2 − 5u + 4 = (u − 1)(u − 4) > 0.\nStep 2: From parabola in u, u < 1 or u > 4, so x^2 < 1 or x^2 > 4.\nFinal Answer: −1 < x < 1  or  x < −2  or  x > 2.',
        'Worked Example (Simultaneous line & curve): Find k if y = x + k is tangent to x^2 + y^2 = 8.\nStep 1: Substitute y = x + k → x^2 + (x + k)^2 = 8 → 2x^2 + 2kx + (k^2 − 8) = 0.\nStep 2: Set discriminant = 0 → (2k)^2 − 4(2)(k^2 − 8) = 0 → −4k^2 + 64 = 0 → k^2 = 16.\nFinal Answer: k = 4  or  k = −4.',
        'Examiner Trap: Never write "1 < x < −2" — outer tails MUST be stated as two separate inequalities joined by "or". Also check disguised substitutions such as √x ≥ 0 or tan^2 x = 1 + tan x before accepting negative roots.',
      ],
      diagramIds: ['maths-quadratic-discriminant'],
    },
  ],

  '9709-1.2': [
    {
      code: '1.2a',
      title: 'Domain, range, composite & inverse functions',
      intuition:
        'Think of a function as a reliable machine: every allowed input produces one predictable output. You can only run the machine backwards (an inverse) if each output came from a single unique input, and chaining two machines only works when the first machine’s outputs fit inside the second machine’s allowed inputs.',
      summary:
        'A function maps each domain input to exactly one output. Only one-one functions possess an inverse f^{-1}, whose graph is the mirror image of f in y = x.',
      definitions: [
        {
          term: 'Function & one-one function',
          text: 'A rule assigning each x in the domain to a unique output f(x); it is one-one if every output corresponds to only one input (passes both vertical and horizontal line tests).',
          keywords: ['unique output', 'one-one', 'only one input', 'horizontal line'],
        },
        {
          term: 'Composite function gf',
          text: 'The combined mapping gf(x) = g(f(x)) applies f first and then g; it can only be formed when the range of f lies inside the domain of g.',
          keywords: ['range of f', 'domain of g', 'g(f(x))'],
        },
        {
          term: 'Inverse function f^{-1}',
          text: 'Reverses the mapping of a one-one function f so that ff^{-1}(x) = f^{-1}f(x) = x; its graph is the reflection of y = f(x) in the line y = x.',
          keywords: ['one-one function', 'reflection', 'line y = x'],
        },
      ],
      equations: [
        {
          label: 'Domain–range swap for inverse · Must Memorize',
          expr: 'Domain(f^{-1}) = Range(f)  and  Range(f^{-1}) = Domain(f)',
          note: 'Why: Reflecting (x, y) across y = x swaps x and y coordinates, turning outputs into allowed inputs.',
          example: 'f(x) = 2x + 3 for x ≥ 1 has Range [5, ∞), so f⁻¹(x) = (x − 3)/2 has Domain x ≥ 5 and Range ≥ 1.',
        },
        {
          label: 'Existence condition for gf · Must Memorize',
          expr: 'Range(f) ⊆ Domain(g)',
          note: 'Why: Every output produced by f must be a legal input accepted by g.',
          example: 'f(x) = x² + 1 (Range ≥ 1) and g(x) = √x (Domain ≥ 0): since [1, ∞) ⊆ [0, ∞), gf(x) = √(x² + 1) exists.',
        },
      ],
      points: [
        'Worked Example: Find f^{-1}(x) and its domain for f(x) = (2x + 3)^2 − 4 with x < −3 / 2.\nStep 1: Range of f: at x = −3 / 2, (2x + 3)^2 = 0, so for x < −3 / 2, f(x) > −4.\nStep 2: Write y = (2x + 3)^2 − 4 → 2x + 3 = ±√(y + 4). Since x < −3 / 2, 2x + 3 < 0, choose the minus sign.\nStep 3: x = (−3 − √(y + 4)) / 2.\nFinal Answer: f^{-1}(x) = (−3 − √(x + 4)) / 2 for x > −4.',
        'Examiner Trap: Always state the domain of f^{-1}(x) explicitly, and check the original domain of f before picking + or − in front of a square root!',
      ],
      diagramIds: ['maths-functions-inverse'],
    },
    {
      code: '1.2b',
      title: 'Graph transformations & combinations',
      intuition:
        'Changes written outside the function brackets behave honestly — they shift or stretch the graph vertically just as you expect. Changes written inside the brackets act in reverse horizontally because you have to compensate for them before reaching the original input value.',
      summary:
        'Algebraic changes outside f(...) alter y-coordinates directly; changes inside f(...) affect x-coordinates in the inverse direction.',
      table: {
        caption: 'Four core graph transformations of y = f(x)',
        headers: ['Equation', 'Geometric transformation', 'Effect on point (x, y)'],
        rows: [
          ['y = f(x) + a', 'Translation parallel to y-axis by vector (0, a)', '(x, y + a)'],
          ['y = f(x + a)', 'Translation parallel to x-axis by vector (−a, 0)', '(x − a, y)'],
          ['y = a f(x)', 'Stretch parallel to y-axis, scale factor a (a = −1 reflects in x-axis)', '(x, a y)'],
          ['y = f(a x)', 'Stretch parallel to x-axis, scale factor 1 / a (a = −1 reflects in y-axis)', '(x / a, y)'],
        ],
      },
      points: [
        'Worked Example: Describe the sequence transforming y = x^2 into y = 3(x − 2)^2 + 1.\nStep 1: Replace x by (x − 2) → translation by (+2, 0).\nStep 2: Multiply by 3 → vertical stretch parallel to y-axis, scale factor 3.\nStep 3: Add 1 → translation by (0, +1).\nFinal Answer: Translation (+2, 0), vertical stretch scale factor 3, then translation (0, +1).',
        'Examiner Trap: For horizontal combinations like f(2x − 6), translate by (+6, 0) FIRST and stretch by scale factor 1 / 2 SECOND — or factor as f(2(x − 3)) so stretch factor 1 / 2 then shift (+3, 0) gives the same result.',
      ],
      diagramIds: ['maths-functions-transforms'],
    },
  ],

  '9709-1.3': [
    {
      code: '1.3a',
      title: 'Straight lines, gradients & perpendicular bisectors',
      intuition:
        'A straight line is completely pinned down by its steepness and one anchor point on it. Turning a slope triangle by a right angle swaps its horizontal and vertical sides and flips one sign, which is why perpendicular gradients always multiply to −1.',
      summary:
        'Two non-vertical lines are parallel when gradients match and perpendicular when their gradient product equals −1.',
      equations: [
        {
          label: 'Gradient, midpoint & distance · Must Memorize',
          expr: 'm = (y_2 − y_1) / (x_2 − x_1) ,  M = ((x_1 + x_2) / 2, (y_1 + y_2) / 2) ,  d = √((x_2 − x_1)^2 + (y_2 − y_1)^2)',
          note: 'Why: Applies Pythagoras and coordinate averaging directly to the right triangle between (x_1, y_1) and (x_2, y_2).',
          example: 'A(1, 3), B(5, −5): m = (−5 − 3)/(5 − 1) = −2, M = (3, −1), d = √(4² + (−8)²) = √80 = 4√5.',
        },
        {
          label: 'Point–gradient line form · Must Memorize',
          expr: 'y − y_1 = m(x − x_1)',
          note: 'Why: Enforces rise / run = m from a fixed anchor point (x_1, y_1) to any general point (x, y) on the line.',
          example: 'Through (3, −1) with m = ½: y − (−1) = ½(x − 3) ⇒ x − 2y − 5 = 0.',
        },
        {
          label: 'Perpendicular condition · Must Memorize',
          expr: 'm_1 m_2 = −1',
          note: 'Why: Rotating a slope triangle (dx, dy) by 90° turns it into (−dy, dx), inverting and negating the gradient.',
          example: 'AB has gradient m₁ = −2 ⇒ perpendicular bisector has m₂ = −1/(−2) = ½ (check: −2 × ½ = −1).',
        },
      ],
      points: [
        'Worked Example: Find the perpendicular bisector of A(1, 3) and B(5, −5) in the form ax + by + c = 0.\nStep 1: Midpoint M = ((1 + 5)/2, (3 − 5)/2) = (3, −1).\nStep 2: m_{AB} = (−5 − 3) / (5 − 1) = −2, so perpendicular gradient m_2 = 1 / 2.\nStep 3: y − (−1) = (1 / 2)(x − 3) → 2y + 2 = x − 3.\nFinal Answer: x − 2y − 5 = 0.',
        'Examiner Trap: Check whether the question asks for integer coefficients ax + by + c = 0 or y = mx + c before rounding or leaving fractions.',
      ],
    },
    {
      code: '1.3b',
      title: 'Circle equations, tangents & line–circle intersections',
      intuition:
        'A circle equation is just Pythagoras’ theorem dressed up for every point that stays the exact same distance from a chosen centre. Classic circle rules — like a tangent meeting its radius at 90° — let you solve geometric problems quickly without calculus.',
      summary:
        'A circle is the locus of points at fixed distance r from centre (a, b). Circle geometry theorems simplify tangent and chord equations cleanly.',
      equations: [
        {
          label: 'Standard centre–radius form · Must Memorize',
          expr: '(x − a)^2 + (y − b)^2 = r^2',
          note: 'Why: Pythagoras equates squared distance from centre (a, b) to (x, y) with r^2.',
          example: 'Centre (2, 3), radius 5: (x − 2)² + (y − 3)² = 25 (check point (6, 6): 4² + 3² = 25).',
        },
        {
          label: 'Expanded circle form · Must Memorize',
          expr: 'x^2 + y^2 + 2gx + 2fy + c = 0  with  Centre = (−g, −f)  and  r = √(g^2 + f^2 − c)',
          note: 'Why: Completing the square on x^2 + 2gx and y^2 + 2fy shifts centre to (−g, −f) and leaves g^2 + f^2 − c as r^2.',
          example: 'x² + y² − 4x − 6y − 12 = 0: g = −2, f = −3, c = −12 ⇒ Centre (2, 3), r = √(4 + 9 + 12) = 5.',
        },
      ],
      points: [
        'Key geometric shortcuts for lines & circles (no implicit differentiation needed): (1) Radius to point of contact is perpendicular to the tangent (m_{tangent} = −1 / m_{radius}). (2) Angle in a semicircle is 90° (if AB is a diameter, AP ⊥ BP). (3) The perpendicular from the centre to any chord bisects the chord.',
        'Worked Example: Find centre, radius, and tangent equation at P(5, 6) on x^2 + y^2 − 4x − 6y − 12 = 0.\nStep 1: Complete square → (x − 2)^2 − 4 + (y − 3)^2 − 9 − 12 = 0 → (x − 2)^2 + (y − 3)^2 = 25, so C(2, 3), r = 5.\nStep 2: Radius gradient m_C = (6 − 3) / (5 − 2) = 1 → tangent gradient m_T = −1.\nStep 3: y − 6 = −1(x − 5).\nFinal Answer: Centre (2, 3), r = 5; tangent is x + y = 11.',
        'Examiner Trap: If the expanded circle starts with kx^2 + ky^2 + ... (k ≠ 1), ALWAYS divide every term by k first before reading (−g, −f) or completing the square!',
      ],
      diagramIds: ['maths-coordinate-circle'],
    },
  ],

  '9709-1.4': [
    {
      code: '1.4',
      title: 'Radians, arc length, sector & segment area',
      intuition:
        'Degrees are an arbitrary human division of a circle into 360 slices, whereas radians measure angle naturally by asking how many radius-lengths wrap around the curved arc. That natural unit strips away messy π/180 factors from every arc, sector, and calculus formula.',
      summary:
        'One radian is the angle subtended at the centre by an arc equal in length to the radius. Measuring θ in radians collapses arc and sector formulae into simple ratios.',
      definitions: [
        {
          term: 'Radian',
          text: 'The angle subtended at the centre of a circle by an arc whose length equals the radius r of the circle.',
          keywords: ['subtended at the centre', 'arc', 'equals the radius'],
        },
      ],
      equations: [
        {
          label: 'Degree–radian conversion · Must Memorize',
          expr: 'π rad = 180°  and  θ (rad) = θ° × π / 180',
          note: 'Why: A full circle circumference 2πr contains 2π radii, so 2π rad equals 360°.',
          example: '60° in radians: 60 × π / 180 = π / 3 rad (≈ 1.05 rad).',
        },
        {
          label: 'Arc length & sector area · Given in MF19',
          expr: 's = rθ  and  A_{sector} = r^2 θ / 2  (θ in radians)',
          note: 'Why: A sector is a fraction θ / (2π) of the full circumference 2πr and full area πr^2; the 2π cancels out.',
          example: 'r = 8 cm, θ = 1.2 rad: s = 8 × 1.2 = 9.6 cm; A = ½ × 8² × 1.2 = 38.4 cm².',
        },
        {
          label: 'Triangle & circular segment area · Must Memorize',
          expr: 'A_{triangle} = a b sin C / 2  and  A_{segment} = r^2(θ − sin θ) / 2',
          note: 'Why: Subtracting the isosceles triangle r^2 sin θ / 2 from sector area r^2 θ / 2 leaves the curved segment.',
          example: 'r = 8 cm, θ = 1.2 rad: A_seg = ½ × 8² × (1.2 − sin 1.2) = 32 × 0.2680 ≈ 8.57 cm².',
        },
      ],
      points: [
        'Worked Example: A chord AB in a circle of radius 8 cm subtends an angle of 1.2 radians at O. Find the perimeter and area of the minor segment.\nStep 1: Arc AB = rθ = 8 × 1.2 = 9.6 cm.\nStep 2: Chord AB by cosine rule (or 2r sin(θ / 2)) = 2 × 8 × sin(0.6) = 9.034 cm → Perimeter = 9.6 + 9.034 = 18.6 cm (3 s.f.).\nStep 3: Segment area = (1 / 2) × 8^2 × (1.2 − sin 1.2) = 32 × (1.2 − 0.93204) = 8.575 cm^2.\nFinal Answer: Perimeter = 18.6 cm, Area = 8.57 cm^2 (3 s.f.).',
        'Examiner Trap: Switch your calculator to RAD mode before computing sin θ or cos θ in circular measure questions, and avoid premature rounding until the final 3 s.f. step.',
      ],
      diagramIds: ['maths-circular-measure'],
    },
  ],

  '9709-1.5': [
    {
      code: '1.5a',
      title: 'Exact values, trig graphs & principal inverse values',
      intuition:
        'As a point rides around a circle, its height traces a sine wave and its sideways position traces a cosine wave forever. To define an inverse function, we have to chop off one clean, non-repeating window of angles so every ratio points back to just one answer.',
      summary:
        'Periodic waves repeat every 2π (sin, cos) or π (tan). Restricting domains yields the standard principal value ranges of sin^{-1}, cos^{-1}, and tan^{-1}.',
      table: {
        caption: 'Exact trigonometric values (Must Memorize) & MF19 principal value ranges',
        headers: ['Angle θ', 'sin θ', 'cos θ', 'tan θ'],
        rows: [
          ['0° (0)', '0', '1', '0'],
          ['30° (π/6)', '1 / 2', '√3 / 2', '1 / √3'],
          ['45° (π/4)', '1 / √2', '1 / √2', '1'],
          ['60° (π/3)', '√3 / 2', '1 / 2', '√3'],
          ['90° (π/2)', '1', '0', 'undefined'],
        ],
      },
      equations: [
        {
          label: 'Principal values (range of inverses) · Given in MF19',
          expr: '−π / 2 ≤ sin^{-1} x ≤ π / 2 ,  0 ≤ cos^{-1} x ≤ π ,  −π / 2 < tan^{-1} x < π / 2',
          note: 'Why: Each domain slice makes sin, cos, and tan strictly one-one over [−1, 1] or ℝ so the inverse is unique.',
          example: 'sin⁻¹(½) = π/6 (in [−π/2, π/2]), cos⁻¹(−½) = 2π/3 (in [0, π]), tan⁻¹(1) = π/4.',
        },
        {
          label: 'Amplitude & period transforms · Must Memorize',
          expr: 'y = A sin(kx + c) + d  has  amplitude |A| ,  period = 2π / k ,  mean line y = d',
          note: 'Why: Vertical stretch scales height by |A|, while horizontal stretch by 1 / k compresses the wave period k times.',
          example: 'y = 3 sin(2x) + 1: amplitude 3, period = 2π / 2 = π, mean line y = 1.',
        },
      ],
      points: [
        'Worked Example: Evaluate cos 150° and sin(3π / 4) exactly.\nStep 1: 150° is in Quadrant II (cos negative), reference angle 180° − 150° = 30° → cos 150° = −cos 30° = −√3 / 2.\nStep 2: 3π / 4 is in Quadrant II (sin positive), reference angle π − 3π / 4 = π / 4 → sin(3π / 4) = sin(π / 4) = 1 / √2.',
        'Examiner Trap: Note tan x has vertical asymptotes where cos x = 0 (at ±90°, ±270° or ±π / 2, ±3π / 2) and period π (180°), NOT 2π.',
      ],
      diagramIds: ['maths-trig-cast-unit', 'maths-trig-graphs'],
    },
    {
      code: '1.5b',
      title: 'Trigonometric identities & solving equations in intervals',
      intuition:
        'An equation mixing sin and cos is like having two different unknowns until an identity rewrites both in terms of the same wave. Once you find one acute reference angle, the repeating symmetry of the circle reveals every other matching angle in the target interval.',
      summary:
        'Convert mixed trig terms into a single trig ratio using Pythagorean and quotient identities, then find ALL angles inside the scaled interval using the basic acute angle and CAST.',
      equations: [
        {
          label: 'Fundamental trig identities · Given in MF19',
          expr: 'tan θ ≡ sin θ / cos θ  and  sin^2 θ + cos^2 θ ≡ 1',
          note: 'Why: On the unit circle (cos θ, sin θ), slope is y / x and radius satisfies x^2 + y^2 = 1.',
          example: 'At θ = π/6: tan(π/6) = (½) / (√3/2) = 1/√3, and (½)² + (√3/2)² = ¼ + ¾ = 1.',
        },
      ],
      points: [
        'Worked Example: Solve 3 sin^2 θ − 5 cos θ − 1 = 0 for 0° ≤ θ ≤ 360°.\nStep 1: Replace sin^2 θ = 1 − cos^2 θ → 3(1 − cos^2 θ) − 5 cos θ − 1 = 0 → 3 cos^2 θ + 5 cos θ − 2 = 0.\nStep 2: Factorise → (3 cos θ − 1)(cos θ + 2) = 0 → cos θ = 1 / 3 (reject cos θ = −2 since −1 ≤ cos θ ≤ 1).\nStep 3: Reference angle α = cos^{-1}(1 / 3) = 70.53°. Cosine is positive in Q1 and Q4 → θ = 70.5° or 360° − 70.53° = 289.5°.\nFinal Answer: θ = 70.5°, 289.5° (to 1 d.p. for degrees per CAIE 9709).',
        'Worked Example (Scaled interval): Solve 3 sin 2x + 1 = 0 for −π < x < π.\nStep 1: Scale interval FIRST: −2π < 2x < 2π.\nStep 2: sin 2x = −1 / 3 → basic acute angle α = sin^{-1}(1 / 3) = 0.3398 rad.\nStep 3: Sin is negative in Q3 & Q4 → 2x = −π + 0.3398, −0.3398, π + 0.3398, 2π − 0.3398.\nFinal Answer: x = −1.40, −0.170, 1.74, 2.97 rad (3 s.f.).',
        'Examiner Trap: Always scale the interval to match the inner expression (e.g. 2x or θ − 30°) BEFORE adding/subtracting multiples of 360° or 2π; otherwise you drop half the valid roots! Report degrees to 1 d.p. and non-exact radians to 3 s.f.',
      ],
    },
  ],

  '9709-1.6': [
    {
      code: '1.6a',
      title: 'Binomial expansion for positive integer n',
      intuition:
        'Multiplying out (a + b)ⁿ by hand means choosing either a or b from each of n identical brackets. Counting combinations with nCr gives the exact coefficient of every term immediately without expanding everything.',
      summary:
        'Expanding (a + b)^n uses binomial coefficients nCr to count how many ways r copies of b and (n − r) copies of a are chosen.',
      equations: [
        {
          label: 'Binomial theorem (positive integer n) · Given in MF19',
          expr: '(a + b)^n = a^n + C(n, 1) a^{n−1} b + C(n, 2) a^{n−2} b^2 + ... + b^n',
          note: 'Why: Expanding n identical brackets picks b from r brackets and a from the remaining n − r brackets in nCr ways.',
          example: 'In (2 − 3x)⁵, the x² term (r = 2) is C(5, 2) × 2³ × (−3x)² = 10 × 8 × 9x² = 720x².',
        },
        {
          label: 'Binomial coefficient · Given in MF19',
          expr: 'C(n, r) = n! / (r!(n − r)!)',
          note: 'Why: Counts combinations of size r from n distinct brackets without caring about order.',
          example: 'C(5, 2) = 5! / (2! × 3!) = 120 / (2 × 6) = 10.',
        },
      ],
      points: [
        'Worked Example: Find the coefficient of x^2 in (2 − 3x)^5.\nStep 1: General term T_{r+1} = C(5, r) × 2^{5−r} × (−3x)^r.\nStep 2: Set r = 2 → C(5, 2) × 2^3 × (−3)^2 x^2 = 10 × 8 × 9 x^2.\nFinal Answer: Coefficient of x^2 is 720.',
        'Examiner Trap: Always wrap negative or fractional second terms in brackets, e.g. (−3x)^r or (k / x)^r, so signs and powers apply to BOTH coefficient and variable!',
      ],
    },
    {
      code: '1.6b',
      title: 'Arithmetic & geometric progressions, and sum to infinity',
      intuition:
        'An arithmetic sequence climbs in equal footsteps, so its average value is simply halfway between its first and last term. A geometric sequence scales by the same multiplier each step, so infinitely many shrinking terms can still add up to a single finite total.',
      summary:
        'APs grow linearly by adding common difference d; GPs grow exponentially by multiplying by common ratio r, converging to a finite sum only when |r| < 1.',
      equations: [
        {
          label: 'Arithmetic progression (AP) · Given in MF19',
          expr: 'u_n = a + (n − 1)d  and  S_n = n(a + l) / 2 = n{2a + (n − 1)d} / 2',
          note: 'Why: Average of first and last term (a + l) / 2 multiplied by n terms gives the total sum.',
          example: 'a = 3, d = 4, n = 5: u₅ = 3 + 4(4) = 19, and S₅ = 5(3 + 19) / 2 = 55.',
        },
        {
          label: 'Geometric progression (GP) · Given in MF19',
          expr: 'u_n = a r^{n−1} ,  S_n = a(1 − r^n) / (1 − r)  (r ≠ 1) ,  S_{∞} = a / (1 − r)  (|r| < 1)',
          note: 'Why: As n → ∞ with |r| < 1, r^n → 0, leaving a / (1 − r).',
          example: 'a = 24, r = ½: u₂ = 12, S₄ = 24(1 − 1/16) / (1 − ½) = 45, S_{∞} = 24 / (1 − ½) = 48.',
        },
        {
          label: 'Three consecutive terms test · Must Memorize',
          expr: 'AP: 2b = a + c  |  GP: b^2 = a c',
          note: 'Why: Equates consecutive differences (b − a = c − b) for AP and consecutive ratios (b / a = c / b) for GP.',
          example: 'AP: 3, 7, 11 ⇒ 2(7) = 3 + 11 = 14. GP: 2, 6, 18 ⇒ 6² = 2 × 18 = 36.',
        },
      ],
      points: [
        'Worked Example: The 2nd term of a GP is 12 and its sum to infinity is 48. Find possible values of r and a.\nStep 1: ar = 12 and a / (1 − r) = 48 → a = 48(1 − r).\nStep 2: 48r(1 − r) = 12 → 4r − 4r^2 = 1 → (2r − 1)^2 = 0 → r = 1 / 2 (valid since |1 / 2| < 1).\nFinal Answer: r = 1 / 2, a = 24.',
        'Examiner Trap: Never claim a GP has a sum to infinity without checking and stating |r| < 1. Also note u_n = S_n − S_{n−1} connects sum formulae directly to the nth term.',
      ],
      diagramIds: ['maths-series-ap-gp'],
    },
  ],

  '9709-1.7': [
    {
      code: '1.7a',
      title: 'Chord limit intuition, power rule & chain rule',
      intuition:
        'If you zoom in close enough on a smooth curve, it looks just like a straight line whose slope tells you the exact instantaneous rate of change. For nested functions, the chain rule simply multiplies how fast the outer function responds by how fast the inner layer is moving.',
      summary:
        'The derivative at x is the limiting gradient of secant chords as step size h → 0. Differentiating composite functions multiplies the outer derivative by the inner derivative.',
      equations: [
        {
          label: 'Limit of chord gradient · Must Memorize',
          expr: 'f\'(x) = lim_{h → 0} (f(x + h) − f(x)) / h',
          note: 'Why: Moving a second point (x + h, f(x + h)) arbitrarily close to (x, f(x)) aligns the secant chord with the tangent.',
          example: 'For f(x) = x² at x = 2: ((2 + h)² − 4) / h = (4h + h²) / h = 4 + h → 4 as h → 0.',
        },
        {
          label: 'Power rule (rational n) · Given in MF19',
          expr: 'd/dx (x^n) = n x^{n−1}',
          note: 'Why: Holds for positive, negative, and fractional exponents after rewriting roots/reciprocals in index form.',
          example: 'd/dx (x³) = 3x²; at x = 2, the curve gradient is 3(2)² = 12.',
        },
        {
          label: 'Chain rule (composite functions) · Must Memorize',
          expr: 'dy/dx = (dy/du)(du/dx)  ⇒  d/dx (u^n) = n u^{n−1} (du/dx)',
          note: 'Why: Rates of change multiply across linked variables: how fast y changes with u times how fast u changes with x.',
          example: 'y = (2x³ + 5)^{1/2}: dy/dx = ½(2x³ + 5)^{−1/2} × 6x² = 3x² / √(2x³ + 5).',
        },
      ],
      points: [
        'Worked Example: Differentiate y = √(2x^3 + 5) with respect to x.\nStep 1: Write in index form: y = (2x^3 + 5)^{1/2}.\nStep 2: Apply chain rule: dy/dx = (1 / 2)(2x^3 + 5)^{−1/2} × 6x^2.\nFinal Answer: dy/dx = 3x^2 / √(2x^3 + 5).',
        'Examiner Trap: Never leave terms as 1 / √x or √(x^3) before differentiating—rewrite every root and denominator as a rational power first, and never forget the inner factor du/dx!',
      ],
    },
    {
      code: '1.7b',
      title: 'Tangents, normals, stationary points & connected rates',
      intuition:
        'A curve flattens out momentarily at every peak or valley, so setting its gradient to zero catches every turning point. Checking the second derivative then reveals whether the slope is bending upward like a bowl (minimum) or downward like an arch (maximum).',
      summary:
        'The sign of dy/dx determines whether a curve rises or falls, while dy/dx = 0 locates stationary points whose concavity is tested by d^2y/dx^2.',
      equations: [
        {
          label: 'Tangent & normal gradients · Must Memorize',
          expr: 'm_T = f\'(x_0)  and  m_N = −1 / m_T',
          note: 'Why: The normal at a point is perpendicular to the tangent, so their gradient product is −1.',
          example: 'For y = x² at x₀ = 2: m_T = 2(2) = 4 and normal gradient m_N = −¼.',
        },
        {
          label: 'Stationary point test · Must Memorize',
          expr: 'dy/dx = 0  ⇒  d^2y/dx^2 > 0 (minimum) ,  d^2y/dx^2 < 0 (maximum)',
          note: 'Why: Positive d^2y/dx^2 means gradient increases from negative through 0 to positive (valley/minimum).',
          example: 'y = x² − 6x + 5: dy/dx = 2x − 6 = 0 ⇒ x = 3; d²y/dx² = 2 > 0 ⇒ minimum at (3, −4).',
        },
        {
          label: 'Connected rates of change · Must Memorize',
          expr: 'dy/dt = (dy/dx) × (dx/dt)',
          note: 'Why: Converts a known time rate dx/dt into dy/dt via the geometric gradient dy/dx.',
          example: 'A = πr², r = 5 cm, dr/dt = 0.4 cm s⁻¹: dA/dt = 2π(5)(0.4) = 4π ≈ 12.6 cm² s⁻¹.',
        },
      ],
      points: [
        'Increasing vs decreasing intervals: f is increasing when f\'(x) > 0 (or ≥ 0) and decreasing when f\'(x) < 0 (or ≤ 0).',
        'Worked Example (Connected rate): A circle’s radius grows at dr/dt = 0.4 cm s^{−1}. Find dA/dt when r = 5 cm.\nStep 1: A = π r^2 ⇒ dA/dr = 2π r.\nStep 2: dA/dt = (dA/dr)(dr/dt) = 2π(5)(0.4).\nFinal Answer: dA/dt = 4π ≈ 12.6 cm^2 s^{−1} (3 s.f.).',
        'Examiner Trap: After computing d^2y/dx^2 at a stationary point, ALWAYS state the value/sign AND explicit conclusion (e.g. "d^2y/dx^2 = −6 < 0, therefore maximum point"). Points of inflexion are NOT tested in Paper 1.',
      ],
      diagramIds: ['maths-diff-tangent-stat'],
    },
  ],

  '9709-1.8': [
    {
      code: '1.8a',
      title: 'Indefinite integration, reverse chain rule & +c',
      intuition:
        'Integration asks the reverse question to differentiation: which function’s slope gives the formula in front of you? Because shifting any curve up or down does not change its slope, you must always leave room for an unknown constant + c until a known point locks it in.',
      summary:
        'Integration reverses differentiation. Always divide by both the new power and the inner coefficient a when integrating linear composites (ax + b)^n.',
      equations: [
        {
          label: 'Power integral · Given in MF19',
          expr: '∫ x^n dx = x^{n+1} / (n + 1) + c  (n ≠ −1)',
          note: 'Why: Differentiating x^{n+1} / (n + 1) brings down (n + 1) to cancel the denominator and lowers the power to n.',
          example: '∫ x³ dx = x⁴ / 4 + c (check: d/dx(x⁴ / 4) = x³).',
        },
        {
          label: 'Reverse chain rule · Must Memorize',
          expr: '∫ (ax + b)^n dx = (ax + b)^{n+1} / (a(n + 1)) + c  (n ≠ −1)',
          note: 'Why: Dividing by a cancels the inner derivative factor produced when differentiating back.',
          example: '∫ (2x + 1)^{1/2} dx = (2x + 1)^{3/2} / (2 × 3/2) + c = (2x + 1)^{3/2} / 3 + c.',
        },
      ],
      points: [
        'Worked Example: A curve passes through (1, −2) and has dy/dx = √(2x + 1). Find y.\nStep 1: Integrate via reverse chain rule → y = ∫ (2x + 1)^{1/2} dx = (2x + 1)^{3/2} / (2 × 3/2) + c = (2x + 1)^{3/2} / 3 + c.\nStep 2: Substitute (1, −2) → −2 = 3^{3/2} / 3 + c = √3 + c ⇒ c = −2 − √3.\nFinal Answer: y = (2x + 1)^{3/2} / 3 − 2 − √3.',
        'Examiner Trap: Never forget "+ c" during indefinite integration; if finding a curve equation, you lose the accuracy mark if you omit substituting the given point to solve for c.',
      ],
    },
    {
      code: '1.8b',
      title: 'Definite & improper integrals, areas & volumes of revolution',
      intuition:
        'Definite integration slices a curved region into infinitely many paper-thin strips and adds them up cleanly. If you spin those strips around an axis, each strip sweeps out a circular coin of volume π × radius² × thickness, giving the exact volume of the 3D solid.',
      summary:
        'Definite integration measures signed area and, when squaring and multiplying by π, stacks infinitesimal circular discs to compute solids of revolution.',
      equations: [
        {
          label: 'Area between two curves · Must Memorize',
          expr: 'Area = ∫ (y_{upper} − y_{lower}) dx  (from x = a to b)',
          note: 'Why: Sums vertical strips of height (y_{upper} − y_{lower}) and width dx from intersection x = a to x = b.',
          example: 'Between y = 4 and y = x² (x from −2 to 2): [4x − x³/3] from −2 to 2 = 32 / 3.',
        },
        {
          label: 'Volume about x-axis · Must Memorize',
          expr: 'V_x = π ∫ y^2 dx  (from x = a to b)',
          note: 'Why: Each thin disc perpendicular to the x-axis has radius y, face area πy^2, and thickness dx.',
          example: 'Rotate y = x (x from 0 to 3) about x-axis: π ∫ x² dx = π [x³/3]₀³ = 9π.',
        },
        {
          label: 'Volume about y-axis · Must Memorize',
          expr: 'V_y = π ∫ x^2 dy  (from y = c to d)',
          note: 'Why: Discs stacked vertically along the y-axis have horizontal radius x, area πx^2, and thickness dy between y-limits.',
          example: 'Rotate y = x² (x² = y, y from 0 to 4) about y-axis: π ∫ y dy = π [y²/2]₀⁴ = 8π.',
        },
        {
          label: 'Annular (washer) volume between curves · Must Memorize',
          expr: 'V_x = π ∫ ((y_{outer})^2 − (y_{inner})^2) dx  (from x = a to b)',
          note: 'Why: Subtract inner cylinder/solid volume from outer solid volume — NEVER square (y_{outer} − y_{inner})!',
          example: 'y = 9 − x² above y = 5 (x from −2 to 2): 2π ∫ (56 − 18x² + x⁴) dx (0 to 2) = 704π / 5.',
        },
      ],
      points: [
        'Simple improper integrals: if a limit is 0 (causing division by 0, e.g. ∫ x^{−1/2} dx from 0 to 1) or ∞ (e.g. ∫ x^{−2} dx from 1 to ∞), replace the problem limit with a variable t, integrate, then evaluate the limit as t → 0^+ or t → ∞.',
        'Worked Example (Volume between curve & line): Rotate the region between y = 9 − x^2 and y = 5 about the x-axis.\nStep 1: Intersections: 9 − x^2 = 5 ⇒ x = ±2.\nStep 2: V = π ∫ [(9 − x^2)^2 − 5^2] dx  (x from −2 to 2) = 2π ∫ (56 − 18x^2 + x^4) dx  (x from 0 to 2).\nStep 3: 2π [56x − 6x^3 + x^5 / 5] evaluated from 0 to 2 = 2π (112 − 48 + 32 / 5) = 2π (352 / 5).\nFinal Answer: V = 704π / 5.',
        'Examiner Trap: For volumes of revolution, forgetting π OR forgetting to square y collapses the opening M1 mark. Around the y-axis, convert limits to y-values and integrate x^2 dy!',
      ],
      diagramIds: ['maths-int-area-volume'],
    },
  ],
};
