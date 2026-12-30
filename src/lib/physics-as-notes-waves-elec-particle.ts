import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International AS Level Physics (9702) 2025–2027 Syllabus (Version 2)
 * Topics 7–11: Waves, Superposition, Electricity, D.C. circuits, and Particle physics.
 * Strictly AS Level only — zero A2 topics (12–25) included.
 */
export const PHYSICS_9702_AS_NOTES_WAVES_ELEC_PARTICLE: Record<string, SyllabusSubtopicNote[]> = {
  '9702-7': [
    {
      code: '7.1',
      title: 'Progressive waves',
      summary:
        'A progressive wave transfers energy from one place to another without transferring matter, as seen in ropes, springs, and ripple tanks.',
      definitions: [
        {
          term: 'Displacement (x) & Amplitude (x₀)',
          text: 'Displacement is the distance of a vibrating particle from its equilibrium (undisturbed) position in a given direction. Amplitude is the maximum displacement from the equilibrium position.',
          keywords: ['equilibrium', 'maximum displacement'],
        },
        {
          term: 'Wavelength (λ), Period (T) & Frequency (f)',
          text: 'Wavelength is the shortest distance between two adjacent points in phase. Period is the time taken for one complete oscillation. Frequency is the number of complete oscillations per unit time (f = 1/T).',
          keywords: ['adjacent points in phase', 'one complete oscillation', 'per unit time'],
        },
        {
          term: 'Phase difference (Δφ)',
          text: 'The fraction of a cycle between the oscillations of two points (or times), expressed in degrees (360° per cycle) or radians (2π rad per cycle).',
          keywords: ['fraction of a cycle', 'radians', 'degrees'],
        },
        {
          term: 'Intensity (I)',
          text: 'The wave power (rate of energy transfer) transmitted perpendicularly per unit cross-sectional area (I = P / A).',
          keywords: ['power', 'unit', 'area'],
        },
      ],
      equations: [
        { label: 'Wave equation', expr: 'v = f λ = λ / T', note: 'Derived: speed = distance (λ) / time (T)', example: 'f = 50 Hz, λ = 0.40 m (T = 0.020 s) ⇒ v = 50 × 0.40 = 20 m s⁻¹' },
        { label: 'Phase difference (path x / time t)', expr: 'Δφ = 2πx / λ = 2πt / T', note: 'Replace 2π with 360° for degrees', example: 'x = ¼λ ⇒ Δφ = 2π(¼) = π/2 rad (90°)' },
        { label: 'Intensity', expr: 'I = P / A  |  I ∝ x₀²', note: 'SI unit W m⁻²; doubling amplitude quadruples I', example: 'P = 20 W, A = 4.0 m² ⇒ I = 5.0 W m⁻²; doubling x₀ ⇒ I = 20 W m⁻²' },
        { label: 'CRO readings', expr: 'V₀ = (y-divs) × (y-gain)  |  T = (x-divs) × (time-base)', note: 'Then f = 1 / T', example: '3.0 divs × 2.0 V div⁻¹ ⇒ V₀ = 6.0 V; 4.0 divs × 5.0 ms div⁻¹ ⇒ T = 20 ms (f = 50 Hz)' },
      ],
      points: [
        'Derivation of v = fλ: in one period T, the wave advances a distance equal to one wavelength λ, so v = λ / T. Since f = 1 / T, v = fλ.',
        'Points in phase differ by Δφ = 0, 2π, 4π… (separation nλ). Points in antiphase differ by Δφ = π, 3π… (separation (n + ½)λ).',
        'For a spherical point source spreading uniformly with no absorption, A = 4πr² ⇒ I = P / (4πr²) ∝ 1/r² and amplitude x₀ ∝ 1/r.',
        'Always read peak-to-peak on a CRO carefully and divide by 2 for amplitude (peak value V₀)!',
      ],
      diagramIds: ['phys-wave-phase-cro'],
    },
    {
      code: '7.2',
      title: 'Transverse and longitudinal waves',
      table: {
        caption: 'Exact Cambridge comparison of transverse and longitudinal waves',
        headers: ['Feature', 'Transverse wave', 'Longitudinal wave'],
        rows: [
          ['Particle oscillation', 'Perpendicular to direction of wave propagation (energy transfer)', 'Parallel to direction of wave propagation (energy transfer)'],
          ['Features', 'Crests and troughs', 'Compressions (high pressure) and rarefactions (low pressure)'],
          ['Polarisation', 'CAN be polarised', 'CANNOT be polarised'],
          ['Examples', 'All electromagnetic waves, water waves, waves on a string', 'Sound waves, ultrasound, P-waves in springs'],
        ],
      },
      points: [
        'On a displacement–distance graph of a longitudinal wave, plot positive displacement to the RIGHT and negative to the LEFT: a compression occurs where the gradient goes from + to − (particles left pushed right, particles right pushed left).',
        'A rarefaction occurs where displacement crosses zero going from − to + (particles pulled away from the midpoint).',
      ],
    },
    {
      code: '7.3',
      title: 'Doppler effect for sound waves',
      summary:
        'When a source of sound waves moves relative to a stationary observer, the wavefronts are compressed ahead of the source (shorter λ, higher observed f) and stretched behind it (longer λ, lower observed f). (Stationary source + moving observer is NOT required.)',
      equations: [
        { label: 'Doppler shift (moving source)', expr: 'fₒ = fₛ v / (v ± vₛ)', note: 'Given on Data & Formulae sheet', example: 'fₛ = 500 Hz, v = 330 m s⁻¹, vₛ = 30 m s⁻¹ towards ⇒ fₒ = 500 × 330 / (330 − 30) = 550 Hz' },
      ],
      points: [
        'Sign rule: use MINUS (−) when the source moves TOWARDS the stationary observer (smaller denominator ⇒ higher observed frequency fₒ > fₛ).',
        'Use PLUS (+) when the source moves AWAY from the stationary observer (larger denominator ⇒ lower observed frequency fₒ < fₛ).',
        'Check units: v (speed of sound in medium) and vₛ (speed of source) must be in the same units (m s⁻¹); fₒ and fₛ in Hz.',
        'When a source passes a stationary observer at constant speed vₛ, fₒ drops abruptly from fₛv/(v − vₛ) to fₛv/(v + vₛ), passing through fₛ at closest approach.',
      ],
    },
    {
      code: '7.4',
      title: 'Electromagnetic spectrum',
      summary:
        'All electromagnetic waves are transverse waves consisting of oscillating electric and magnetic fields that travel through free space (vacuum) at the exact same speed c = 3.00 × 10⁸ m s⁻¹.',
      table: {
        caption: 'Principal regions of the EM spectrum (approximate free-space wavelengths)',
        headers: ['Region', 'Approximate λ in free space', 'Notes'],
        rows: [
          ['Radio waves', '> 10⁻¹ m (up to 10⁴ m+)', 'Longest λ, lowest f'],
          ['Microwaves', '10⁻³ m – 10⁻¹ m', 'Used in lab stationary wave / interference demos'],
          ['Infrared (IR)', '7 × 10⁻⁷ m – 10⁻³ m', 'Thermal radiation'],
          ['Visible light', '400 nm – 700 nm (4×10⁻⁷ – 7×10⁻⁷ m)', 'Red ≈ 700 nm, Violet ≈ 400 nm'],
          ['Ultraviolet (UV)', '10⁻⁸ m – 4 × 10⁻⁷ m', 'Shorter λ than violet'],
          ['X-rays', '10⁻¹³ m – 10⁻⁸ m', 'Overlaps shortest UV / longest γ'],
          ['Gamma (γ) rays', '< 10⁻¹⁰ m (down to 10⁻¹⁶ m)', 'Shortest λ, highest f'],
        ],
      },
      points: [
        'Remember the exact visible range required by the syllabus: 400 nm to 700 nm in free space.',
        'All EM waves obey c = fλ in vacuum; moving from vacuum into glass slows v and shortens λ while frequency f stays constant.',
      ],
      diagramIds: ['phys-em-spectrum'],
    },
    {
      code: '7.5',
      title: 'Polarisation',
      summary:
        'Polarisation restricts the oscillations of a transverse wave to a single plane containing the direction of wave propagation. Longitudinal waves (e.g. sound) cannot be polarised.',
      definitions: [
        {
          term: 'Plane-polarised wave',
          text: 'A transverse wave in which the oscillations occur in only one plane containing the direction of energy transfer (wave propagation).',
          keywords: ['transverse wave', 'one plane', 'direction'],
        },
      ],
      equations: [
        { label: 'Malus’s law (single analyser)', expr: 'I = I₀ cos²θ', note: 'θ = angle between plane of polarisation & transmission axis', example: 'I₀ = 80 W m⁻², θ = 60° ⇒ I = 80 × (0.5)² = 20 W m⁻²' },
        { label: 'Amplitude after analyser', expr: 'A = A₀ cos θ', note: 'Since I ∝ A² ⇒ I = I₀ cos²θ', example: 'A₀ = 10 cm, θ = 60° ⇒ A = 10 × 0.5 = 5.0 cm' },
      ],
      points: [
        'At θ = 0° or 180°, transmitted intensity is maximum (I = I₀). At θ = 90° (crossed polarisers), transmitted intensity is zero (I = 0).',
        'Series of polarising filters (2025–2027 update): apply Malus’s law step-by-step using the angle between EACH consecutive filter’s transmission axis! E.g. three filters at 0°, 45°, 90° give I₁ = I₀ cos²45° = 0.5 I₀, then I₂ = I₁ cos²45° = 0.25 I₀ (NOT zero!).',
        'Note syllabus boundary: calculating the effect of a polarising filter on an UNPOLARISED wave is NOT required in AS exams.',
      ],
      diagramIds: ['phys-polarisation-malus'],
    },
  ],

  '9702-8': [
    {
      code: '8.1',
      title: 'Stationary waves',
      definitions: [
        {
          term: 'Principle of superposition',
          text: 'When two or more waves meet (overlap) at a point, the resultant displacement at that point is the vector sum of the displacements of the individual waves.',
          keywords: ['meet', 'resultant displacement', 'vector sum'],
        },
        {
          term: 'Stationary (standing) wave',
          text: 'Formed by the superposition of two progressive waves of the same frequency, wavelength and amplitude travelling in opposite directions; energy is stored (not transferred along the wave).',
          keywords: ['two progressive waves', 'same frequency', 'opposite directions'],
        },
        {
          term: 'Node (N) & Antinode (A)',
          text: 'A node is a point of permanently zero amplitude (destructive interference). An antinode is a point of maximum amplitude (constructive interference).',
          keywords: ['zero amplitude', 'maximum amplitude'],
        },
      ],
      table: {
        caption: 'Progressive vs stationary waves (key exam distinctions)',
        headers: ['Property', 'Progressive wave', 'Stationary wave'],
        rows: [
          ['Energy transfer', 'Transfers energy along wave', 'No net energy transfer (stored)'],
          ['Amplitude', 'Same for all particles (no attenuation)', '0 at nodes, max at antinodes'],
          ['Phase difference', 'Δφ = 2πx / λ (varies continuously)', '0 in same loop; π across a node'],
          ['Node spacing', '—', 'Adjacent N–N = λ/2; A–A = λ/2; N–A = λ/4'],
        ],
      },
      points: [
        'Stretched string (length L, fixed ends): both ends are nodes. Fundamental f₀ has L = λ/2; harmonics occur at f₀, 2f₀, 3f₀… (L = nλ/2).',
        'Air column closed at one end (node at closed end, antinode at open end): fundamental has L = λ/4; ONLY odd harmonics occur (f₀, 3f₀, 5f₀…). End corrections are negligible at AS.',
        'Air column open at both ends (antinode at both ends): fundamental has L = λ/2; all harmonics occur (f₀, 2f₀, 3f₀…).',
        'Microwave demonstration: reflect microwaves off a metal sheet back towards the transmitter; move a microwave probe between them to locate alternating maxima (antinodes) and minima (nodes) spaced λ/2 apart.',
      ],
      diagramIds: ['phys-stationary-wave'],
    },
    {
      code: '8.2',
      title: 'Diffraction',
      definitions: [
        {
          term: 'Diffraction',
          text: 'The spreading of a wave as it passes through a gap (aperture) or past the edge of an obstacle into the geometric shadow.',
          keywords: ['spreading', 'gap', 'obstacle'],
        },
      ],
      points: [
        'Maximum diffraction occurs when the gap width a is approximately equal to the wavelength λ (a ≈ λ).',
        'When a ≫ λ, very little spreading occurs (wave travels mostly straight with slight curving only at edges).',
        'When a < λ, diffraction is strong but much less wave energy passes through the narrow gap.',
        'During diffraction in a ripple tank, wavelength λ, frequency f, and speed v all remain UNCHANGED (only direction and amplitude/energy density spread out).',
      ],
    },
    {
      code: '8.3',
      title: 'Interference',
      definitions: [
        {
          term: 'Coherence',
          text: 'Two wave sources are coherent if they maintain a constant phase difference (which also implies they have the same frequency).',
          keywords: ['constant phase difference'],
        },
        {
          term: 'Interference',
          text: 'The superposition of two or more coherent waves to produce a stable pattern of maxima (constructive) and minima (destructive).',
          keywords: ['superposition', 'coherent'],
        },
      ],
      equations: [
        { label: 'Constructive interference (in-phase sources)', expr: 'path difference = n λ', note: 'n = 0, 1, 2… (Δφ = 2nπ)', example: 'λ = 0.60 m, path difference = 1.80 m = 3λ (n = 3) ⇒ maximum' },
        { label: 'Destructive interference (in-phase sources)', expr: 'path difference = (n + ½) λ', note: 'n = 0, 1, 2… (Δφ = (2n + 1)π)', example: 'λ = 0.60 m, path difference = 1.50 m = 2.5λ (n = 2) ⇒ minimum' },
        { label: 'Young’s double-slit equation', expr: 'λ = a x / D', note: 'a = slit separation; x = fringe width; D = slit–screen dist.', example: 'a = 0.50 mm, x = 2.4 mm, D = 2.0 m ⇒ λ = (5.0 × 10⁻⁴ × 2.4 × 10⁻³) / 2.0 = 6.0 × 10⁻⁷ m' },
      ],
      points: [
        'Conditions for observable two-source interference fringes: (1) waves must be coherent (constant phase difference); (2) waves must overlap with the same type/polarisation; (3) amplitudes should be equal (or similar) so minima have zero (or very low) intensity for high contrast.',
        'Two-source experiments: water waves in a ripple tank (two dippers), sound waves (two loudspeakers driven by same signal generator), microwaves (two slits + receiver), and light (single slit or laser illuminating double slit so light is coherent).',
        'To reduce percentage uncertainty when measuring fringe separation x in Young’s double slit, measure across N bright fringes (e.g. 10 fringes, centre-to-centre) and divide by N.',
        'Increasing λ or D increases fringe width x; increasing slit separation a decreases x.',
      ],
    },
    {
      code: '8.4',
      title: 'The diffraction grating',
      equations: [
        { label: 'Grating equation', expr: 'd sin θ = n λ', note: 'n = order of maximum (0, 1, 2…)', example: 'd = 2.0 × 10⁻⁶ m, n = 1, λ = 500 nm ⇒ sin θ = 0.25 ⇒ θ = 14.5°' },
        { label: 'Line spacing d', expr: 'd = 1 / N  (or 10⁻³ m / lines per mm)', note: 'Convert lines per mm to metres!', example: '500 lines mm⁻¹ = 5.0 × 10⁵ m⁻¹ ⇒ d = 1 / (5.0 × 10⁵) = 2.0 × 10⁻⁶ m' },
      ],
      points: [
        'Advantages of a diffraction grating over a double slit: maxima are much sharper and brighter (far more slits reinforce at the exact angle θ), and angles θ are much larger, giving lower percentage uncertainty in measuring λ.',
        'Maximum observable order n_max: since sin θ ≤ 1, compute d / λ and round DOWN to the nearest integer (e.g. 3.82 ⇒ n_max = 3). Total number of bright maxima visible on a screen = 2n_max + 1 (includes central n = 0).',
        'Experimental determination of λ (no spectrometer structure required): shine a monochromatic laser normally onto a grating of known N lines per mm. Measure distance D from grating to screen and perpendicular distance y between the n = 0 and n = 1 (or between −n and +n, then halve for symmetry!) maxima. Use tan θ = y / D (do NOT assume sin θ ≈ tan θ for large angles!), then λ = d sin θ / n.',
        'With white light, the central order (n = 0) is white; higher orders form spectra with violet (shortest λ) diffracted LEAST (smallest θ) and red (longest λ) diffracted MOST (largest θ).',
      ],
      diagramIds: ['phys-double-slit-grating'],
    },
  ],

  '9702-9': [
    {
      code: '9.1',
      title: 'Electric current',
      definitions: [
        {
          term: 'Electric current (I)',
          text: 'The rate of flow of electric charge (a flow of charge carriers such as electrons in metals or ions in electrolytes).',
          keywords: ['rate of flow', 'charge carriers'],
        },
        {
          term: 'Quantisation of charge',
          text: 'Electric charge exists only in discrete integer multiples of the elementary charge e = 1.60 × 10⁻¹⁹ C (Q = ±ne).',
          keywords: ['discrete', 'integer multiples', 'elementary charge'],
        },
      ],
      equations: [
        { label: 'Charge & current', expr: 'Q = I t', note: '1 C = 1 A s; 1 A = 1 C s⁻¹', example: 'I = 2.0 A, t = 5.0 s ⇒ Q = 2.0 × 5.0 = 10 C' },
        { label: 'Drift velocity equation', expr: 'I = A n v q', note: 'Given on Data & Formulae sheet', example: 'A = 1.0 × 10⁻⁶ m², n = 8.0 × 10²⁸ m⁻³, v = 1.0 × 10⁻⁴ m s⁻¹, q = 1.60 × 10⁻¹⁹ C ⇒ I = 1.28 A' },
      ],
      points: [
        'Symbols in I = Anvq: A = cross-sectional area (m²); n = number density of free charge carriers per unit volume (m⁻³); v = mean drift velocity (m s⁻¹); q = charge on each carrier (typically e = 1.60 × 10⁻¹⁹ C).',
        'Metals have huge n (~10²⁸ m⁻³) so drift speed v is tiny (~mm s⁻¹); semiconductors have far smaller n so carriers must move much faster to carry the same current.',
        'In a wire of varying thickness carrying a constant series current I: I, n, and q are constant ⇒ v ∝ 1/A (carriers drift faster in the narrower section).',
        'Conventional current flows from positive (+) to negative (−), opposite to electron flow.',
      ],
    },
    {
      code: '9.2',
      title: 'Potential difference and power',
      definitions: [
        {
          term: 'Potential difference (p.d., V)',
          text: 'The energy transferred (from electrical to other forms) per unit charge passing across a component (V = W / Q).',
          keywords: ['energy transferred', 'unit charge', 'component'],
        },
      ],
      equations: [
        { label: 'Potential difference', expr: 'V = W / Q', note: '1 V = 1 J C⁻¹', example: 'W = 24 J, Q = 2.0 C ⇒ V = 24 / 2.0 = 12 V' },
        { label: 'Electrical power', expr: 'P = V I = I² R = V² / R', note: 'SI unit W (J s⁻¹); energy E = VIt', example: 'V = 12 V, I = 2.0 A, R = 6.0 Ω ⇒ P = 12 × 2.0 = 24 W (= 2² × 6 = 12² / 6)' },
      ],
      points: [
        'Always express volt in base units using V = P / I = W / (A s) = kg m² s⁻³ A⁻¹.',
        'Use P = I²R when current is constant (e.g. series resistors) and P = V²/R when potential difference is constant (e.g. parallel resistors).',
      ],
    },
    {
      code: '9.3',
      title: 'Resistance and resistivity',
      definitions: [
        {
          term: 'Resistance (R)',
          text: 'The ratio of potential difference across a component to the current flowing through it (R = V / I).',
          keywords: ['ratio', 'potential difference', 'current'],
        },
        {
          term: 'Ohm’s law',
          text: 'The current flowing through a metallic conductor is directly proportional to the potential difference across it, provided physical conditions such as temperature remain constant.',
          keywords: ['directly proportional', 'potential difference', 'temperature', 'constant'],
        },
      ],
      equations: [
        { label: 'Resistance & Ohm’s law', expr: 'R = V / I', note: 'SI unit Ω (V A⁻¹)', example: 'V = 12 V, I = 2.0 A ⇒ R = 12 / 2.0 = 6.0 Ω' },
        { label: 'Resistivity', expr: 'R = ρ L / A  ⇒  ρ = R A / L', note: 'ρ unit: Ω m (NOT Ω m⁻¹)', example: 'ρ = 1.7 × 10⁻⁸ Ω m, L = 10 m, A = 1.0 × 10⁻⁶ m² ⇒ R = 0.17 Ω' },
      ],
      points: [
        'Ohmic metallic conductor (constant T): straight line through the origin on an I–V graph (R = 1/gradient is constant).',
        'Filament lamp: S-shaped I–V curve flattening at higher V. As current increases, heating raises temperature ⇒ lattice ions vibrate with GREATER amplitude ⇒ more frequent collisions with conduction electrons ⇒ resistance R increases. (Note: at any point, R = V/I, NOT the inverse of the tangent gradient!)',
        'Semiconductor diode: virtually zero current in reverse bias (very high R); negligible current in forward bias below threshold (~0.6–0.7 V for Si), then current rises steeply (low R).',
        'LDR: as light intensity increases, more free charge carriers are released ⇒ resistance DECREASES.',
        'NTC thermistor: as temperature increases, more free charge carriers are released (dominates over lattice vibration) ⇒ resistance DECREASES.',
      ],
      diagramIds: ['phys-iv-characteristics'],
    },
  ],

  '9702-10': [
    {
      code: '10.1',
      title: 'Practical circuits',
      definitions: [
        {
          term: 'Electromotive force (e.m.f., E)',
          text: 'The energy transferred (from chemical or other non-electrical forms into electrical energy) per unit charge in driving charge around a complete circuit.',
          keywords: ['energy transferred', 'unit charge', 'complete circuit'],
        },
      ],
      equations: [
        { label: 'e.m.f. & internal resistance', expr: 'E = I(R + r)  ⇒  V = E − I r', note: 'Lost volts = I r; V = terminal p.d.', example: 'E = 6.0 V, R = 5.0 Ω, r = 1.0 Ω ⇒ I = 1.0 A; V = 6.0 − 1.0 = 5.0 V' },
        { label: 'Power in external load', expr: 'P_out = I V = E I − I² r', note: 'Max power delivered when R = r', example: 'E = 6.0 V, I = 1.0 A, r = 1.0 Ω ⇒ P_out = 6.0(1.0) − 1.0²(1.0) = 5.0 W' },
      ],
      points: [
        'e.m.f. vs p.d.: e.m.f. is energy transferred INTO electrical energy per unit charge (complete circuit); p.d. is energy transferred FROM electrical energy to other forms per unit charge (across a component).',
        'Internal resistance r causes a drop inside the cell called "lost volts" (Ir). As more current I is drawn (e.g. adding bulbs in parallel), lost volts Ir increase so terminal p.d. V = E − Ir falls.',
        'Graphing V against I (varying load resistor R): straight line with negative gradient. y-intercept = E (e.m.f.); gradient = −r (internal resistance).',
        'Ideal meters: ideal ammeter has zero resistance (connected in series); ideal voltmeter has infinite resistance (connected in parallel).',
        'Know standard Section 6 circuit symbols (p.61–62): cell, battery, resistor, variable resistor, NTC thermistor (hockey-stick line), LDR (arrows pointing IN), LED (arrows pointing OUT), diode, galvanometer (circle with ↑), potentiometer (resistor with sliding arrow), oscilloscope.',
      ],
      diagramIds: ['phys-emf-internal-resistance'],
    },
    {
      code: '10.2',
      title: 'Kirchhoff’s laws',
      definitions: [
        {
          term: 'Kirchhoff’s first law',
          text: 'The sum of the currents entering a junction equals the sum of the currents leaving that junction (a consequence of conservation of charge).',
          keywords: ['sum of the currents entering', 'leaving', 'conservation of charge'],
        },
        {
          term: 'Kirchhoff’s second law',
          text: 'Around any closed loop in a circuit, the sum of the e.m.f.s equals the sum of the potential differences (ΣE = ΣIR) — a consequence of conservation of energy.',
          keywords: ['closed loop', 'sum of the e.m.f.s', 'sum of the potential differences', 'conservation of energy'],
        },
      ],
      equations: [
        { label: 'Resistors in series', expr: 'R = R₁ + R₂ + R₃ + …', note: 'Derived from V = V₁ + V₂ + … with same I', example: 'R₁ = 2 Ω, R₂ = 4 Ω, R₃ = 6 Ω ⇒ R = 2 + 4 + 6 = 12 Ω' },
        { label: 'Resistors in parallel', expr: '1/R = 1/R₁ + 1/R₂ + 1/R₃ + …', note: 'Derived from I = I₁ + I₂ + … with same V', example: 'R₁ = 6 Ω, R₂ = 3 Ω ⇒ 1/R = 1/6 + 1/3 = 1/2 ⇒ R = 2 Ω' },
      ],
      points: [
        'Derivation of series formula (Kirchhoff’s 2nd law): same current I passes through all resistors; total p.d. V = V₁ + V₂ + … ⇒ IR = IR₁ + IR₂ + … ⇒ R = R₁ + R₂ + …',
        'Derivation of parallel formula (Kirchhoff’s 1st law): same p.d. V across each branch; total current I = I₁ + I₂ + … ⇒ V/R = V/R₁ + V/R₂ + … ⇒ 1/R = 1/R₁ + 1/R₂ + …',
        'When applying Kirchhoff’s 2nd law to a multi-cell loop, choose a single loop direction (clockwise/anticlockwise): cells pushing with your loop are +E, opposing cells are −E; currents with your loop are +IR, opposing are −IR.',
      ],
    },
    {
      code: '10.3',
      title: 'Potential dividers',
      summary:
        'Two or more resistors in series divide the supply p.d. in the ratio of their resistances. Replacing one resistor with a thermistor or LDR produces a sensor output voltage dependent on temperature or light intensity.',
      equations: [
        { label: 'Potential divider ratio', expr: 'V₁ / V₂ = R₁ / R₂', note: 'Same current I flows through both', example: 'R₁ = 4 Ω, R₂ = 2 Ω ⇒ V₁ / V₂ = 2 (V₁ is twice V₂)' },
        { label: 'Output voltage across R₂', expr: 'V_out = V_in × R₂ / (R₁ + R₂)', note: 'Assumes negligible current drawn by load', example: 'V_in = 12 V, R₁ = 4 Ω, R₂ = 2 Ω ⇒ V_out = 12 × 2 / (4 + 2) = 4.0 V' },
        { label: 'Potentiometer (null balance)', expr: 'E_unknown / E_driver = L₁ / L_total', note: 'Galvanometer reads 0 A at balance', example: 'E_{driver} = 2.0 V, L_{total} = 1.00 m, L₁ = 0.75 m ⇒ E_{unknown} = 1.50 V' },
      ],
      points: [
        'Temperature sensor (NTC thermistor in series with fixed resistor): in cold conditions R_therm is high ⇒ takes larger share of V_in; when warmed, R_therm drops ⇒ p.d. across thermistor falls and p.d. across the fixed resistor rises.',
        'Light sensor (LDR in series with fixed resistor): in dark conditions R_LDR is high ⇒ larger p.d. across LDR; in bright light R_LDR drops ⇒ p.d. across LDR falls and p.d. across the fixed resistor rises.',
        'Null method with galvanometer: slide the jockey along a uniform resistance wire until the galvanometer reads zero current. At null balance, NO current is drawn from the test cell, so its internal resistance has ZERO effect and the true e.m.f. is measured!',
      ],
      diagramIds: ['phys-potential-divider'],
    },
  ],

  '9702-11': [
    {
      code: '11.1',
      title: 'Atoms, nuclei and radiation',
      summary:
        'Rutherford’s α-particle scattering experiment revealed the nuclear atom. Unstable nuclides emit α, β⁻, β⁺, or γ radiation while conserving both nucleon number (A) and charge (proton number Z).',
      definitions: [
        {
          term: 'Proton (atomic) number (Z) & Nucleon (mass) number (A)',
          text: 'Proton number (Z) is the number of protons in a nucleus. Nucleon number (A) is the total number of protons and neutrons in a nucleus.',
          keywords: ['number of protons', 'total number', 'protons and neutrons'],
        },
        {
          term: 'Isotopes',
          text: 'Atoms (nuclei) of the same element with the same proton number (Z) but different numbers of neutrons (different nucleon number A).',
          keywords: ['same proton number', 'different numbers of neutrons'],
        },
        {
          term: 'Unified atomic mass unit (u)',
          text: 'One-twelfth of the mass of a single unbound carbon-12 atom (1 u = 1.66 × 10⁻²⁷ kg).',
          keywords: ['one-twelfth', 'carbon-12', '1.66 × 10⁻²⁷'],
        },
      ],
      table: {
        caption: 'Nuclear radiations (composition, mass, charge & energy spectrum)',
        headers: ['Radiation', 'Composition', 'Mass', 'Charge', 'Energy spectrum'],
        rows: [
          ['Alpha (α)', '⁴₂He nucleus (2p + 2n)', '4 u', '+2e', 'Discrete energies'],
          ['Beta-minus (β⁻)', 'Fast electron (⁰₋₁e) + ν̄ₑ', '≈ 9.11×10⁻³¹ kg (1/1836 u)', '−e', 'Continuous range'],
          ['Beta-plus (β⁺)', 'Fast positron (⁰₊₁e) + νₑ', '≈ 9.11×10⁻³¹ kg (1/1836 u)', '+e', 'Continuous range'],
          ['Gamma (γ)', 'EM photon (high-f wave)', '0', '0', 'Discrete energies'],
        ],
      },
      equations: [
        { label: 'Alpha decay', expr: '²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂α', note: 'A − 4, Z − 2 (conserved)', example: 'Check: A: 238 = 234 + 4; Z: 92 = 90 + 2' },
        { label: 'Beta-minus decay', expr: 'ᴬ_Z X → ᴬ_(Z+1) Y + ⁰₋₁e + ν̄ₑ', note: 'Emits electron antineutrino ν̄ₑ', example: '¹⁴₆C → ¹⁴₇N + ⁰₋₁e + ν̄ₑ (A: 14 = 14 + 0; Z: 6 = 7 − 1)' },
        { label: 'Beta-plus decay', expr: 'ᴬ_Z X → ᴬ_(Z−1) Y + ⁰₊₁e + νₑ', note: 'Emits electron neutrino νₑ', example: '¹¹₆C → ¹¹₅B + ⁰₊₁e + νₑ (A: 11 = 11 + 0; Z: 6 = 5 + 1)' },
      ],
      points: [
        'α-particle scattering observations → inferences: (1) Most α-particles pass straight through undeflected ⇒ the atom is mostly empty space. (2) A tiny fraction deflect through large angles (> 90°) ⇒ the nucleus is very small, massive/dense, and positively charged (repelling positive α-particles).',
        'Antiparticle rule: every particle has an antiparticle with the EXACT SAME mass and OPPOSITE charge (e.g. positron e⁺ is the antiparticle of electron e⁻).',
        'Why β has a continuous energy spectrum while α is discrete: in α decay (two-body), energy is shared uniquely by momentum conservation. In β decay (three-body), the total decay energy is shared randomly in variable proportions between the β-particle and the emitted neutrino/antineutrino.',
      ],
      diagramIds: ['phys-alpha-scattering'],
    },
    {
      code: '11.2',
      title: 'Fundamental particles',
      summary:
        'Hadrons (baryons and mesons) are composite particles made of quarks; electrons and neutrinos are fundamental particles called leptons.',
      table: {
        caption: 'Six quark flavours and charges (antiquarks have equal mass, opposite charge)',
        headers: ['Charge', '1st generation', '2nd generation', '3rd generation'],
        rows: [
          ['+⅔ e', 'up (u)', 'charm (c)', 'top (t)'],
          ['−⅓ e', 'down (d)', 'strange (s)', 'bottom (b)'],
          ['Antiquarks', 'ū (−⅔ e), d̄ (+⅓ e)', 'c̄ (−⅔ e), s̄ (+⅓ e)', 't̄ (−⅔ e), b̄ (+⅓ e)'],
        ],
      },
      equations: [
        { label: 'Nucleon quark compositions', expr: 'proton = uud (+1e)  |  neutron = udd (0)', note: 'Check: +⅔+⅔−⅓ = +1; +⅔−⅓−⅓ = 0' },
        { label: 'β⁻ decay at quark level', expr: 'n → p + e⁻ + ν̄ₑ  (d → u + e⁻ + ν̄ₑ)', note: 'Charge: −⅓ = +⅔ + (−1) + 0' },
        { label: 'β⁺ decay at quark level', expr: 'p → n + e⁺ + νₑ  (u → d + e⁺ + νₑ)', note: 'Charge: +⅔ = −⅓ + (+1) + 0' },
      ],
      points: [
        'Protons and neutrons are NOT fundamental — they are baryons made of three quarks (qqq).',
        'Hadrons divide into two families: baryons (3 quarks qqq, or 3 antiquarks q̄q̄q̄) and mesons (1 quark + 1 antiquark qq̄).',
        'Leptons (e.g. electrons e⁻, positrons e⁺, electron neutrinos νₑ, antineutrinos ν̄ₑ) are fundamental particles — they are NOT composed of quarks.',
        'Check charge conservation on every quark transition equation (and note: no knowledge of strangeness, spin, or baryon/lepton number rules beyond charge & flavour change is required in AS).',
      ],
      diagramIds: ['phys-quark-decay'],
    },
  ],
};
