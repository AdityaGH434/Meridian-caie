import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International A Level Chemistry (9701) — 2025–2027 Syllabus (Version 2)
 * A2 Level Revision Notes: Physical & Inorganic Chemistry (Topics 23–28 strictly).
 * Source: official syllabus pp. 39–46, 77, 80, 85–87.
 */
export const CHEMISTRY_9701_A2_NOTES_PHYS_INORG: Record<string, SyllabusSubtopicNote[]> = {
  '9701-23': [
    {
      code: '23.1',
      title: 'Lattice energy and Born–Haber cycles',
      summary:
        'Born–Haber cycles apply Hess’s law to ionic solids (limited to +1 and +2 cations and −1 and −2 anions) using enthalpy changes of formation, atomisation, ionisation, electron affinity, and lattice energy.',
      definitions: [
        {
          term: 'Standard enthalpy change of atomisation, ΔH°_at',
          text: 'The enthalpy change when one mole of gaseous atoms is formed from the element in its standard state under standard conditions (298 K and 101 kPa).',
          keywords: ['one mole', 'gaseous atoms', 'standard state', '298 K', '101 kPa'],
        },
        {
          term: 'Lattice energy, ΔH°_latt',
          text: 'The enthalpy change when one mole of an ionic solid is formed from its gaseous ions under standard conditions (exothermic; always negative in Cambridge 9701).',
          keywords: ['one mole', 'ionic solid', 'gaseous ions', 'exothermic'],
        },
        {
          term: 'First electron affinity, EA₁',
          text: 'The enthalpy change when one mole of electrons is added to one mole of gaseous atoms to form one mole of gaseous 1− ions under standard conditions.',
          keywords: ['one mole', 'electrons', 'gaseous atoms', '1− ions'],
        },
      ],
      equations: [
        {
          label: 'Atomisation (e.g. Na / Cl₂)',
          expr: 'Na(s) → Na(g)   |   ½Cl₂(g) → Cl(g)',
          note: 'Always forms exactly 1 mol of gaseous atoms.',
        },
        {
          label: 'Lattice energy',
          expr: 'Mⁿ⁺(g) + Xⁿ⁻(g) → MX(s)   (ΔH°_latt < 0)',
          note: 'Gaseous ions → solid ionic lattice.',
        },
        {
          label: 'First & second electron affinity',
          expr: 'O(g) + e⁻ → O⁻(g) (EA₁ < 0)   |   O⁻(g) + e⁻ → O²⁻(g) (EA₂ > 0)',
          note: 'EA₂ is endothermic due to repulsion between O⁻ and incoming e⁻.',
        },
        {
          label: 'Born–Haber cycle (Hess’s law)',
          expr: 'ΔH°_f = ΔH°_at(M) + ΔH°_at(X) + ΣIE + ΣEA + ΔH°_latt',
          note: 'Multiply ΔH°_at, IE, or EA by the stoichiometric number of moles in the formula.',
          example: 'NaCl: +107 + 121 + 496 + (−349) + (−786) = −411 kJ mol⁻¹',
        },
      ],
      table: {
        caption: 'Factors affecting electron affinity (Groups 16 & 17) and lattice energy',
        headers: ['Property', 'Key factor', 'Trend / Explanation'],
        rows: [
          ['First EA (Group 17)', 'Cl most exothermic (−349 kJ mol⁻¹)', 'Down the group from Cl to I, atomic radius and shielding increase, so attraction for incoming e⁻ decreases (EA less exothermic). F is less exothermic than Cl due to strong electron–electron repulsion in the small 2p sub-shell.'],
          ['First EA (Group 16)', 'S more exothermic than O', 'Same pattern: O has very small 2p sub-shell causing repulsion with incoming e⁻; from S down, radius/shielding increase so EA becomes less exothermic.'],
          ['Magnitude of ΔH°_latt', 'Ionic charge', 'Higher ionic charges (e.g. Mg²⁺O²⁻ vs Na⁺Cl⁻) give stronger electrostatic attraction between oppositely charged ions → much more exothermic ΔH°_latt.'],
          ['Magnitude of ΔH°_latt', 'Ionic radius', 'Smaller ionic radii (shorter inter-ionic distance) give stronger electrostatic attraction → more exothermic ΔH°_latt (e.g. MgO > CaO > BaO).'],
        ],
      },
      points: [
        'For diatomic gases like Cl₂, the enthalpy of atomisation ΔH°_at(Cl) equals half the bond energy: ½ E(Cl–Cl).',
        'For MgCl₂, include IE₁ + IE₂ for Mg, 2 × ΔH°_at(Cl), and 2 × EA₁(Cl) when forming 1 mol of MgCl₂(s).',
        'Because lattice energy is defined as gas-phase ions → solid lattice, ΔH°_latt is always exothermic (negative).',
      ],
      diagramIds: ['born-haber-cycle'],
    },
    {
      code: '23.2',
      title: 'Enthalpies of solution and hydration',
      summary:
        'Dissolving an ionic solid in water balances the endothermic breaking of the ionic lattice against the exothermic hydration of gaseous ions.',
      definitions: [
        {
          term: 'Standard enthalpy change of hydration, ΔH°_hyd',
          text: 'The enthalpy change when one mole of gaseous ions dissolves in water to form one mole of aqueous ions under standard conditions (always exothermic).',
          keywords: ['one mole', 'gaseous ions', 'aqueous ions', 'exothermic'],
        },
        {
          term: 'Standard enthalpy change of solution, ΔH°_sol',
          text: 'The enthalpy change when one mole of an ionic solid dissolves in sufficient water to form a very dilute solution (so that further dilution causes no enthalpy change) under standard conditions.',
          keywords: ['one mole', 'ionic solid', 'very dilute solution', 'no enthalpy change'],
        },
      ],
      equations: [
        {
          label: 'Solution–hydration energy cycle',
          expr: 'ΔH°_sol = −ΔH°_latt + ΣΔH°_hyd',
          note: 'Or equivalently: ΔH°_latt + ΔH°_sol = ΣΔH°_hyd.',
          example: 'NaCl: −(−786) + (−406 − 378) = +786 − 784 = +2 kJ mol⁻¹',
        },
      ],
      points: [
        'Use the stoichiometry of the ionic solid: for MgCl₂(s), ΣΔH°_hyd = ΔH°_hyd(Mg²⁺) + 2ΔH°_hyd(Cl⁻).',
        'The magnitude of ΔH°_hyd becomes more exothermic with higher ionic charge and smaller ionic radius because ion–dipole attractions between the ion and polar H₂O molecules are stronger.',
        'If ΔH°_sol is negative or only slightly positive, the solid is generally soluble (entropy also favours dissolving; see 23.3–23.4).',
      ],
      diagramIds: ['solution-hydration-cycle'],
    },
    {
      code: '23.3',
      title: 'Entropy change, ΔS',
      summary:
        'Entropy measures the dispersal of particles and their energy. Greater disorder gives higher entropy (more positive S°).',
      definitions: [
        {
          term: 'Entropy, S',
          text: 'A measure of the number of possible arrangements of the particles and their energy in a given system.',
          keywords: ['number of possible arrangements', 'particles', 'energy'],
        },
      ],
      equations: [
        {
          label: 'Standard entropy change of reaction',
          expr: 'ΔS° = ΣS°(products) − ΣS°(reactants)',
          note: 'Units: J K⁻¹ mol⁻¹. Note that use of ΔS°_total = ΔS°_surr + ΔS°_sys is not required in 9701.',
          example: 'H₂(g) + ½O₂(g) → H₂O(l): 70 − [131 + ½(205)] = −163.5 J K⁻¹ mol⁻¹',
        },
      ],
      table: {
        caption: 'Predicting the sign of ΔS for physical and chemical changes',
        headers: ['Change', 'Sign of ΔS', 'Reason'],
        rows: [
          ['Solid → liquid → gas (melting, boiling)', 'Positive (+)', 'Particles become more disordered with more possible arrangements of particles and energy.'],
          ['Dissolving an ionic solid', 'Usually positive (+)', 'Orderly lattice breaks into freely moving aqueous ions (exceptions exist when highly charged ions order water molecules strongly).'],
          ['Increase in temperature', 'Positive (+)', 'Particles have higher kinetic energy and more ways to distribute that energy across energy levels.'],
          ['Increase in moles of gas (Δn_gas > 0)', 'Positive (+)', 'More gas molecules provide significantly more possible arrangements of particles and energy.'],
          ['Freezing, condensation, or Δn_gas < 0', 'Negative (−)', 'System becomes more ordered with fewer arrangements.'],
        ],
      },
      points: [
        'All standard entropies S° are positive (0 only for a perfect crystal at 0 K) and must be multiplied by stoichiometric coefficients.',
        'Always watch unit mismatch: S° and ΔS° are quoted in J K⁻¹ mol⁻¹, whereas ΔH° is quoted in kJ mol⁻¹.',
      ],
    },
    {
      code: '23.4',
      title: 'Gibbs free energy change, ΔG',
      summary:
        'Gibbs free energy combines enthalpy and entropy changes to determine thermodynamic feasibility at temperature T (in kelvin).',
      definitions: [
        {
          term: 'Thermodynamic feasibility',
          text: 'A reaction or process is feasible (spontaneous) when ΔG < 0 (negative) at the specified temperature T.',
          keywords: ['ΔG < 0', 'negative', 'feasible'],
        },
      ],
      equations: [
        {
          label: 'Gibbs equation',
          expr: 'ΔG° = ΔH° − TΔS°',
          note: 'Convert ΔS° to kJ K⁻¹ mol⁻¹ (÷ 1000) or ΔH° to J mol⁻¹ (× 1000). T must be in K.',
          example: 'ΔH° = +178 kJ mol⁻¹, ΔS° = +0.160 kJ K⁻¹ mol⁻¹, T = 298 K ⇒ ΔG° = +178 − 47.7 = +130.3 kJ mol⁻¹',
        },
        {
          label: 'Crossover temperature (ΔG° = 0)',
          expr: 'T = ΔH° / ΔS°',
          note: 'Gives the temperature at which feasibility changes sign (with matching energy units).',
          example: 'ΔH° = +178 kJ mol⁻¹, ΔS° = +0.160 kJ K⁻¹ mol⁻¹ ⇒ T = 178 / 0.160 = 1112.5 K',
        },
      ],
      table: {
        caption: 'Effect of temperature on feasibility (ΔG° = ΔH° − TΔS°)',
        headers: ['ΔH°', 'ΔS°', 'ΔG° = ΔH° − TΔS°', 'Feasibility'],
        rows: [
          ['Negative (−)', 'Positive (+)', 'Always negative (−)', 'Feasible at all temperatures'],
          ['Positive (+)', 'Negative (−)', 'Always positive (+)', 'Never feasible at any temperature'],
          ['Negative (−)', 'Negative (−)', 'Negative when T < ΔH°/ΔS°', 'Feasible at low temperatures only'],
          ['Positive (+)', 'Positive (+)', 'Negative when T > ΔH°/ΔS°', 'Feasible at high temperatures only'],
        ],
      },
      points: [
        'A negative ΔG° does not guarantee an observable reaction rate — the activation energy E_a may still be very high.',
        'At 25 °C, use T = 298 K. Do not forget to convert °C to K before substituting into the Gibbs equation.',
      ],
    },
  ],

  '9701-24': [
    {
      code: '24.1',
      title: 'Electrolysis',
      summary:
        'Quantitative electrolysis links electric current, time, Faraday’s constant, and the Avogadro constant to predict the identity and amount of substances liberated at each electrode.',
      equations: [
        {
          label: 'Quantity of charge',
          expr: 'Q = It',
          note: 'Q in coulombs (C), I in amperes (A), t in seconds (s).',
          example: 'I = 2.00 A, t = 30 min (1800 s) ⇒ Q = 2.00 × 1800 = 3600 C',
        },
        {
          label: 'Faraday constant relationship',
          expr: 'F = Le',
          note: 'F = 9.65 × 10⁴ C mol⁻¹, L = 6.022 × 10²³ mol⁻¹, |e| = 1.60 × 10⁻¹⁹ C.',
          example: '6.022 × 10²³ × 1.602 × 10⁻¹⁹ ≈ 9.65 × 10⁴ C mol⁻¹',
        },
        {
          label: 'Moles of electrons transferred',
          expr: 'n(e⁻) = Q / F = It / F',
          note: 'Relate n(e⁻) to moles of product using the balanced half-equation (e.g. Cu²⁺ + 2e⁻ → Cu).',
          example: 'Q = 19 300 C, F = 9.65 × 10⁴ C mol⁻¹ ⇒ n(e⁻) = 0.200 mol (0.100 mol Cu)',
        },
      ],
      table: {
        caption: 'Predicting products of electrolysis',
        headers: ['Factor', 'Cathode (−) reduction', 'Anode (+) oxidation'],
        rows: [
          ['Molten electrolyte', 'Cation is reduced to the metal (e.g. Na⁺ + e⁻ → Na).', 'Anion is oxidised to the non-metal (e.g. 2Cl⁻ → Cl₂ + 2e⁻).'],
          ['Aqueous electrolyte (position in redox series / E°)', 'Species with more positive E° is preferentially reduced (H₂ evolved instead of reactive metals like Na, K, Mg, Ca, Al).', 'Species with less positive (more negative) E° is preferentially oxidised (usually 4OH⁻ → O₂ + 2H₂O + 4e⁻ in dilute solutions).'],
          ['Concentration effect', 'High [metal ion] can favour reduction if E° values are close.', 'In concentrated Cl⁻(aq), Cl₂(g) is liberated preferentially over O₂(g) despite E°(Cl₂/Cl⁻) = +1.36 V vs +1.23 V.'],
        ],
      },
      points: [
        'Electrolytic determination of the Avogadro constant L: electrolyse aqueous CuSO₄ using pure weighed copper electrodes at a constant measured current I for a measured time t.',
        'Find the mass of copper deposited on the cathode (or lost from the anode), compute n(Cu) = m / 63.5, then n(e⁻) = 2 × n(Cu), and total charge Q = It.',
        'Calculate F = Q / n(e⁻) and then L = F / e using |e| = 1.60 × 10⁻¹⁹ C.',
      ],
    },
    {
      code: '24.2',
      title: 'Standard electrode potentials E°, standard cell potentials E°_cell and the Nernst equation',
      summary:
        'All standard electrode (reduction) potentials are measured at 298 K, 101 kPa, and 1.00 mol dm⁻³ ion concentrations against the standard hydrogen electrode (SHE).',
      definitions: [
        {
          term: 'Standard electrode (reduction) potential, E°',
          text: 'The e.m.f. (voltage) of a half-cell measured relative to the standard hydrogen electrode under standard conditions (298 K, 101 kPa, 1.00 mol dm⁻³ solution concentrations), with the half-equation written as a reduction.',
          keywords: ['standard hydrogen electrode', '298 K', '101 kPa', '1.00 mol dm⁻³', 'reduction'],
        },
        {
          term: 'Standard cell potential, E°_cell',
          text: 'The difference between the standard electrode potentials of the two half-cells: E°_cell = E°(positive / reduction half-cell) − E°(negative / oxidation half-cell).',
          keywords: ['difference', 'standard electrode potentials', 'reduction', 'oxidation'],
        },
      ],
      equations: [
        {
          label: 'Standard cell potential',
          expr: 'E°_cell = E°(cathode / more positive) − E°(anode / more negative)',
          note: 'A reaction is feasible under standard conditions when E°_cell > 0.',
          example: 'Cu²⁺/Cu (+0.34 V) vs Zn²⁺/Zn (−0.76 V) ⇒ E°cell = +0.34 − (−0.76) = +1.10 V',
        },
        {
          label: 'Nernst equation (at 298 K)',
          expr: 'E = E° + (0.059 / z) log₁₀([oxidised species] / [reduced species])',
          note: 'z = electrons transferred. For solid metals/gases at 101 kPa, treat activity as 1 (e.g. [Cu(s)] = 1).',
          example: 'Cu²⁺ + 2e⁻ ⇌ Cu, [Cu²⁺] = 0.010 mol dm⁻³ (z = 2) ⇒ E = +0.34 + (0.059/2) log₁₀(0.010) = +0.281 V',
        },
        {
          label: 'Gibbs free energy and cell potential',
          expr: 'ΔG° = −nE°_cell F',
          note: 'n = mol of electrons transferred in the overall equation; F = 9.65 × 10⁴ C mol⁻¹; gives ΔG° in J mol⁻¹.',
          example: 'n = 2, E°cell = +1.10 V ⇒ ΔG° = −2 × 1.10 × 9.65 × 10⁴ = −212.3 kJ mol⁻¹',
        },
      ],
      table: {
        caption: 'Key standard electrode (reduction) potentials at 298 K (syllabus Data section pp. 85–87)',
        headers: ['Half-equation (reduction)', 'E° / V', 'Role'],
        rows: [
          ['S₂O₈²⁻ + 2e⁻ ⇌ 2SO₄²⁻', '+2.01', 'Very strong oxidising agent'],
          ['MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O', '+1.52', 'Strong oxidising agent (acidic)'],
          ['Cr₂O₇²⁻ + 14H⁺ + 6e⁻ ⇌ 2Cr³⁺ + 7H₂O', '+1.33', 'Oxidising agent (acidic)'],
          ['Ag⁺ + e⁻ ⇌ Ag', '+0.80', 'Moderate oxidising agent'],
          ['Fe³⁺ + e⁻ ⇌ Fe²⁺', '+0.77', 'Ion/ion redox half-cell (Pt electrode)'],
          ['I₂ + 2e⁻ ⇌ 2I⁻', '+0.54', 'Iodine/iodide half-cell'],
          ['Cu²⁺ + 2e⁻ ⇌ Cu', '+0.34', 'Positive pole vs Zn'],
          ['2H⁺ + 2e⁻ ⇌ H₂', '0.00', 'SHE reference (Pt electrode)'],
          ['Zn²⁺ + 2e⁻ ⇌ Zn', '−0.76', 'Negative pole vs Cu; strong reducing agent'],
        ],
      },
      points: [
        'SHE conditions: H₂(g) at 101 kPa, 1.00 mol dm⁻³ H⁺(aq) (e.g. 0.50 mol dm⁻³ H₂SO₄ or 1.00 mol dm⁻³ HCl), platinum (Pt) inert electrode coated with platinum black, 298 K.',
        'Half-cell setups: metal/metal ion uses a metal rod dipped in 1.00 mol dm⁻³ ion solution; non-metal/ion (e.g. Cl₂/Cl⁻) and ion/ion (e.g. Fe³⁺/Fe²⁺) use an inert Pt electrode with both species at 1.00 mol dm⁻³ (and gas at 101 kPa).',
        'Electrons always flow through the external wire from the more negative E° electrode (anode, oxidation) to the more positive E° electrode (cathode, reduction). A salt bridge (e.g. filter paper soaked in KNO₃(aq)) completes the circuit.',
        'Qualitatively, increasing [oxidised species] shifts the reduction equilibrium right so E becomes more positive; decreasing [oxidised species] makes E less positive (more negative).',
        'For Cu²⁺(aq) + 2e⁻ ⇌ Cu(s), z = 2 and E = +0.34 + (0.059/2) log₁₀[Cu²⁺]. For Fe³⁺(aq) + e⁻ ⇌ Fe²⁺(aq), z = 1 and E = +0.77 + 0.059 log₁₀([Fe³⁺]/[Fe²⁺]).',
        'Do not multiply E° values when multiplying half-equations to balance electrons; E° is an intensive property.',
      ],
      diagramIds: ['electrochemical-cell'],
    },
  ],

  '9701-25': [
    {
      code: '25.1',
      title: 'Acids and bases',
      summary:
        'Quantitative acid–base equilibria cover conjugate pairs, pH, K_a, pK_a, K_w, buffer solutions, solubility product K_sp, and the common ion effect. (K_b and K_w = K_a × K_b are not tested.)',
      definitions: [
        {
          term: 'Conjugate acid–base pair',
          text: 'Two species related to each other by the transfer of a single proton (H⁺). A Brønsted–Lowry acid loses H⁺ to form its conjugate base; a base gains H⁺ to form its conjugate acid.',
          keywords: ['single proton', 'H⁺', 'conjugate base', 'conjugate acid'],
        },
        {
          term: 'Buffer solution',
          text: 'A solution that resists changes in pH when small amounts of acid (H⁺) or alkali (OH⁻) are added.',
          keywords: ['resists changes in pH', 'small amounts', 'acid', 'alkali'],
        },
        {
          term: 'Solubility product, K_sp',
          text: 'The equilibrium constant for a saturated solution of a sparingly soluble ionic solid, equal to the product of the molar concentrations of its ions in solution raised to the power of their stoichiometric coefficients.',
          keywords: ['saturated solution', 'sparingly soluble', 'product', 'concentrations', 'stoichiometric'],
        },
      ],
      equations: [
        {
          label: 'pH and [H⁺]',
          expr: 'pH = −log₁₀[H⁺(aq)]   |   [H⁺(aq)] = 10^(−pH)',
          note: 'Units of [H⁺]: mol dm⁻³. pH has no units.',
          example: '[H⁺] = 0.010 mol dm⁻³ ⇒ pH = 2.00; pH = 3.00 ⇒ [H⁺] = 1.0 × 10⁻³ mol dm⁻³',
        },
        {
          label: 'Ionic product of water, K_w',
          expr: 'K_w = [H⁺(aq)][OH⁻(aq)] = 1.00 × 10⁻¹⁴ mol² dm⁻⁶  (at 298 K)',
          note: 'For strong alkalis: [H⁺] = K_w / [OH⁻].',
          example: '0.10 mol dm⁻³ NaOH ⇒ [H⁺] = 1.0 × 10⁻¹⁴ / 0.10 = 1.0 × 10⁻¹³ ⇒ pH = 13.0',
        },
        {
          label: 'Acid dissociation constant K_a & pK_a',
          expr: 'K_a = [H⁺][A⁻] / [HA]   |   pK_a = −log₁₀K_a',
          note: 'Weak acid assumption: [H⁺] = [A⁻] and [HA]_eqm ≈ [HA]_initial ⇒ [H⁺] = √(K_a × [HA]).',
          example: '[HA] = 0.10 mol dm⁻³, Kₐ = 1.0 × 10⁻⁵ (pKₐ = 5.0) ⇒ [H⁺] = √(10⁻⁶) = 1.0 × 10⁻³ ⇒ pH = 3.0',
        },
        {
          label: 'Acidic buffer pH',
          expr: '[H⁺] = K_a × ([HA] / [A⁻])   |   pH = pK_a + log₁₀([A⁻] / [HA])',
          note: 'Valid when HA and A⁻ are present in comparable high concentrations.',
          example: 'pKₐ = 4.76, [A⁻] = [HA] = 0.20 mol dm⁻³ ⇒ pH = 4.76 + log₁₀(1) = 4.76',
        },
        {
          label: 'Solubility product, K_sp (general M_aX_b)',
          expr: 'M_aX_b(s) ⇌ aM^(b+)(aq) + bX^(a−)(aq)   ⇒   K_sp = [M^(b+)]^a [X^(a−)]^b',
          note: 'Omit the solid [M_aX_b(s)]. Units depend on a + b: (mol dm⁻³)^(a+b).',
          example: 'AgCl (s = 1.3 × 10⁻⁵ mol dm⁻³) ⇒ K_sp = (1.3 × 10⁻⁵)² = 1.69 × 10⁻¹⁰ mol² dm⁻⁶',
        },
      ],
      table: {
        caption: 'Buffer preparation and action',
        headers: ['Scenario', 'Composition / Reaction', 'Explanation'],
        rows: [
          ['Making an acidic buffer', 'Weak acid HA + its salt (e.g. CH₃COOH + CH₃COONa)', 'Or partially neutralise excess weak acid with a strong alkali (NaOH).'],
          ['Small amount of H⁺ added', 'CH₃COO⁻ + H⁺ → CH₃COOH', 'Conjugate base removes added H⁺; [HA]/[A⁻] ratio changes very little, so pH stays almost constant.'],
          ['Small amount of OH⁻ added', 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O', 'Weak acid neutralises added OH⁻; [HA]/[A⁻] ratio changes very little.'],
          ['Blood pH buffer (HCO₃⁻)', 'H₂CO₃(aq) ⇌ H⁺(aq) + HCO₃⁻(aq)   (H₂CO₃ ⇌ CO₂ + H₂O)', 'Added H⁺ shifts left (removed by HCO₃⁻); added OH⁻ reacts with H⁺/H₂CO₃ shifting right to replace H⁺. Keeps blood pH ≈ 7.4.'],
        ],
      },
      points: [
        'For a strong monoprotic acid (e.g. HCl), [H⁺] = [acid]; for H₂SO₄ (diprotic if fully dissociated), [H⁺] = 2[acid].',
        'Common ion effect: adding a soluble salt sharing an ion (e.g. NaCl to saturated AgCl) increases [Cl⁻]. Since K_sp = [Ag⁺][Cl⁻] is constant at fixed T, equilibrium shifts left and AgCl precipitates, reducing its solubility.',
        'Precipitation occurs if the ionic product exceeds K_sp.',
        'Never include [H₂O] in K_a, K_w, or solid concentrations in K_sp expressions.',
      ],
    },
    {
      code: '25.2',
      title: 'Partition coefficients',
      summary:
        'A partition coefficient K_pc describes how a solute distributes itself at equilibrium between two immiscible liquid solvents when in the same physical state in both.',
      definitions: [
        {
          term: 'Partition coefficient, K_pc',
          text: 'The equilibrium constant representing the ratio of the equilibrium concentrations of a solute in two immiscible solvents, provided the solute is in the same physical state (same molecular form) in both solvents.',
          keywords: ['ratio', 'equilibrium concentrations', 'two immiscible solvents', 'same physical state'],
        },
      ],
      equations: [
        {
          label: 'Partition coefficient expression',
          expr: 'K_pc = [X(solvent 1)] / [X(solvent 2)]',
          note: 'Always specify which solvent is the numerator as defined in the question. Dimensionless when concentrations share the same units.',
          example: '[X(hexane)] = 0.80, [X(water)] = 0.020 mol dm⁻³ ⇒ K_pc = 0.80 / 0.020 = 40',
        },
      ],
      points: [
        'For successive extractions, remember to convert concentration to moles using each layer’s volume (n = cV) before applying K_pc.',
        'Polarity controls K_pc: a polar/hydrogen-bonding solute is more soluble in a polar solvent (e.g. water), while a non-polar solute (e.g. I₂) is much more soluble in a non-polar organic solvent (e.g. hexane).',
        'If a solute dissociates or dimerises in one solvent, the simple K_pc expression does not hold without accounting for the same molecular state.',
      ],
    },
  ],

  '9701-26': [
    {
      code: '26.1',
      title: 'Simple rate equations, orders of reaction and rate constants',
      summary:
        'Rate equations are determined solely from experimental data (initial rates or concentration–time graphs), never from the stoichiometric equation.',
      definitions: [
        {
          term: 'Order of reaction (with respect to a species)',
          text: 'The power to which the concentration of that reactant is raised in the experimentally determined rate equation. Overall order = sum of individual orders (m + n).',
          keywords: ['power', 'concentration', 'experimentally determined', 'rate equation'],
        },
        {
          term: 'Half-life, t₁/₂',
          text: 'The time taken for the concentration of a reactant to fall to half of its initial value. For a first-order reaction, t₁/₂ is constant and independent of initial concentration.',
          keywords: ['time taken', 'half', 'first-order', 'constant', 'independent'],
        },
        {
          term: 'Rate-determining step (RDS)',
          text: 'The slowest step in a multi-step reaction mechanism; it determines the overall rate and the species appearing in the rate equation.',
          keywords: ['slowest step', 'multi-step', 'rate equation'],
        },
        {
          term: 'Intermediate',
          text: 'A species formed in one step of a reaction mechanism and consumed in a later step, so it does not appear in the overall equation.',
          keywords: ['formed', 'consumed', 'does not appear in the overall equation'],
        },
      ],
      equations: [
        {
          label: 'Rate equation (m, n = 0, 1 or 2)',
          expr: 'rate = k[A]^m[B]^n',
          note: 'k depends only on temperature (and presence of a catalyst); it is independent of concentration.',
          example: 'm = 1, n = 2, k = 0.50 dm⁶ mol⁻² s⁻¹, [A] = 0.20, [B] = 0.10 ⇒ rate = 1.0 × 10⁻³ mol dm⁻³ s⁻¹',
        },
        {
          label: 'First-order rate constant from half-life',
          expr: 'k = 0.693 / t₁/₂',
          note: 'Derived from ln 2 / t₁/₂. Units of k: s⁻¹ (or min⁻¹ matching t₁/₂).',
          example: 't₁/₂ = 100 s ⇒ k = 0.693 / 100 = 6.93 × 10⁻³ s⁻¹',
        },
      ],
      table: {
        caption: 'Orders of reaction, graphical signatures, and units of k',
        headers: ['Order', 'Conc.–time graph', 'Rate–conc. graph', 'Half-life t₁/₂', 'Units of k'],
        rows: [
          ['0', 'Straight line, negative slope (constant rate)', 'Horizontal line (rate = k)', 'Decreases as [A] falls', 'mol dm⁻³ s⁻¹'],
          ['1', 'Exponential decay curve', 'Straight line through origin (slope = k)', 'Constant (independent of [A])', 's⁻¹'],
          ['2', 'Steeper curve flattening faster', 'Upward parabola (rate ∝ [A]²)', 'Increases (doubles) as [A] halves', 'dm³ mol⁻¹ s⁻¹'],
          ['3 (overall)', '—', '—', '—', 'dm⁶ mol⁻² s⁻¹'],
        ],
      },
      points: [
        'Initial rates method: compare two runs where only one reactant concentration changes. If [A] doubles and rate is unchanged → 0 order; rate doubles → 1st order; rate quadruples → 2nd order.',
        'To check 1st order from a concentration–time graph, measure at least two successive half-lives (e.g. 100% → 50% and 50% → 25%) and show they are equal.',
        'Deducing a mechanism: the species in the rate equation (with their powers) must match the stoichiometry of the RDS (or the RDS plus any fast pre-equilibrium steps before it).',
        'Increasing temperature increases the rate constant k exponentially because a much greater proportion of particles have energy E ≥ E_a (and collision frequency rises slightly).',
      ],
      diagramIds: ['kinetics-order-graphs'],
    },
    {
      code: '26.2',
      title: 'Homogeneous and heterogeneous catalysts',
      summary:
        'Catalysts provide an alternative reaction pathway with a lower activation energy E_a without being used up overall.',
      table: {
        caption: 'Syllabus examples of heterogeneous and homogeneous catalysis',
        headers: ['Type', 'Phase', 'Mode of action', 'Required 9701 examples'],
        rows: [
          [
            'Heterogeneous',
            'Different phase from reactants (usually solid catalyst with gaseous reactants)',
            '1. Adsorption of reactant molecules onto active sites on the catalyst surface; 2. Weakening of bonds inside adsorbed reactants (and bringing them closer in favourable orientation); 3. Reaction occurs and desorption of product molecules from the surface.',
            'Fe catalyst in Haber process (N₂ + 3H₂ ⇌ 2NH₃). Pd, Pt, Rh honeycomb catalytic converter removing NO_x (2CO + 2NO → 2CO₂ + N₂).',
          ],
          [
            'Homogeneous',
            'Same phase as reactants',
            'Catalyst is used up in one step (forming an intermediate) and regenerated in a subsequent step.',
            'Atmospheric NO/NO₂ catalysing SO₂ oxidation: SO₂ + NO₂ → SO₃ + NO; NO + ½O₂ → NO₂. Fe²⁺ or Fe³⁺ catalysing S₂O₈²⁻ + 2I⁻ → 2SO₄²⁻ + I₂.',
          ],
        ],
      },
      equations: [
        {
          label: 'Fe²⁺ catalysis of I⁻ / S₂O₈²⁻ (two steps)',
          expr: 'Step 1: S₂O₈²⁻ + 2Fe²⁺ → 2SO₄²⁻ + 2Fe³⁺   |   Step 2: 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂',
          note: 'Both steps involve oppositely charged ions (lower E_a than two negative ions colliding). Fe³⁺ can also act as the catalyst starting with Step 2.',
        },
        {
          label: 'NO₂ catalysis of atmospheric SO₂ oxidation',
          expr: 'SO₂ + NO₂ → SO₃ + NO   |   NO + ½O₂ → NO₂',
          note: 'Overall: SO₂ + ½O₂ → SO₃ (NO₂ regenerated).',
        },
      ],
      points: [
        'For the uncatalysed S₂O₈²⁻ + 2I⁻ reaction, two negatively charged ions repel each other, causing a very high activation energy.',
        'In heterogeneous catalysis, do not write "absorption" — the required Cambridge keyword is "adsorption" (surface binding).',
      ],
    },
  ],

  '9701-27': [
    {
      code: '27.1',
      title: 'Similarities and trends in the properties of the Group 2 metals, magnesium to barium, and their compounds',
      summary:
        'A2 Group 2 explains two classic AS trends using charge density, anion polarisation, lattice energy, and hydration enthalpy.',
      table: {
        caption: 'Group 2 thermal stability and solubility trends (Mg → Ba)',
        headers: ['Property', 'Trend down group (Mg → Ba)', 'A2 Explanation'],
        rows: [
          [
            'Thermal stability of nitrates and carbonates',
            'Increases (higher decomposition temperature)',
            'Down Group 2, ionic charge stays +2 while cation radius increases (lower charge density). Larger cations polarise (distort the electron cloud of) the large NO₃⁻ or CO₃²⁻ anion less, weakening the N–O or C–O bonds less, so more heat energy is needed to decompose them.',
          ],
          [
            'Solubility of hydroxides, M(OH)₂',
            'Increases (Mg(OH)₂ sparingly soluble → Ba(OH)₂ soluble)',
            'ΔH°_sol = −ΔH°_latt + ΣΔH°_hyd. OH⁻ is relatively small, so lattice energy ΔH°_latt decreases in magnitude faster than ΔH°_hyd down the group. Therefore ΔH°_sol becomes more exothermic (less endothermic), increasing solubility.',
          ],
          [
            'Solubility of sulfates, MSO₄',
            'Decreases (MgSO₄ soluble → BaSO₄ insoluble)',
            'SO₄²⁻ is very large, so ΔH°_latt is dominated by r(SO₄²⁻) and changes very little down the group, while ΔH°_hyd of M²⁺ decreases in magnitude significantly. Therefore ΔH°_sol becomes more endothermic (less exothermic), decreasing solubility.',
          ],
        ],
      },
      equations: [
        {
          label: 'Thermal decomposition',
          expr: 'MCO₃(s) → MO(s) + CO₂(g)   |   2M(NO₃)₂(s) → 2MO(s) + 4NO₂(g) + O₂(g)',
          note: 'Brown fumes of NO₂(g) are observed on heating Group 2 nitrates.',
        },
        {
          label: 'Enthalpy change of solution',
          expr: 'ΔH°_sol = ΔH°_hyd(M²⁺) + ΔH°_hyd(anion) − ΔH°_latt',
          note: 'Watch signs: ΔH°_latt is negative, so −ΔH°_latt is positive (endothermic lattice breaking).',
          example: 'Mg(OH)₂: −1920 + 2(−460) − (−2990) = +150 kJ mol⁻¹',
        },
      ],
      points: [
        'Always specify that the larger cation polarises the large anion less — never say the anion is polarised by itself or that the cation is polarised.',
        'For solubility comparisons, explicitly compare the relative magnitudes of the decreases in |ΔH°_latt| and |ΔH°_hyd|.',
      ],
      diagramIds: ['solution-hydration-cycle'],
    },
  ],

  '9701-28': [
    {
      code: '28.1',
      title: 'General physical and chemical properties of the first row of transition elements, titanium to copper',
      summary:
        'First-row transition elements (Ti to Cu) form one or more stable ions with incomplete 3d orbitals, explaining variable oxidation states, catalysis, complex formation, and colour.',
      definitions: [
        {
          term: 'Transition element',
          text: 'A d-block element which forms one or more stable ions with incomplete d orbitals.',
          keywords: ['d-block element', 'stable ions', 'incomplete d orbitals'],
        },
      ],
      table: {
        caption: 'Characteristic transition element properties and their origin',
        headers: ['Property', 'Origin / Explanation'],
        rows: [
          ['Variable oxidation states', 'The 3d and 4s sub-shells have very similar energies, so successive electrons can be removed from both sub-shells without a huge jump in ionisation energy.'],
          ['Catalytic behaviour', 'Able to adopt more than one stable oxidation state (homogeneous catalysis via redox cycling) and have vacant, energetically accessible d orbitals to form dative bonds with ligands/reactants (heterogeneous adsorption).'],
          ['Complex ion formation', 'Have vacant, energetically accessible d orbitals that can accept lone pairs of electrons from ligands to form dative (coordinate) covalent bonds.'],
          ['Coloured compounds', 'In complexes, degenerate d orbitals split into non-degenerate sets separated by ΔE; electrons absorb visible light photons to jump between sets (see 28.3).'],
        ],
      },
      points: [
        'Scandium (only Sc³⁺: [Ar], empty 3d⁰) and zinc (only Zn²⁺: [Ar] 3d¹⁰, full 3d sub-shell) are d-block elements but NOT transition elements.',
        'Orbital shapes: 3d_xy has four lobes lying in the xy-plane between the x- and y-axes; 3d_z² has two lobes along the z-axis plus a doughnut-shaped torus ring in the xy-plane.',
        'When forming cations from transition metals, always remove 4s electrons BEFORE 3d electrons (e.g. Fe: [Ar] 3d⁶ 4s² → Fe³⁺: [Ar] 3d⁵).',
        'Abnormal ground-state atoms: Cr is [Ar] 3d⁵ 4s¹ and Cu is [Ar] 3d¹⁰ 4s¹.',
      ],
      diagramIds: ['d-orbital-shapes'],
    },
    {
      code: '28.2',
      title: 'General characteristic chemical properties: ligands, geometries, ligand exchange, and redox titrations',
      summary:
        'Transition metal ions form complex ions with monodentate, bidentate, and polydentate ligands, undergo ligand exchange reactions, and participate in stoichiometric redox titrations.',
      definitions: [
        {
          term: 'Ligand',
          text: 'A species (ion or neutral molecule) that contains a lone pair of electrons that forms a dative (coordinate) covalent bond to a central metal atom or ion.',
          keywords: ['lone pair', 'dative', 'coordinate', 'central metal'],
        },
        {
          term: 'Complex',
          text: 'A molecule or ion formed by a central metal atom or ion surrounded by one or more ligands (bonded via dative covalent bonds).',
          keywords: ['central metal', 'surrounded', 'ligands'],
        },
        {
          term: 'Coordination number',
          text: 'The number of dative covalent bonds formed by the ligands to the central metal atom or ion.',
          keywords: ['number of dative covalent bonds', 'ligands', 'central metal'],
        },
      ],
      table: {
        caption: 'Ligand types and complex ion geometries',
        headers: ['Category', 'Examples / Details', 'Bond angle / Notes'],
        rows: [
          ['Monodentate ligand (1 lone pair donated)', 'H₂O, NH₃, Cl⁻, CN⁻', 'Forms 1 dative bond per ligand.'],
          ['Bidentate ligand (2 lone pairs donated)', '1,2-diaminoethane (en, H₂NCH₂CH₂NH₂), ethanedioate (C₂O₄²⁻)', 'Forms 2 dative bonds per ligand (e.g. [Ni(en)₃]²⁺ has coordination number 6).'],
          ['Polydentate ligand (>2 lone pairs donated)', 'EDTA⁴⁻ (hexadentate — 6 donor atoms: 2 N, 4 O⁻)', 'Forms 1:1 octahedral complex with coordination number 6.'],
          ['Linear (coord. no. 2)', 'e.g. [Ag(NH₃)₂]⁺', '180°'],
          ['Square planar (coord. no. 4)', 'e.g. [Pt(NH₃)₂Cl₂] (cisplatin / transplatin)', '90°'],
          ['Tetrahedral (coord. no. 4)', 'e.g. [CuCl₄]²⁻, [CoCl₄]²⁻', '109.5°'],
          ['Octahedral (coord. no. 6)', 'e.g. [Cu(H₂O)₆]²⁺, [Co(H₂O)₆]²⁺, [Ni(en)₃]²⁺', '90° (and 180° opposite)'],
        ],
      },
      equations: [
        {
          label: 'Cu²⁺ ligand exchange reactions',
          expr: '[Cu(H₂O)₆]²⁺ (pale blue) + 2OH⁻ → Cu(H₂O)₄(OH)₂(s) (pale blue ppt.) + 2H₂O\n[Cu(H₂O)₆]²⁺ + 4NH₃ → [Cu(NH₃)₄(H₂O)₂]²⁺ (deep blue soln.) + 4H₂O\n[Cu(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CuCl₄]²⁻ (yellow soln.) + 6H₂O',
          note: 'With limited NH₃(aq), pale blue Cu(OH)₂ ppt. forms first, then dissolves in excess NH₃(aq) to deep blue. With conc. HCl, solution turns green then yellow.',
        },
        {
          label: 'Co²⁺ ligand exchange reactions',
          expr: '[Co(H₂O)₆]²⁺ (pink) + 2OH⁻ → Co(H₂O)₄(OH)₂(s) (blue ppt.) + 2H₂O\n[Co(H₂O)₆]²⁺ + 6NH₃ → [Co(NH₃)₆]²⁺ (straw/brownish soln.) + 6H₂O\n[Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CoCl₄]²⁻ (deep blue soln.) + 6H₂O',
          note: 'Chloride exchange changes coordination number 6 → 4 because Cl⁻ is larger than H₂O.',
        },
        {
          label: 'Key redox titrations',
          expr: 'MnO₄⁻/C₂O₄²⁻: 2MnO₄⁻ + 16H⁺ + 5C₂O₄²⁻ → 2Mn²⁺ + 8H₂O + 10CO₂  (ratio 2:5)\nMnO₄⁻/Fe²⁺: MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺  (ratio 1:5)\nCu²⁺/I⁻: 2Cu²⁺ + 4I⁻ → 2CuI(s) + I₂  then  I₂ + 2S₂O₃²⁻ → S₄O₆²⁻ + 2I⁻  (1 Cu²⁺ : 1 S₂O₃²⁻)',
          note: 'Use E° values to confirm feasibility of redox reactions (E°_cell > 0).',
        },
      ],
      points: [
        'For [FeCl₄]²⁻, the ligand is Cl⁻ (not Cl or Cl₂). Always include the charge on anionic ligands.',
        'MnO₄⁻/C₂O₄²⁻ titration requires warming (~60 °C) initially because two negative ions repel; Mn²⁺ produced then autocatalyses the reaction.',
      ],
    },
    {
      code: '28.3',
      title: 'Colour of complexes',
      summary:
        'Ligands cause the five 3d orbitals to split into two non-degenerate energy levels separated by ΔE. Absorption of a photon of visible light promotes a d electron across ΔE; the observed colour is the complementary colour transmitted.',
      definitions: [
        {
          term: 'Degenerate orbitals',
          text: 'Orbitals that have the same energy (e.g. the five 3d orbitals in an isolated transition metal ion).',
          keywords: ['same energy', 'orbitals'],
        },
        {
          term: 'Non-degenerate orbitals',
          text: 'Orbitals that have different energies (after ligands cause splitting of the 3d sub-shell into two energy sets).',
          keywords: ['different energies', 'splitting'],
        },
      ],
      equations: [
        {
          label: 'Photon energy absorbed',
          expr: 'ΔE = hf = hc / λ',
          note: 'Larger ΔE → higher frequency (f) / shorter wavelength (λ) of visible light absorbed.',
          example: 'λ = 600 nm absorbed ⇒ ΔE = (6.63 × 10⁻³⁴ × 3.00 × 10⁸) / (6.00 × 10⁻⁷) = 3.315 × 10⁻¹⁹ J',
        },
      ],
      points: [
        'Octahedral splitting: 2 higher-energy d orbitals and 3 lower-energy d orbitals (2 above, 3 below).',
        'Tetrahedral splitting: 3 higher-energy d orbitals and 2 lower-energy d orbitals (3 above, 2 below) — smaller ΔE than octahedral.',
        'To explain why two complexes of the same metal have different colours: different ligands cause a different ΔE splitting → a different frequency (wavelength) of visible light is absorbed when an electron is promoted from a lower to a higher non-degenerate d orbital → a different complementary colour is transmitted/observed.',
        'Ligand exchange examples altering colour: [Cu(H₂O)₆]²⁺ (pale blue) → [Cu(NH₃)₄(H₂O)₂]²⁺ (deep blue) / [CuCl₄]²⁻ (yellow); [Co(H₂O)₆]²⁺ (pink) → [CoCl₄]²⁻ (blue).',
        'Complexes with d⁰ (e.g. Sc³⁺, Ti⁴⁺) or full d¹⁰ (e.g. Cu⁺, Zn²⁺) are colourless because no d–d electron promotion can occur.',
      ],
      diagramIds: ['d-orbital-splitting'],
    },
    {
      code: '28.4',
      title: 'Stereoisomerism in transition element complexes',
      summary:
        'Transition metal complexes show geometrical (cis/trans) isomerism in square planar and octahedral complexes, and optical isomerism when bidentate ligands create non-superimposable mirror images.',
      table: {
        caption: 'Required 9701 complex stereoisomers and polarity',
        headers: ['Type', 'Syllabus example', 'Geometry & polarity'],
        rows: [
          ['Geometrical (cis/trans)', '[Pt(NH₃)₂Cl₂] (cisplatin / transplatin)', 'Square planar. cis has adjacent Cl⁻ ligands (90°) → dipoles do not cancel → polar. trans has opposite Cl⁻ (180°) → dipoles cancel → non-polar.'],
          ['Geometrical (cis/trans)', '[Co(NH₃)₄(H₂O)₂]²⁺', 'Octahedral. cis (H₂O at 90°): polar; trans (H₂O at 180°): non-polar.'],
          ['Geometrical + Optical', '[Ni(en)₂(H₂O)₂]²⁺', 'Octahedral. trans isomer is symmetrical (non-polar, achiral). cis isomer has no plane of symmetry → polar AND shows a pair of optical isomers (enantiomers).'],
          ['Optical (enantiomers)', '[Ni(en)₃]²⁺', 'Octahedral with three bidentate en ligands → two non-superimposable mirror images (chiral).'],
        ],
      },
      points: [
        'Use correct 3D wedge/dash conventions for octahedral complexes (4 bonds in a plane or 2 axial + 2 wedged + 2 dashed so the geometry is unambiguously octahedral).',
        'When explaining polarity, explicitly state whether individual bond/ligand dipoles cancel (trans, symmetrical) or do not cancel (cis, non-symmetrical).',
      ],
      diagramIds: ['complex-stereoisomers'],
    },
    {
      code: '28.5',
      title: 'Stability constants, K_stab',
      summary:
        'K_stab quantifies the thermodynamic stability of a complex ion formed from its constituent hydrated metal ion and ligands in aqueous solution.',
      definitions: [
        {
          term: 'Stability constant, K_stab',
          text: 'The equilibrium constant for the formation of a complex ion in a solvent (usually water) from its constituent ions or molecules.',
          keywords: ['equilibrium constant', 'formation', 'complex ion', 'constituent ions or molecules'],
        },
      ],
      equations: [
        {
          label: 'Example: [Cu(NH₃)₄(H₂O)₂]²⁺ formation',
          expr: 'K_stab = [[Cu(NH₃)₄(H₂O)₂]²⁺] / ([[Cu(H₂O)₆]²⁺] [NH₃]⁴)',
          note: '[H₂O] is omitted because water is the solvent in large excess. Units here: mol⁻⁴ dm¹².',
          example: '[complex] = 0.010, [Cu²⁺] = 1.0 × 10⁻¹⁰, [NH₃] = 0.10 ⇒ K_stab = 1.0 × 10¹² mol⁻⁴ dm¹²',
        },
      ],
      points: [
        'Place the charge of each complex ion INSIDE the outer concentration square brackets (e.g. [[Fe(H₂O)₅(SCN)]²⁺], not [[Fe(H₂O)₅(SCN)]]²⁺).',
        'A large K_stab means equilibrium lies far to the right and a very stable complex ion is formed.',
        'Ligand exchange occurs when an incoming ligand forms a complex with a larger K_stab than the original complex (e.g. CN⁻ or EDTA⁴⁻ replacing H₂O).',
      ],
    },
  ],
};
