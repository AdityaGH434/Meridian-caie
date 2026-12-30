import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International A Level (A2) Physics (9702) 2025–2027 Syllabus (Version 2)
 * Topics 19–25: Capacitance, Magnetic fields, Alternating currents, Quantum physics,
 * Nuclear physics, Medical physics, and Astronomy and cosmology.
 * Strictly A2 Level only — zero AS topics (1–11) overwritten or mixed in.
 */
export const PHYSICS_9702_A2_NOTES_EM_MODERN_ASTRO: Record<string, SyllabusSubtopicNote[]> = {
  '9702-19': [
    {
      code: '19.1',
      title: 'Capacitors and capacitance',
      summary:
        'A capacitor stores separated equal and opposite charges (+Q and −Q) on two conductors separated by an insulator. Capacitance measures charge stored per unit potential difference.',
      definitions: [
        {
          term: 'Capacitance of parallel-plate capacitor',
          text: 'The ratio of the charge stored on one plate to the potential difference between the plates (C = Q / V).',
          keywords: ['charge stored on one plate', 'potential difference between the plates'],
        },
        {
          term: 'Capacitance of an isolated spherical conductor',
          text: 'The ratio of the charge on the sphere to the electric potential at its surface (C = Q / V = 4πε₀r).',
          keywords: ['charge on the sphere', 'potential at its surface'],
        },
      ],
      equations: [
        { label: 'Capacitance definition', expr: 'C = Q / V', note: 'Unit: farad (F) = C V⁻¹', example: 'Q = 200 μC, V = 10 V ⇒ C = 200 μC / 10 V = 20 μF' },
        { label: 'Isolated sphere capacitance', expr: 'C = 4πε₀r', note: 'Substitute V = Q/(4πε₀r) into C = Q/V', example: 'r = 0.090 m ⇒ C = 0.090 / (8.99 × 10⁹) ≈ 1.00 × 10⁻¹¹ F (10 pF)' },
        { label: 'Capacitors in series', expr: '1 / C = 1 / C₁ + 1 / C₂ + …', note: 'Same Q on each; V_tot = V₁ + V₂ + …', example: 'C₁ = 6 μF, C₂ = 3 μF ⇒ 1/C = 1/6 + 1/3 = 1/2 ⇒ C = 2 μF' },
        { label: 'Capacitors in parallel', expr: 'C = C₁ + C₂ + …', note: 'Same V across each; Q_tot = Q₁ + Q₂ + …', example: 'C₁ = 6 μF, C₂ = 3 μF ⇒ C = 6 + 3 = 9 μF' },
      ],
      points: [
        'Derivation trap: capacitors in SERIES share the SAME charge Q (because inner plates form an isolated neutral conductor whose net charge stays zero), while p.d. divides as V = V₁ + V₂ → Q/C = Q/C₁ + Q/C₂ → 1/C = 1/C₁ + 1/C₂.',
        'Capacitors in PARALLEL share the SAME p.d. V, while total charge adds Q = Q₁ + Q₂ → CV = C₁V + C₂V → C = C₁ + C₂ (opposite pattern to resistors!).',
        '1 farad is huge; typical exam values are in μF (10⁻⁶ F), nF (10⁻⁹ F), or pF (10⁻¹² F).',
      ],
    },
    {
      code: '19.2',
      title: 'Energy stored in a capacitor',
      summary:
        'Charging a capacitor requires work to separate charges against the rising potential difference. Stored electric potential energy equals the area under the V–Q (or Q–V) graph.',
      equations: [
        { label: 'Stored electric PE', expr: 'W = ½ QV = ½ CV² = Q² / (2C)', note: 'Area of triangle under linear V–Q graph', example: 'C = 20 μF, V = 10 V (Q = 200 μC) ⇒ W = ½ × 20 × 10⁻⁶ × 10² = 1.0 × 10⁻³ J (1.0 mJ)' },
      ],
      points: [
        'Why the factor of ½ (NOT W = QV)? During charging from 0 to V, the average potential difference is ½V (the supply does total work E = QV; the other ½QV is dissipated as thermal energy in circuit resistance!).',
        'When a charged capacitor is disconnected from the supply, Q stays constant; when connected across a fixed supply, V stays constant.',
        'If two capacitors share charge in parallel after one was charged, Q is conserved—NOT energy (energy is lost as heat in the connecting wires).',
      ],
    },
    {
      code: '19.3',
      title: 'Discharging a capacitor',
      summary:
        'When a charged capacitor discharges through a resistor R, charge Q, p.d. V, and current I all decay exponentially at a rate governed by the time constant τ = RC.',
      definitions: [
        {
          term: 'Time constant (τ = RC)',
          text: 'The time taken for the charge, potential difference, or current of a discharging capacitor to fall to 1/e (approximately 37%) of its initial value.',
          keywords: ['time taken', '1/e', '37%', 'initial value'],
        },
      ],
      equations: [
        { label: 'Time constant', expr: 'τ = RC', note: 'Unit: s (Ω × F = s)', example: 'R = 10 kΩ, C = 500 μF ⇒ τ = 10 × 10³ × 500 × 10⁻⁶ = 5.0 s' },
        { label: 'Exponential discharge', expr: 'x = x₀ e^(−t / RC)', note: 'Applies to x = Q, V, or I', example: 'V₀ = 10 V, RC = 5.0 s, t = 5.0 s ⇒ V = 10 e⁻¹ ≈ 3.68 V' },
        { label: 'Logarithmic linear form', expr: 'ln x = ln x₀ − t / (RC)', note: 'Straight line; gradient = −1 / (RC)', example: 'RC = 5.0 s ⇒ gradient of ln V vs t is −1 / 5.0 = −0.20 s⁻¹' },
        { label: 'Half-life of discharge', expr: 't_½ = RC ln 2 ≈ 0.693 RC', note: 'Time for Q, V, or I to halve', example: 'RC = 5.0 s ⇒ t_{½} = 5.0 × ln 2 ≈ 3.47 s' },
      ],
      points: [
        'After t = RC: x = 0.37 x₀ (63% discharged). After t = 2RC: x = 0.14 x₀. After t = 5RC: x < 0.01 x₀ (effectively fully discharged).',
        'Remember stored energy decays TWICE as fast as V or Q because W ∝ V² ∝ e^(−2t/RC) (time constant for energy is ½RC).',
      ],
      diagramIds: ['phys-a2-capacitor-discharge'],
    },
  ],

  '9702-20': [
    {
      code: '20.1',
      title: 'Concept of a magnetic field',
      summary:
        'A magnetic field is a field of force produced either by permanent magnets or by moving charges (electric currents). Field lines run outside a magnet from North (N) to South (S).',
      points: [
        'Field line spacing shows magnetic flux density B (closer lines = stronger field).',
        'Always draw closed loops for magnetic field lines (N → S outside magnet, S → N inside magnet).',
      ],
    },
    {
      code: '20.2',
      title: 'Force on a current-carrying conductor',
      summary:
        'A wire carrying current I inside a magnetic field B experiences a force perpendicular to both B and I (maximum when θ = 90°, zero when parallel θ = 0°).',
      definitions: [
        {
          term: 'Magnetic flux density (B)',
          text: 'The force acting per unit current per unit length on a straight wire carrying a current placed at right angles (perpendicular) to the magnetic field.',
          keywords: ['force', 'per unit current', 'per unit length', 'right angles', 'perpendicular'],
        },
        {
          term: 'Tesla (T)',
          text: 'One tesla is the uniform magnetic flux density when a wire carrying a current of 1 A at right angles to the field experiences a force of 1 N per metre of length (1 T = 1 N A⁻¹ m⁻¹).',
          keywords: ['1 A', 'right angles', '1 N', 'per metre'],
        },
      ],
      equations: [
        { label: 'Magnetic force on wire', expr: 'F = BIL sin θ', note: 'θ = angle between wire/current I and field B', example: 'B = 0.20 T, I = 5.0 A, L = 0.50 m, θ = 30° ⇒ F = 0.20 × 5.0 × 0.50 × 0.5 = 0.25 N' },
      ],
      points: [
        'Use Fleming’s LEFT-hand rule for the motor effect (force on current): Thumb = Force (Motion), First finger = Field (N → S), seCond finger = Conventional Current (+ → −).',
        'Mark-scheme trap: do NOT forget "at right angles / perpendicular to the magnetic field" in the definition of B (and never write "per unit area" for flux density definition—use per unit current per unit length!).',
      ],
      diagramIds: ['phys-a2-magnetic-fields-induction'],
    },
    {
      code: '20.3',
      title: 'Force on a moving charge',
      summary:
        'A single charge q moving at velocity v in a magnetic field B experiences a magnetic force always perpendicular to v, causing uniform circular motion in a uniform perpendicular field.',
      equations: [
        { label: 'Magnetic force on moving charge', expr: 'F = BQv sin θ', note: 'Zero if v ∥ B or charge is stationary', example: 'B = 0.50 T, Q = 1.60 × 10⁻¹⁹ C, v = 2.0 × 10⁶ m s⁻¹, θ = 90° ⇒ F = 1.60 × 10⁻¹³ N' },
        { label: 'Circular path radius (θ = 90°)', expr: 'r = mv / (BQ)', note: 'Equate BQv = mv²/r', example: 'electron (m = 9.11 × 10⁻³¹ kg), v = 1.6 × 10⁶ m s⁻¹, B = 0.010 T ⇒ r ≈ 9.11 × 10⁻⁴ m' },
        { label: 'Hall voltage', expr: 'V_H = BI / (ntq)', note: 't = thickness parallel to B; n = number density', example: 'B = 0.10 T, I = 0.020 A, n = 10²³ m⁻³, t = 1.0 × 10⁻³ m, q = 1.60 × 10⁻¹⁹ C ⇒ V_H = 1.25 × 10⁻⁴ V' },
        { label: 'Velocity selector balance', expr: 'v = E / B', note: 'Undeflected when qE = Bqv (F_E = F_B)', example: 'E = 2000 V m⁻¹, B = 0.040 T ⇒ v = 2000 / 0.040 = 5.0 × 10⁴ m s⁻¹' },
      ],
      points: [
        'Fleming’s left-hand rule uses the direction of CONVENTIONAL current: for a NEGATIVE charge (electron) moving right, point your second finger LEFT!',
        'Hall voltage derivation (Paper 4 classic): electric force across slice width d balances magnetic force: q(V_H/d) = Bqv → V_H = Bvd. Substitute I = n(td)vq → v = I/(ntdq) → d cancels to give V_H = BI/(ntq).',
        'Semiconductor Hall probes produce a much larger V_H than metals because their charge-carrier number density n is far smaller (V_H ∝ 1/n).',
        'To measure B with a Hall probe, orient the flat face of the slice strictly perpendicular to the magnetic field lines (so B passes through thickness t) and calibrate against a known field first.',
        'Velocity selector: independent of charge magnitude q and mass m—any charged particle (positive or negative!) with speed v = E/B passes straight through undeflected because both qE and Bqv reverse direction if q reverses sign.',
      ],
      diagramIds: ['phys-a2-hall-velocity-selector'],
    },
    {
      code: '20.4',
      title: 'Magnetic fields due to currents',
      summary:
        'Electric currents create concentric circular magnetic field lines around long straight wires, looping fields through flat coils, and a strong uniform axial field inside a long solenoid.',
      points: [
        'Right-hand grip rule: thumb points along conventional current I; curled fingers show the direction of magnetic field lines B.',
        'Adding a soft ferrous (iron) core inside a solenoid strongly increases the magnetic flux density B.',
        'Two parallel current-carrying wires: SAME direction currents ATTRACT; OPPOSITE direction currents REPEL (each wire lies in the other’s magnetic field; forces are equal and opposite by Newton’s 3rd law).',
      ],
    },
    {
      code: '20.5',
      title: 'Electromagnetic induction',
      summary:
        'An e.m.f. is induced in a circuit whenever the magnetic flux linkage through it changes with time.',
      definitions: [
        {
          term: 'Magnetic flux (Φ)',
          text: 'The product of the magnetic flux density and the cross-sectional area perpendicular to the direction of the magnetic flux density (Φ = BA).',
          keywords: ['product', 'magnetic flux density', 'area', 'perpendicular'],
        },
        {
          term: 'Magnetic flux linkage (NΦ)',
          text: 'The product of the magnetic flux passing through a coil and the number of turns N on the coil (NΦ = BAN).',
          keywords: ['magnetic flux', 'number of turns'],
        },
        {
          term: "Faraday's law",
          text: 'The magnitude of the induced e.m.f. is directly proportional to the rate of change of magnetic flux linkage (E = −Δ(NΦ) / Δt).',
          keywords: ['magnitude', 'induced e.m.f.', 'directly proportional', 'rate of change of magnetic flux linkage'],
        },
        {
          term: "Lenz's law",
          text: 'The direction of the induced e.m.f. (and any induced current) is always such as to oppose the change in magnetic flux linkage producing it.',
          keywords: ['direction', 'oppose', 'change', 'producing it'],
        },
      ],
      equations: [
        { label: 'Magnetic flux', expr: 'Φ = BA  (or BA cos θ)', note: 'Unit: weber (Wb) = T m²; θ from normal to area', example: 'B = 0.40 T, A = 0.050 m², θ = 0° ⇒ Φ = 0.40 × 0.050 = 0.020 Wb' },
        { label: 'Magnetic flux linkage', expr: 'NΦ = BAN', note: 'Unit: Wb (or Wb-turn)', example: 'N = 100 turns, Φ = 0.020 Wb ⇒ NΦ = 100 × 0.020 = 2.0 Wb' },
        { label: 'Faraday + Lenz law', expr: 'E = −Δ(NΦ) / Δt', note: 'Negative sign represents Lenz’s law', example: 'Δ(NΦ) = 2.0 Wb reduced to 0 in Δt = 0.50 s ⇒ |E| = 2.0 / 0.50 = 4.0 V' },
      ],
      points: [
        'Lenz’s law is a direct consequence of the conservation of energy (you must do mechanical work pushing a magnet against the opposing induced magnetic pole to generate electrical energy).',
        'Examiner trap: quote BOTH "rate of change" AND "magnetic flux LINKAGE" (not just "flux"!) when stating Faraday’s law for a coil of N turns.',
        'If a graph shows magnetic flux linkage NΦ against time t, the gradient at any instant equals the magnitude of induced e.m.f. E; the area under an E–t graph equals total change in flux linkage Δ(NΦ).',
      ],
    },
  ],

  '9702-21': [
    {
      code: '21.1',
      title: 'Characteristics of alternating currents',
      summary:
        'A sinusoidal alternating current or voltage reverses direction periodically with peak value x₀ and angular frequency ω = 2πf. Heating effect is quantified using root-mean-square (r.m.s.) values.',
      definitions: [
        {
          term: 'Root-mean-square (r.m.s.) value',
          text: 'The value of the constant direct current (or voltage) that produces the same mean power (heating effect) in a resistive load as the alternating current (or voltage).',
          keywords: ['direct current', 'same mean power', 'heating effect', 'resistive load'],
        },
      ],
      equations: [
        { label: 'Sinusoidal a.c. / voltage', expr: 'x = x₀ sin(ωt)', note: 'x = I or V; ω = 2πf = 2π / T (in rad s⁻¹)', example: 'I₀ = 4.0 A, f = 50 Hz (ω = 100π rad s⁻¹), t = 0.0050 s ⇒ I = 4.0 sin(π/2) = 4.0 A' },
        { label: 'r.m.s. relationships (sinusoidal)', expr: 'I_r.m.s. = I₀ / √2   |   V_r.m.s. = V₀ / √2', note: 'Valid strictly for sinusoidal waves', example: 'V_r.m.s. = 230 V ⇒ V₀ = 230 × √2 ≈ 325 V' },
        { label: 'Mean vs peak power', expr: 'P_mean = ½ P_max = ½ I₀V₀ = I_r.m.s. V_r.m.s.', note: 'Also I_r.m.s.²R = V_r.m.s.² / R', example: 'I₀ = 4.0 A, V₀ = 10 V ⇒ P_max = 40 W, P_mean = ½ × 40 = 20 W' },
      ],
      points: [
        'For any sinusoidal a.c. in a resistive load, power P = I₀²R sin²(ωt) is always ≥ 0 (fluctuates between 0 and P_max at frequency 2f!) so mean power is exactly ½ P_max.',
        'Examiner trap: do NOT apply 1/√2 to square waves or half-wave rectified waves—always compute mean of I² first, then square root!',
        'Standard mains ratings (e.g. 230 V a.c.) are ALWAYS r.m.s. values; multiply by √2 to find the peak voltage V₀ (≈ 325 V).',
      ],
      diagramIds: ['phys-a2-ac-rectification'],
    },
    {
      code: '21.2',
      title: 'Rectification and smoothing',
      summary:
        'Diodes convert bidirectional a.c. into unidirectional d.c. (rectification). Adding a capacitor in parallel with the load resistor smooths the pulsing output by charging at peaks and discharging slowly through R.',
      table: {
        caption: 'Half-wave vs full-wave bridge rectification & smoothing',
        headers: ['Circuit', 'Components', 'Output waveform features'],
        rows: [
          ['Half-wave rectifier', '1 diode in series with load R', 'Only positive half-cycles pass; gaps of zero V during negative half-cycles; ripple frequency = f'],
          ['Full-wave bridge rectifier', '4 diodes in diamond bridge', 'Both half-cycles directed same way through R; no zero gaps; ripple frequency = 2f (double)'],
          ['Smoothed output', 'Single capacitor C in parallel with load R', 'C charges rapidly to peak V₀, then discharges slowly through R (τ = RC) between peaks → smaller ripple'],
        ],
      },
      points: [
        'To reduce ripple voltage (smoother d.c. output): INCREASE capacitance C and/or INCREASE load resistance R, so the time constant τ = RC is MUCH greater than the period between peaks (RC ≫ T_ripple).',
        'On a smoothed waveform graph, the rising edge follows the steep rising a.c. sine wave up to peak V₀, and the falling edge is a shallow exponential decay until it meets the next rising sine wave.',
        'In a 4-diode bridge rectifier, two diagonally opposite diodes conduct during one half-cycle and the other two conduct during the reverse half-cycle (same current direction through R both times).',
      ],
    },
  ],

  '9702-22': [
    {
      code: '22.1',
      title: 'Energy and momentum of a photon',
      summary:
        'Electromagnetic radiation interacts with matter as discrete packets (quanta) called photons. Each photon carries both energy E and momentum p despite having zero rest mass.',
      definitions: [
        {
          term: 'Photon',
          text: 'A discrete quantum (packet) of electromagnetic energy.',
          keywords: ['quantum', 'packet', 'electromagnetic energy'],
        },
        {
          term: 'Electronvolt (eV)',
          text: 'The kinetic energy gained by an electron when accelerated through a potential difference of 1 volt (1 eV = 1.60 × 10⁻¹⁹ J).',
          keywords: ['energy', 'electron', 'potential difference of 1 volt', '1.60 × 10⁻¹⁹ J'],
        },
      ],
      equations: [
        { label: 'Photon energy', expr: 'E = hf = hc / λ', note: 'h = 6.63 × 10⁻³⁴ J s; c = 3.00 × 10⁸ m s⁻¹', example: 'λ = 500 nm ⇒ E = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (5.00 × 10⁻⁷) ≈ 3.98 × 10⁻¹⁹ J (2.49 eV)' },
        { label: 'Photon momentum', expr: 'p = E / c = h / λ', note: 'Unit: N s (or kg m s⁻¹)', example: 'λ = 6.63 × 10⁻⁷ m ⇒ p = (6.63 × 10⁻³⁴) / (6.63 × 10⁻⁷) = 1.00 × 10⁻²⁷ N s' },
        { label: 'Intensity & photon rate', expr: 'P = (N / t) hf', note: 'N/t = photons emitted/incident per second', example: 'E = 4.0 × 10⁻¹⁹ J per photon, N/t = 5.0 × 10¹⁵ s⁻¹ ⇒ P = 2.0 × 10⁻³ W (2.0 mW)' },
      ],
      points: [
        'Always convert energies between eV and J BEFORE using E = hf or E = ½mv²: eV → J multiply by 1.60 × 10⁻¹⁹; J → eV divide by 1.60 × 10⁻¹⁹.',
        'Radiation pressure: if photons are ABSORBED by a surface, momentum change per photon is p = h/λ; if REFLECTED straight back, momentum change per photon is 2h/λ (twice the force!).',
      ],
    },
    {
      code: '22.2',
      title: 'Photoelectric effect',
      summary:
        'Photoelectrons are emitted from a metal surface only when incident photon energy hf equals or exceeds the metal’s work function energy Φ (one-to-one photon–electron interaction).',
      definitions: [
        {
          term: 'Work function energy (Φ)',
          text: 'The minimum energy required by an electron to escape from the surface of a metal.',
          keywords: ['minimum energy', 'escape', 'surface of a metal'],
        },
        {
          term: 'Threshold frequency (f₀)',
          text: 'The minimum frequency of electromagnetic radiation required to liberate photoelectrons from the surface of a metal (f₀ = Φ / h).',
          keywords: ['minimum frequency', 'photoelectrons', 'surface'],
        },
        {
          term: 'Threshold wavelength (λ₀)',
          text: 'The maximum wavelength of electromagnetic radiation that can cause photoelectric emission from a metal surface (λ₀ = hc / Φ).',
          keywords: ['maximum wavelength', 'photoelectric emission'],
        },
      ],
      equations: [
        { label: 'Einstein photoelectric equation', expr: 'hf = Φ + ½ mv_max²', note: 'Rearrange: E_K,max = hf − Φ', example: 'hf = 5.0 eV, Φ = 2.2 eV ⇒ E_K,max = 5.0 − 2.2 = 2.8 eV (4.48 × 10⁻¹⁹ J)' },
        { label: 'Threshold links', expr: 'Φ = hf₀ = hc / λ₀', note: 'E_K,max = 0 at f = f₀', example: 'Φ = 3.315 × 10⁻¹⁹ J ⇒ f₀ = Φ / h = 5.00 × 10¹⁴ Hz (λ₀ = 600 nm)' },
      ],
      points: [
        'Why E_K,max is INDEPENDENT of intensity: increasing intensity increases the number of photons per second (NOT the energy of each photon hf). One photon interacts with one electron, so max KE stays unchanged.',
        'Why photoelectric current IS PROPORTIONAL to intensity (for f > f₀): more photons per second arrive → more electrons are emitted per second → larger current I.',
        'Why wave theory fails: wave theory predicts any frequency should eventually emit electrons given enough time to absorb energy, and higher intensity should give higher KE. Instead, emission is instantaneous above f₀ and zero below f₀.',
        'On an E_K,max vs f graph: straight line with gradient = h (same for ALL metals!), x-intercept = f₀, y-intercept = −Φ.',
      ],
      diagramIds: ['phys-a2-photoelectric-graph'],
    },
    {
      code: '22.3',
      title: 'Wave-particle duality',
      summary:
        'Both light and matter exhibit dual wave and particle properties: interference/diffraction show wave behaviour, while the photoelectric effect shows particulate behaviour.',
      equations: [
        { label: 'de Broglie wavelength', expr: 'λ = h / p = h / (mv)', note: 'For electrons from p.d. V: ½mv² = eV → λ = h/√(2meV)', example: 'electron at v = 6.63 × 10⁶ m s⁻¹ ⇒ λ = (6.63 × 10⁻³⁴) / (9.11 × 10⁻³¹ × 6.63 × 10⁶) ≈ 1.10 × 10⁻¹⁰ m' },
      ],
      points: [
        'Evidence for particulate EM waves: photoelectric effect (threshold frequency, instantaneous emission, KE independent of intensity).',
        'Evidence for wave nature of particles: electron diffraction through a thin polycrystalline graphite target produces concentric bright and dark rings on a fluorescent screen.',
        'Increasing the accelerating p.d. V speeds up electrons (higher momentum p) → SHORTER de Broglie wavelength λ = h/p → SMALLER diffraction ring diameters (less diffraction).',
      ],
    },
    {
      code: '22.4',
      title: 'Energy levels in atoms and line spectra',
      summary:
        'Electrons in isolated atoms occupy discrete energy levels. Transitions between levels emit or absorb photons with exact frequencies determined by the energy gap ΔE = hf.',
      equations: [
        { label: 'Photon transition equation', expr: 'hf = E₁ − E₂   (hc / λ = |ΔE|)', note: 'Both E₁, E₂ in J (convert from eV!)', example: 'E₁ = −1.5 eV, E₂ = −3.4 eV ⇒ ΔE = 1.9 eV = 3.04 × 10⁻¹⁹ J ⇒ f ≈ 4.59 × 10¹⁴ Hz' },
      ],
      table: {
        caption: 'Emission vs absorption line spectra',
        headers: ['Spectrum type', 'Appearance', 'How it forms'],
        rows: [
          ['Emission line spectrum', 'Bright coloured lines on a dark background', 'Excited electrons in a hot low-pressure gas drop to LOWER energy levels, emitting photons of discrete energies hf = ΔE'],
          ['Absorption line spectrum', 'Dark lines missing from a continuous bright spectrum', 'White light passes through a cool gas; electrons absorb ONLY photons with exact energy hf = ΔE to jump UP, then re-emit them in all random directions'],
        ],
      },
      points: [
        'Line spectra prove electron energy levels in isolated atoms are DISCRETE (quantised), not continuous.',
        'Energy levels are labelled negative with 0 eV at ionisation (n = ∞); the ground state is the most negative level. Number of distinct emission lines possible from level N down to ground = N(N − 1)/2.',
      ],
      diagramIds: ['phys-a2-energy-levels-spectra'],
    },
  ],

  '9702-23': [
    {
      code: '23.1',
      title: 'Mass defect and nuclear binding energy',
      summary:
        'Mass and energy are equivalent via E = mc². A bound nucleus has slightly less mass than the sum of its separated individual nucleons; this mass defect corresponds to the binding energy holding the nucleus together.',
      definitions: [
        {
          term: 'Mass defect (Δm)',
          text: 'The difference between the total mass of the separated individual nucleons (protons and neutrons) and the mass of the nucleus.',
          keywords: ['difference', 'total mass', 'separated nucleons', 'mass of the nucleus'],
        },
        {
          term: 'Binding energy',
          text: 'The minimum energy required to completely separate a nucleus into its constituent individual protons and neutrons (to infinity).',
          keywords: ['energy required', 'completely separate', 'individual protons and neutrons'],
        },
      ],
      equations: [
        { label: 'Mass–energy equivalence', expr: 'E = mc²   and   ΔE = c² Δm', note: '1 u = 1.66 × 10⁻²⁷ kg (≈ 931–934 MeV)', example: 'Δm = 0.010 u = 1.66 × 10⁻²⁹ kg ⇒ ΔE = 1.66 × 10⁻²⁹ × (3.00 × 10⁸)² ≈ 1.49 × 10⁻¹² J (9.34 MeV)' },
        { label: 'Binding energy per nucleon', expr: 'BE / A = (total binding energy) / A', note: 'Measure of nuclear stability (peak ≈ 8.8 MeV near Fe-56)', example: '⁴He: total BE ≈ 28.3 MeV, A = 4 ⇒ BE / A = 28.3 / 4 ≈ 7.08 MeV' },
      ],
      points: [
        'Nuclear fusion: two light nuclei join together (e.g. H isotopes → He) to form a heavier nucleus with HIGHER binding energy per nucleon → net mass decreases → energy released.',
        'Nuclear fission: a heavy unstable nucleus (e.g. U-235) splits into two smaller daughter nuclei with HIGHER binding energy per nucleon → net mass decreases → energy released.',
        'Energy release check: Δm = (total mass of reactants) − (total mass of products). Keep FULL calculator precision (at least 5–6 s.f.) before subtracting nearly equal masses in u!',
        'Do NOT confuse binding energy per nucleon (which peaks at Fe-56, A ≈ 56) with total binding energy (which keeps rising with A).',
      ],
      diagramIds: ['phys-a2-binding-energy-curve'],
    },
    {
      code: '23.2',
      title: 'Radioactive decay',
      summary:
        'Radioactive decay is both spontaneous and random, causing activity A, number of undecayed nuclei N, and count rate to follow an exponential decay law.',
      definitions: [
        {
          term: 'Spontaneous decay',
          text: 'Decay that is unaffected by external physical conditions such as temperature, pressure, or chemical combination.',
          keywords: ['unaffected', 'external', 'temperature', 'pressure'],
        },
        {
          term: 'Random decay',
          text: 'Decay in which it is impossible to predict when a particular nucleus will decay; each nucleus has a constant probability of decay per unit time (evidenced by fluctuations in count rate).',
          keywords: ['impossible to predict', 'constant probability', 'fluctuations in count rate'],
        },
        {
          term: 'Activity (A)',
          text: 'The rate of decay (number of nuclear disintegrations per unit time) of a radioactive source.',
          keywords: ['rate of decay', 'per unit time'],
        },
        {
          term: 'Decay constant (λ)',
          text: 'The probability that an individual undecayed nucleus will decay per unit time.',
          keywords: ['probability', 'individual', 'per unit time'],
        },
        {
          term: 'Half-life (t_½)',
          text: 'The mean (average) time taken for the number of undecayed nuclei (or activity) of a radioactive sample to reduce to half of its initial value.',
          keywords: ['mean', 'average time', 'half', 'initial value'],
        },
      ],
      equations: [
        { label: 'Activity law', expr: 'A = λN', note: 'A in becquerel (Bq = s⁻¹); λ in s⁻¹', example: 'λ = 2.0 × 10⁻⁵ s⁻¹, N = 5.0 × 10¹⁰ ⇒ A = 1.0 × 10⁶ Bq' },
        { label: 'Decay constant & half-life', expr: 'λ = ln 2 / t_½ = 0.693 / t_½', note: 'Match time units of λ and t_½!', example: 't_{½} = 100 s ⇒ λ = ln 2 / 100 ≈ 6.93 × 10⁻³ s⁻¹' },
        { label: 'Exponential decay law', expr: 'x = x₀ e^(−λt)', note: 'Applies to x = A, N, or corrected count rate R', example: 'A₀ = 800 Bq, t = 2 t_{½} ⇒ A = 800 e^{−2 ln 2} = 800 / 4 = 200 Bq' },
      ],
      points: [
        'Examiner trap: ALWAYS subtract background count rate BEFORE applying x = x₀ e^(−λt) or reading half-life from a received count-rate graph!',
        'Watch unit mismatch: if t_½ is given in years or days and A is needed in Bq (s⁻¹), convert t_½ to seconds FIRST before calculating λ.',
        'Evidence for randomness: irregular fluctuations in measured count rate over successive equal time intervals.',
      ],
    },
  ],

  '9702-24': [
    {
      code: '24.1',
      title: 'Production and use of ultrasound',
      summary:
        'A piezoelectric crystal transducer generates and detects high-frequency ultrasound pulses (> 20 kHz). Reflections at internal tissue boundaries depend on differences in specific acoustic impedance Z.',
      definitions: [
        {
          term: 'Piezoelectric effect',
          text: 'A piezoelectric crystal changes shape (deforms) when a p.d. is applied across it, and conversely generates an e.m.f. across opposite faces when its shape is deformed by an incoming wave.',
          keywords: ['changes shape', 'p.d. is applied', 'generates an e.m.f.', 'deformed'],
        },
        {
          term: 'Specific acoustic impedance (Z)',
          text: 'The product of the density ρ of a medium and the speed of sound c in that medium (Z = ρc).',
          keywords: ['product', 'density', 'speed of sound'],
        },
      ],
      equations: [
        { label: 'Acoustic impedance', expr: 'Z = ρc', note: 'Unit: kg m⁻² s⁻¹', example: 'soft tissue ρ = 1060 kg m⁻³, c = 1540 m s⁻¹ ⇒ Z ≈ 1.63 × 10⁶ kg m⁻² s⁻¹' },
        { label: 'Intensity reflection coefficient', expr: 'I_R / I₀ = (Z₁ − Z₂)² / (Z₁ + Z₂)²', note: '0 ≤ α ≤ 1; dimensionless ratio', example: 'Z₁ = 1.6 × 10⁶, Z₂ = 6.4 × 10⁶ ⇒ (4.8)² / (8.0)² = 0.36 (36% reflected)' },
        { label: 'Exponential attenuation', expr: 'I = I₀ e^(−μx)', note: 'μ = linear absorption/attenuation coefficient (m⁻¹)', example: 'I₀ = 100 W m⁻², μ = 10 m⁻¹, x = 0.10 m ⇒ I = 100 e⁻¹ ≈ 36.8 W m⁻²' },
      ],
      points: [
        'Transducer operation: an alternating p.d. at ultrasonic frequency makes the quartz crystal vibrate, emitting pulses into the body; between pulses, the same crystal receives reflected echoes, which deform it and generate a small alternating e.m.f.',
        'Why coupling gel is required: air has a tiny Z compared to skin, so without gel (Z₁ ≈ Z₂ mismatch), (Z₁ − Z₂)²/(Z₁ + Z₂)² ≈ 0.999 → almost 100% of ultrasound reflects off the skin and almost none enters the body.',
        'Echo depth trap: pulse travels down AND back, so total distance = 2d → depth d = ½ ct!',
      ],
      diagramIds: ['phys-a2-ultrasound-xray-pet'],
    },
    {
      code: '24.2',
      title: 'Production and use of X-rays',
      summary:
        'X-rays are produced when high-speed electrons accelerated through a large p.d. V strike a heavy metal target (e.g. tungsten) and rapidly decelerate (Bremsstrahlung).',
      equations: [
        { label: 'Minimum X-ray wavelength', expr: 'λ_min = hc / (eV)', note: 'When 100% of electron KE (eV) converts to one photon', example: 'V = 50 kV ⇒ λ_{min} = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (1.60 × 10⁻¹⁹ × 5.0 × 10⁴) ≈ 2.49 × 10⁻¹¹ m' },
        { label: 'X-ray attenuation', expr: 'I = I₀ e^(−μx)', note: 'Half-value thickness: x_½ = ln 2 / μ', example: 'μ = 0.693 cm⁻¹ ⇒ x_{½} = ln 2 / 0.693 = 1.00 cm (I halves per cm)' },
      ],
      points: [
        'Contrast in X-ray imaging: a good-contrast image shows a clear difference in transmitted intensity (darkening) between different tissues (e.g. bone has much higher μ than soft tissue; contrast media like barium absorb strongly in soft organs).',
        'Sharpness vs contrast: sharpness depends on small anode focal spot and collimated beam; contrast depends on photon energy (tube kV) and differences in μ.',
        'CT scanning (3D image): (1) multiple X-ray images are taken around a single thin slice/section from many different angles; (2) computer combines them (filtered back-projection) to build a 2D image of that slice; (3) the patient/scanner shifts along the axis and repeats to combine many 2D slices into a 3D image.',
      ],
    },
    {
      code: '24.3',
      title: 'PET scanning',
      summary:
        'Positron Emission Tomography (PET) uses a β⁺-emitting radiotracer absorbed by target tissue. Emitted positrons annihilate with tissue electrons to produce a pair of opposite γ-ray photons.',
      definitions: [
        {
          term: 'Tracer',
          text: 'A substance containing radioactive nuclei (specifically a β⁺ emitter for PET) that is introduced into the body and absorbed by the tissue being studied.',
          keywords: ['radioactive nuclei', 'β⁺', 'absorbed by the tissue'],
        },
        {
          term: 'Annihilation',
          text: 'The interaction between a particle (e.g. electron) and its antiparticle (positron) in which their mass converts completely into energy as a pair of gamma-ray photons, conserving mass–energy and momentum.',
          keywords: ['particle', 'antiparticle', 'gamma-ray photons', 'mass–energy', 'momentum'],
        },
      ],
      equations: [
        { label: 'Single γ-photon energy in PET', expr: 'E_γ = m_e c²   (2 E_γ = 2 m_e c²)', note: '≈ 8.20 × 10⁻¹⁴ J ≈ 0.511 MeV each', example: 'm_e = 9.11 × 10⁻³¹ kg ⇒ E_{γ} = 9.11 × 10⁻³¹ × (3.00 × 10⁸)² ≈ 8.20 × 10⁻¹⁴ J' },
      ],
      points: [
        'Why two photons travel in OPPOSITE directions (180° apart): initial momentum of the e⁻ + e⁺ pair is essentially zero, so by conservation of momentum, the two emitted γ-photons must have equal magnitude and opposite direction (and equal energy/frequency).',
        'Each photon carries energy m_e c² (NOT 2 m_e c²!) because total mass–energy 2 m_e c² is shared equally between the two photons.',
        'Detectors arranged in a ring record simultaneous arrival times Δt of the opposite γ-photons to pinpoint where along the line of response the annihilation occurred, building an image of tracer concentration.',
      ],
    },
  ],

  '9702-25': [
    {
      code: '25.1',
      title: 'Standard candles',
      summary:
        'Luminosity L is the total power radiated by a star, while radiant flux intensity F is the power received per unit area on Earth. Objects of known luminosity act as standard candles for measuring astronomical distances.',
      definitions: [
        {
          term: 'Luminosity (L)',
          text: 'The total power of electromagnetic radiation emitted by a star.',
          keywords: ['total power', 'radiation emitted'],
        },
        {
          term: 'Radiant flux intensity (F)',
          text: 'The power of radiation received per unit area perpendicular to the direction of travel at a distance d from the star (assuming uniform spherical emission and no absorption).',
          keywords: ['power', 'per unit area', 'distance'],
        },
        {
          term: 'Standard candle',
          text: 'An astronomical object of known luminosity used (with its measured radiant flux intensity F) to determine the distance to the galaxy containing it.',
          keywords: ['known luminosity', 'determine the distance'],
        },
      ],
      equations: [
        { label: 'Inverse-square flux law', expr: 'F = L / (4πd²)', note: 'F in W m⁻²; L in W; d in m', example: 'Sun: L = 3.83 × 10²⁶ W, d = 1.50 × 10¹¹ m ⇒ F ≈ 1.35 × 10³ W m⁻²' },
      ],
      points: [
        'Assumptions behind F = L/(4πd²): (1) star radiates uniformly in all directions (spherical wavefront area 4πd²), and (2) negligible absorption/scattering of radiation by interstellar dust/gas between star and Earth.',
        'Solving for distance: d = √(L / (4πF)).',
      ],
    },
    {
      code: '25.2',
      title: 'Stellar radii',
      summary:
        'By treating a star as a black-body radiator, Wien’s displacement law gives its surface temperature T from its peak wavelength λ_max, and the Stefan–Boltzmann law then gives its radius r from luminosity L.',
      equations: [
        { label: "Wien's displacement law", expr: 'λ_max ∝ 1 / T   (λ_max T = constant)', note: 'Higher T → shorter λ_max (bluer star)', example: 'T = 5800 K ⇒ λ_{max} = (2.90 × 10⁻³) / 5800 = 5.00 × 10⁻⁷ m (500 nm)' },
        { label: 'Stefan–Boltzmann law', expr: 'L = 4πσr²T⁴', note: 'σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴; T strictly in K', example: 'r = 7.0 × 10⁸ m, T = 5800 K ⇒ L ≈ 3.95 × 10²⁶ W' },
      ],
      points: [
        'Two-step radius recipe: (1) Find surface temperature T from the emission spectrum peak λ_max using Wien’s displacement law (λ_max T = 2.90 × 10⁻³ m K when given, or ratio λ₁T₁ = λ₂T₂); (2) substitute T and luminosity L into r = √(L / (4πσT⁴)).',
        'Notice the extreme T⁴ sensitivity: doubling surface temperature T at constant radius multiplies luminosity L by 2⁴ = 16!',
        'Strictly syllabus-aligned note: the 2025–2027 9702 syllabus uses Wien’s displacement law and Stefan–Boltzmann law to determine stellar radii (it does NOT require Hertzsprung–Russell diagram classification).',
      ],
      diagramIds: ['phys-a2-astro-wien-redshift'],
    },
    {
      code: '25.3',
      title: "Hubble's law and the Big Bang theory",
      summary:
        'Spectral lines from distant galaxies show an increase in wavelength (redshift). Combined with Hubble’s law (v ≈ H₀d), this provides key evidence for an expanding Universe originating from the Big Bang.',
      definitions: [
        {
          term: 'Redshift',
          text: 'The fractional increase in wavelength (decrease in frequency) of lines in the emission and absorption spectra from distant objects compared to their known laboratory values.',
          keywords: ['increase in wavelength', 'emission and absorption spectra', 'known laboratory values'],
        },
        {
          term: "Hubble's law",
          text: 'The recession speed v of a distant galaxy is directly proportional to its distance d from Earth: v ≈ H₀d.',
          keywords: ['recession speed', 'directly proportional', 'distance'],
        },
      ],
      equations: [
        { label: 'Doppler redshift (v ≪ c)', expr: 'Δλ / λ ≈ Δf / f ≈ v / c', note: 'λ, f = known laboratory values; Δλ = λ_obs − λ_lab', example: 'λ_{lab} = 500 nm, λ_{obs} = 505 nm (Δλ = 5 nm) ⇒ v ≈ (5 / 500) × 3.00 × 10⁸ = 3.00 × 10⁶ m s⁻¹' },
        { label: "Hubble's law (SI units)", expr: 'v ≈ H₀ d', note: 'H₀ in s⁻¹; v in m s⁻¹; d in m', example: 'H₀ = 2.3 × 10⁻¹⁸ s⁻¹, d = 1.0 × 10²⁴ m ⇒ v ≈ 2.3 × 10⁶ m s⁻¹' },
        { label: 'Estimated age of Universe', expr: 't ≈ 1 / H₀', note: 'From constant-expansion assumption d = vt', example: 'H₀ = 2.3 × 10⁻¹⁸ s⁻¹ ⇒ t ≈ 4.35 × 10¹⁷ s (≈ 13.8 billion years)' },
      ],
      points: [
        '2025–2027 syllabus wording: emission and absorption spectral lines from distant objects show an INCREASE in wavelength from their known (laboratory) values.',
        'Watch Δλ vs λ_obs carefully: Δλ = λ_observed − λ_known, and divide by the KNOWN laboratory wavelength λ (NOT λ_observed).',
        'Why redshift implies Big Bang: (1) galaxies are receding from us in all directions; (2) farther galaxies recede faster (v ∝ d) → space itself is expanding; (3) tracing expansion backwards in time implies all matter/space was once concentrated at a very small, dense, hot point (origin of the Big Bang).',
        'SI units only in 9702: you are only required to use SI units (H₀ in s⁻¹, v in m s⁻¹, d in m); if H₀ is quoted in km s⁻¹ Mpc⁻¹, the exam supplies conversion factors if needed.',
      ],
    },
  ],
};
