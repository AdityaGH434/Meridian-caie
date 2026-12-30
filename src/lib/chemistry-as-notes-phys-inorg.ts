import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International AS Level Chemistry (9701) 2025–2027 Syllabus (Version 2)
 * Physical Chemistry (Topics 1–8) & Inorganic Chemistry (Topics 9–12).
 * Strictly AS Level only — zero A2 topics (23–37) included.
 */
export const CHEMISTRY_9701_AS_NOTES_PHYS_INORG: Record<string, SyllabusSubtopicNote[]> = {
  '9701-1': [
    {
      code: '1.1',
      title: 'Particles in the atom and atomic radius',
      summary:
        'An atom is mostly empty space surrounding a very small, dense, positively charged nucleus containing protons and neutrons; electrons occupy shells in the space around the nucleus.',
      definitions: [
        {
          term: 'Atomic (proton) number (Z)',
          text: 'The number of protons in the nucleus of an atom.',
          keywords: ['number of protons', 'nucleus'],
        },
        {
          term: 'Mass (nucleon) number (A)',
          text: 'The total number of protons and neutrons in the nucleus of an atom.',
          keywords: ['total number', 'protons and neutrons'],
        },
      ],
      table: {
        caption: 'Sub-atomic particles (relative values)',
        headers: ['Particle', 'Relative mass', 'Relative charge', 'In electric field (same v)'],
        rows: [
          ['Proton (p⁺)', '1', '+1', 'Small deflection towards − plate'],
          ['Neutron (n)', '1', '0', 'Undeflected (straight path)'],
          ['Electron (e⁻)', '1/1836 (≈ 0.00054)', '−1', 'Large deflection towards + plate'],
        ],
      },
      points: [
        'Atomic radius decreases across a period: nuclear charge increases, shielding by inner shells stays similar, so outer electrons are pulled closer to the nucleus.',
        'Atomic radius increases down a group: electrons occupy an extra shell further from the nucleus and inner-shell shielding increases, outweighing higher nuclear charge.',
        'Cations are smaller than their parent atoms (lost outer shell / fewer electrons, same nuclear charge). Anions are larger than their parent atoms (extra electron increases electron–electron repulsion).',
        'Isoelectronic ions (e.g. N³⁻ > O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺): same electron configuration, radius decreases as proton number increases.',
      ],
      diagramIds: ['electric-deflection'],
    },
    {
      code: '1.2',
      title: 'Isotopes',
      definitions: [
        {
          term: 'Isotopes',
          text: 'Atoms of the same element with the same number of protons (same atomic number) but different numbers of neutrons (different mass numbers).',
          keywords: ['same number of protons', 'different numbers of neutrons'],
        },
      ],
      points: [
        'Notation: ˣᵧA where x = mass/nucleon number (p + n) and y = atomic/proton number (p).',
        'Same chemical properties: identical electron configuration (same number of outer electrons).',
        'Different physical properties (limited to mass and density): different number of neutrons changes atomic mass and therefore density.',
      ],
    },
    {
      code: '1.3',
      title: 'Electrons, energy levels and atomic orbitals',
      summary:
        'AS scope covers ground-state atoms and ions for elements hydrogen (Z = 1) to krypton (Z = 36) only.',
      definitions: [
        {
          term: 'Free radical',
          text: 'A species (atom, molecule or ion) with one or more unpaired electrons.',
          keywords: ['one or more unpaired electrons'],
        },
      ],
      table: {
        caption: 'Sub-shells and maximum electron capacity',
        headers: ['Sub-shell', 'Orbitals (boxes)', 'Max electrons', 'Shape'],
        rows: [
          ['s', '1', '2', 'Spherical'],
          ['p', '3 (p_{x}, p_{y}, p_{z})', '6', 'Dumbbell (orthogonal axes)'],
          ['d', '5', '10', 'Beyond AS shape sketching'],
        ],
      },
      points: [
        'Principal quantum number (n) labels the main shell (n = 1, 2, 3, 4); higher n means higher energy and greater distance from the nucleus.',
        'Sub-shell filling order up to Kr: 1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p. Fill degenerate orbitals singly with parallel spins before pairing (minimises inter-electron repulsion).',
        'Exceptions to remember: Cr is [Ar] 3d⁵ 4s¹; Cu is [Ar] 3d¹⁰ 4s¹ (full notation also accepted: 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵ 4s¹).',
        'When forming cations from 3d elements (e.g. Fe²⁺ = [Ar] 3d⁶), remove 4s electrons BEFORE 3d electrons.',
        'Electrons-in-boxes notation shows ↑↓ paired spins inside each orbital box (e.g. Fe = [Ar] [↑↓][↑][↑][↑][↑] in 3d and [↑↓] in 4s).',
      ],
      diagramIds: ['atomic-orbitals'],
    },
    {
      code: '1.4',
      title: 'Ionisation energy',
      definitions: [
        {
          term: 'First ionisation energy (IE₁)',
          text: 'The energy needed to remove one electron from each atom in one mole of gaseous atoms to form one mole of gaseous 1+ ions.',
          keywords: ['one mole', 'gaseous atoms', 'one electron', 'gaseous 1+ ions'],
        },
      ],
      equations: [
        { label: '1st IE', expr: 'X(g) → X⁺(g) + e⁻', note: 'Always endothermic; units kJ mol⁻¹' },
        { label: '2nd IE', expr: 'X⁺(g) → X²⁺(g) + e⁻', note: 'State symbol (g) is mandatory' },
      ],
      points: [
        'Four controlling factors: nuclear charge, atomic/ionic radius, shielding by inner shells and sub-shells, and spin-pair repulsion.',
        'General trend across a period (e.g. Na → Ar): increases — nuclear charge increases, shielding similar, atomic radius decreases, stronger nuclear attraction on outer electron.',
        'Period 3 dips: Mg → Al (outer e⁻ removed from higher-energy, more shielded 3p sub-shell instead of 3s) and P → S (spin-pair repulsion between two paired electrons in the same 3p orbital).',
        'Trend down a group: decreases — extra shell increases distance and shielding, outweighing higher nuclear charge.',
        'Successive IE data: always rises (same nuclear charge, fewer electrons, stronger attraction). A large jump marks removal of an electron from a new inner shell closer to the nucleus, revealing the Group number.',
      ],
      diagramIds: ['ie-period3'],
    },
  ],

  '9701-2': [
    {
      code: '2.1',
      title: 'Relative masses of atoms and molecules',
      definitions: [
        {
          term: 'Unified atomic mass unit (u)',
          text: 'One twelfth of the mass of a single atom of carbon-12.',
          keywords: ['one twelfth', 'mass of a carbon-12 atom'],
        },
        {
          term: 'Relative atomic mass (A_r)',
          text: 'Weighted average mass of the atoms of an element on a scale where an atom of carbon-12 has a mass of exactly 12 units (ratio — no units).',
          keywords: ['weighted average', 'carbon-12'],
        },
        {
          term: 'Relative isotopic / molecular / formula mass',
          text: 'Mass of one isotope / molecule / formula unit of a substance compared to 1/12th the mass of one carbon-12 atom.',
          keywords: ['1/12th', 'carbon-12'],
        },
      ],
      equations: [
        { label: 'A_r from isotopes', expr: 'A_r = Σ(isotopic mass × % abundance) / 100', note: 'Dimensionless ratio', example: 'Cl (75% ³⁵Cl, 25% ³⁷Cl) ⇒ Aᵣ = (35 × 75 + 37 × 25) / 100 = 35.5' },
      ],
    },
    {
      code: '2.2',
      title: 'The mole and the Avogadro constant',
      definitions: [
        {
          term: 'Mole (mol)',
          text: 'The amount of substance containing exactly 6.022 × 10²³ elementary entities (the Avogadro constant, L).',
          keywords: ['6.022 × 10²³', 'Avogadro constant'],
        },
      ],
      equations: [
        { label: 'Entities', expr: 'N = n × L', note: 'L = 6.022 × 10²³ mol⁻¹ (Data Section, p. 80)', example: 'n = 0.50 mol ⇒ N = 0.50 × 6.022 × 10²³ = 3.01 × 10²³ entities' },
        { label: 'Solids / mass', expr: 'n = m / M_r', note: 'm in g, M_r in g mol⁻¹', example: '11.7 g NaCl (Mᵣ = 58.5 g mol⁻¹) ⇒ n = 11.7 / 58.5 = 0.20 mol' },
      ],
    },
    {
      code: '2.3',
      title: 'Formulae',
      definitions: [
        {
          term: 'Empirical formula',
          text: 'The simplest whole-number ratio of atoms of each element present in a compound.',
          keywords: ['simplest whole-number ratio'],
        },
        {
          term: 'Molecular formula',
          text: 'The actual number of atoms of each element present in one molecule of a compound.',
          keywords: ['actual number of atoms', 'one molecule'],
        },
      ],
      table: {
        caption: 'Mandatory polyatomic & transition-metal ion formulae (Syllabus 2.3.1b)',
        headers: ['Ion name', 'Formula', 'Ion name', 'Formula'],
        rows: [
          ['Nitrate', 'NO₃⁻', 'Ammonium', 'NH₄⁺'],
          ['Carbonate', 'CO₃²⁻', 'Zinc', 'Zn²⁺'],
          ['Sulfate', 'SO₄²⁻', 'Silver', 'Ag⁺'],
          ['Hydroxide', 'OH⁻', 'Hydrogencarbonate', 'HCO₃⁻'],
          ['Phosphate', 'PO₄³⁻', 'Oxidation state', 'Roman numeral, e.g. Fe(III)'],
        ],
      },
      points: [
        'Balanced ionic equations must omit spectator ions and balance both atoms AND total electric charge.',
        'Include state symbols (s), (l), (g), (aq) whenever requested.',
        'Hydrated salts contain water of crystallisation (e.g. CuSO₄·5H₂O); heating removes water to leave the anhydrous salt.',
      ],
    },
    {
      code: '2.4',
      title: 'Reacting masses and volumes (solutions and gases)',
      equations: [
        { label: 'Solutions', expr: 'n = c × V (dm³)', note: '1 dm³ = 1000 cm³; c in mol dm⁻³', example: 'c = 0.50 mol dm⁻³, V = 250 cm³ (0.250 dm³) ⇒ n = 0.125 mol' },
        { label: 'Gas (s.t.p.)', expr: 'V_m = 22.4 dm³ mol⁻¹', note: '101 kPa, 273 K (p. 80)', example: '0.50 mol gas at s.t.p. ⇒ V = 0.50 × 22.4 = 11.2 dm³' },
        { label: 'Gas (room cond.)', expr: 'V_m = 24.0 dm³ mol⁻¹', note: 'Use value matching conditions (p. 80)', example: '0.50 mol gas at r.t.p. ⇒ V = 0.50 × 24.0 = 12.0 dm³' },
        { label: '% yield', expr: '% yield = (actual yield / theoretical yield) × 100', note: 'Always compute theoretical from limiting reagent', example: 'actual = 4.0 g, theoretical = 5.0 g ⇒ % yield = (4.0 / 5.0) × 100 = 80%' },
      ],
      points: [
        'Always identify the limiting reagent before calculating product mass/volume or % yield; the other reactant is in excess.',
        'Carry full calculator precision through intermediate steps and round ONLY the final answer to match the significant figures given in the question.',
      ],
    },
  ],

  '9701-3': [
    {
      code: '3.1',
      title: 'Electronegativity and bonding',
      definitions: [
        {
          term: 'Electronegativity',
          text: 'The power of an atom to attract electrons in a covalent bond towards itself.',
          keywords: ['power of an atom', 'attract electrons'],
        },
      ],
      points: [
        'Increases across a period (greater nuclear charge, smaller radius, similar shielding) and decreases down a group (larger radius, more shielding).',
        'Pauling scale (Data Section, p. 87): F = 4.0 (highest), O = 3.5, Cl = 3.0, N = 3.0, C = 2.5, H = 2.1, Na = 0.9. Large electronegativity difference favours ionic bonding; small/zero difference favours covalent bonding.',
      ],
    },
    {
      code: '3.2',
      title: 'Ionic bonding',
      definitions: [
        {
          term: 'Ionic bonding',
          text: 'The electrostatic attraction between oppositely charged ions (positively charged cations and negatively charged anions).',
          keywords: ['electrostatic attraction', 'oppositely charged ions'],
        },
      ],
      points: [
        'Key syllabus examples: NaCl (1:1), MgO (2:2 — higher charges give stronger attraction and much higher melting point), CaF₂ (1:2).',
      ],
    },
    {
      code: '3.3',
      title: 'Metallic bonding',
      definitions: [
        {
          term: 'Metallic bonding',
          text: 'The electrostatic attraction between positive metal ions (cations) and a sea of delocalised electrons.',
          keywords: ['electrostatic attraction', 'positive metal ions', 'delocalised electrons'],
        },
      ],
      points: [
        'Stronger with higher ionic charge, smaller ionic radius and more delocalised electrons per atom (e.g. Na < Mg < Al).',
      ],
    },
    {
      code: '3.4',
      title: 'Covalent bonding and coordinate (dative covalent) bonding',
      definitions: [
        {
          term: 'Covalent bonding',
          text: 'The electrostatic attraction between the nuclei of two atoms and a shared pair of electrons.',
          keywords: ['electrostatic attraction', 'nuclei', 'shared pair of electrons'],
        },
        {
          term: 'Coordinate (dative covalent) bond',
          text: 'A covalent bond in which both electrons in the shared pair are donated by the same atom (drawn as an arrow from donor lone pair to acceptor).',
          keywords: ['both electrons', 'same atom'],
        },
        {
          term: 'Bond energy & bond length',
          text: 'Bond energy is the energy required to break one mole of a particular covalent bond in the gaseous state. Bond length is the internuclear distance between two covalently bonded atoms.',
          keywords: ['one mole', 'gaseous state', 'internuclear distance'],
        },
      ],
      points: [
        'Expanded octets in Period 3 (access to 3d sub-shell): SO₂, PCl₅, SF₆.',
        'Dative bond examples: NH₃ + HCl → NH₄⁺ (N lone pair to H⁺) and Al₂Cl₆ dimer (Cl lone pairs donated to electron-deficient Al atoms).',
        'Hybridisation: sp³ (4 σ, 109.5°, e.g. CH₄, C₂H₆), sp² (3 σ + 1 π, 120° planar, e.g. C₂H₄), sp (2 σ + 2 π, 180° linear, e.g. HCN, N₂).',
        'Shorter bonds generally have higher bond energy and lower reactivity (e.g. N≡N = 944 kJ mol⁻¹ vs C–C = 350 kJ mol⁻¹).',
      ],
      diagramIds: ['sigma-pi-overlap'],
    },
    {
      code: '3.5',
      title: 'Shapes of molecules (VSEPR)',
      summary:
        'Electron pairs around a central atom arrange themselves as far apart as possible to minimise repulsion. Order: lone pair–lone pair > lone pair–bonding pair > bonding pair–bonding pair.',
      points: [
        'Double/triple bonds count as one region of electron density when predicting shape (e.g. CO₂ has 2 regions → linear, 180°).',
        'Each lone pair compresses the remaining bonding angles by roughly 2.5° relative to the tetrahedral angle (CH₄ 109.5° → NH₃ 107° → H₂O 104.5°).',
      ],
      diagramIds: ['vsepr-shapes'],
    },
    {
      code: '3.6',
      title: 'Intermolecular forces, electronegativity and bond properties',
      summary:
        'Cambridge uses "van der Waals’ forces" as the generic umbrella term covering ALL intermolecular forces between molecules: id–id (London dispersion) forces and pd–pd forces (including hydrogen bonding).',
      table: {
        caption: 'Intermolecular forces comparison (all weaker than ionic/covalent/metallic bonds)',
        headers: ['Type', 'Occurs in', 'Key factor'],
        rows: [
          ['id–id (London dispersion)', 'All molecules (incl. non-polar)', 'Stronger with more electrons & larger surface area'],
          ['pd–pd', 'Polar molecules (unbalanced dipoles)', 'Permanent δ⁺/δ⁻ attraction between molecules'],
          ['Hydrogen bonding', 'H bonded to N, O or F (+ lone pair on N/O/F)', 'Special strong pd–pd; linear N/O–H···:N/O geometry'],
        ],
      },
      points: [
        'Anomalous properties of H₂O (explained by H-bonding): unexpectedly high m.p./b.p., high surface tension, and solid ice less dense than liquid water (open lattice held by up to 4 H-bonds per H₂O molecule).',
        'A molecule with polar bonds can still be non-polar overall if dipoles cancel symmetrically (e.g. CO₂, BF₃, CCl₄).',
      ],
    },
    {
      code: '3.7',
      title: 'Dot-and-cross diagrams',
      points: [
        'Show outer-shell electrons only using distinct dots (•) and crosses (×), plus square brackets and charge for ions (e.g. [NH₄]⁺, [Na]⁺[Cl]⁻).',
        'For dative bonds, show both shared electrons using the SAME symbol (donor’s symbol).',
        'Be ready to draw expanded octets (SO₂, PCl₅, SF₆) and odd-electron species (e.g. NO, NO₂).',
      ],
    },
  ],

  '9701-4': [
    {
      code: '4.1',
      title: 'The gaseous state: ideal and real gases and pV = nRT',
      summary:
        'Gas pressure originates from collisions between rapidly moving gas molecules and the walls of the container.',
      equations: [
        { label: 'Ideal gas law', expr: 'pV = nRT', note: 'R = 8.31 J K⁻¹ mol⁻¹ (Data Section, p. 80)', example: 'n = 1.0 mol, T = 300 K, V = 0.025 m³ ⇒ p = (1.0 × 8.31 × 300) / 0.025 = 9.97 × 10⁴ Pa' },
        { label: 'M_r form', expr: 'M_r = (mRT) / (pV)', note: 'm in g; gives g mol⁻¹', example: 'm = 1.60 g, T = 300 K, p = 1.00 × 10⁵ Pa, V = 1.25 × 10⁻³ m³ ⇒ Mᵣ ≈ 31.9 g mol⁻¹' },
      ],
      table: {
        caption: 'Mandatory SI unit conversions for pV = nRT',
        headers: ['Quantity', 'Required unit', 'Conversion'],
        rows: [
          ['Pressure (p)', 'Pa (N m⁻²)', 'kPa × 1000 → Pa'],
          ['Volume (V)', 'm³', 'dm³ ÷ 10³ → m³; cm³ ÷ 10⁶ → m³'],
          ['Temperature (T)', 'K', '°C + 273 → K'],
        ],
      },
      points: [
        'Two assumptions of an ideal gas: (1) gas particles have negligible (zero) volume; (2) no intermolecular forces of attraction act between particles.',
        'Real gases approach ideal behaviour at HIGH temperature and LOW pressure (particles far apart, high kinetic energy overcomes weak IMFs).',
      ],
    },
    {
      code: '4.2',
      title: 'Bonding and structure',
      table: {
        caption: 'Crystalline solid lattice structures & physical properties',
        headers: ['Lattice type', 'Examples', 'M.p. / B.p.', 'Electrical conductivity', 'Solubility'],
        rows: [
          ['Giant ionic', 'NaCl, MgO', 'High (strong ionic attraction)', 'Insulator (s); conducts (l)/(aq)', 'Often soluble in water'],
          ['Simple molecular', 'I₂, C₆₀, ice', 'Low (weak id–id / H-bonds)', 'Insulator', 'Non-polar soluble in non-polar'],
          ['Giant molecular', 'Diamond, SiO₂, graphite', 'Very high (strong covalent bonds)', 'Diamond/SiO₂: no; Graphite: yes (delocalised e⁻)', 'Insoluble'],
          ['Giant metallic', 'Cu', 'High (strong metallic attraction)', 'Good conductor (s)/(l) via delocalised e⁻', 'Insoluble'],
        ],
      },
      points: [
        'Graphite conducts electricity because each C forms 3 σ bonds; the 4th electron occupies a delocalised π system between layers, which slide over each other (weak id–id forces between layers).',
        'Buckminsterfullerene (C₆₀) is simple molecular (weak id–id forces between C₆₀ balls → lower m.p. than diamond/graphite).',
      ],
    },
  ],

  '9701-5': [
    {
      code: '5.1',
      title: 'Enthalpy change, ΔH',
      summary:
        'Standard conditions: 298 K (25 °C) and 101 kPa, denoted by ⦵. Exothermic: ΔH < 0 (heat released). Endothermic: ΔH > 0 (heat absorbed).',
      definitions: [
        {
          term: 'Standard enthalpy change of reaction (ΔH_r⦵)',
          text: 'Enthalpy change when the molar quantities of reactants stated in the balanced equation react under standard conditions (298 K, 101 kPa).',
          keywords: ['molar quantities', 'equation', 'standard conditions'],
        },
        {
          term: 'Standard enthalpy change of formation (ΔH_f⦵)',
          text: 'Enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions.',
          keywords: ['one mole of a compound', 'elements', 'standard states'],
        },
        {
          term: 'Standard enthalpy change of combustion (ΔH_c⦵)',
          text: 'Enthalpy change when one mole of a substance is burned completely in excess oxygen under standard conditions.',
          keywords: ['one mole', 'burned completely', 'oxygen'],
        },
        {
          term: 'Standard enthalpy change of neutralisation (ΔH_neut⦵)',
          text: 'Enthalpy change when one mole of water is formed by the reaction of an acid and an alkali under standard conditions.',
          keywords: ['one mole of water', 'acid and an alkali'],
        },
      ],
      equations: [
        { label: 'Calorimetry', expr: 'q = mcΔT', note: 'c(water) = 4.18 kJ kg⁻¹ K⁻¹ = 4.18 J g⁻¹ K⁻¹ (p. 80)', example: 'm = 100 g water, c = 4.18 J g⁻¹ K⁻¹, ΔT = 10.0 K ⇒ q = 4180 J (4.18 kJ)' },
        { label: 'Molar ΔH', expr: 'ΔH = −mcΔT / n', note: 'Convert q from J to kJ (÷1000); divide by limiting moles', example: 'q = 4.18 kJ (ΔT = +10.0 K), n = 0.050 mol ⇒ ΔH = −4.18 / 0.050 = −83.6 kJ mol⁻¹' },
        { label: 'Bond energies', expr: 'ΔH_r = Σ(bonds broken) − Σ(bonds formed)', note: 'Bond breaking is endothermic (+)', example: 'H₂ + Cl₂ → 2HCl: (436 + 242) − 2(431) = −184 kJ mol⁻¹' },
      ],
      points: [
        'Exact bond energies apply to diatomic molecules only (e.g. H–H = 436, N≡N = 944, O=O = 496, Cl–Cl = 242 kJ mol⁻¹, p. 83).',
        'Polyatomic bond energies are average values (e.g. C–H = 410, C–C = 350, C=C = 610, O–H = 460 kJ mol⁻¹, p. 84) — calculations are therefore approximate.',
      ],
      diagramIds: ['enthalpy-profile'],
    },
    {
      code: '5.2',
      title: 'Hess’s law',
      definitions: [
        {
          term: 'Hess’s law',
          text: 'The total enthalpy change of a chemical reaction is independent of the route taken, provided the initial and final conditions are the same.',
          keywords: ['independent of the route'],
        },
      ],
      equations: [
        { label: 'From ΔH_f⦵', expr: 'ΔH_r⦵ = ΣΔH_f⦵(products) − ΣΔH_f⦵(reactants)', note: 'Cycle arrows point UP from elements', example: 'CH₄ + 2O₂ → CO₂ + 2H₂O: [−394 + 2(−286)] − (−75) = −891 kJ mol⁻¹' },
        { label: 'From ΔH_c⦵', expr: 'ΔH_r⦵ = ΣΔH_c⦵(reactants) − ΣΔH_c⦵(products)', note: 'Cycle arrows point DOWN to oxides', example: '2C + 3H₂ → C₂H₆: [2(−394) + 3(−286)] − (−1560) = −86 kJ mol⁻¹' },
      ],
      diagramIds: ['hess-cycle'],
    },
  ],

  '9701-6': [
    {
      code: '6.1',
      title: 'Redox processes: electron transfer, oxidation number and disproportionation',
      summary:
        'AS Level covers oxidation numbers, redox equations, oxidising/reducing agents and disproportionation only (electrolysis, E° values and the Nernst equation are A2).',
      definitions: [
        {
          term: 'Oxidation / Reduction',
          text: 'Oxidation is loss of electrons / increase in oxidation number. Reduction is gain of electrons / decrease in oxidation number.',
          keywords: ['loss of electrons', 'increase in oxidation number', 'gain of electrons', 'decrease in oxidation number'],
        },
        {
          term: 'Oxidising / Reducing agent',
          text: 'An oxidising agent accepts electrons (and is itself reduced). A reducing agent donates electrons (and is itself oxidised).',
          keywords: ['accepts electrons', 'donates electrons'],
        },
        {
          term: 'Disproportionation',
          text: 'A redox reaction in which the same element (in the same species) is simultaneously oxidised and reduced to two different oxidation states.',
          keywords: ['same element', 'simultaneously oxidised and reduced'],
        },
      ],
      points: [
        'Sign convention: oxidation number has sign BEFORE digit (e.g. +6, −1); ionic charge has sign AFTER (e.g. 2+, 1−).',
        'Key rules: elements = 0; Group 1 = +1; Group 2 = +2; F = −1; O = −2 (except −1 in peroxides, +2 in OF₂); H = +1 (except −1 in metal hydrides). Sum = 0 (neutral) or ion charge.',
        'Roman numerals show magnitude of oxidation number (e.g. iron(III) chloride, potassium manganate(VII), sulfuric acid / sulfate(VI)).',
        'Balance redox equations by making total increase in oxidation number equal total decrease in oxidation number.',
      ],
    },
  ],

  '9701-7': [
    {
      code: '7.1',
      title: 'Chemical equilibria: reversible reactions, dynamic equilibrium',
      definitions: [
        {
          term: 'Dynamic equilibrium',
          text: 'In a closed system, the rate of the forward reaction equals the rate of the reverse reaction, and the concentrations of reactants and products remain constant.',
          keywords: ['closed system', 'forward reaction equals', 'reverse reaction', 'concentrations', 'constant'],
        },
        {
          term: 'Le Chatelier’s principle',
          text: 'If a change is made to a system at dynamic equilibrium, the position of equilibrium moves to minimise the change.',
          keywords: ['position of equilibrium', 'minimise the change'],
        },
      ],
      equations: [
        { label: 'K_c', expr: 'K_c = ([C]^c [D]^d) / ([A]^a [B]^b)', note: 'For aA + bB ⇌ cC + dD (use equilibrium mol dm⁻³)', example: 'A + B ⇌ 2C: [A] = 0.5, [B] = 0.5, [C] = 1.0 mol dm⁻³ ⇒ K_c = 1.0² / (0.5 × 0.5) = 4.0' },
        { label: 'Mole fraction', expr: 'x_A = n_A / n_{total}', note: 'Sum of all mole fractions = 1', example: 'n(A) = 2 mol, n(B) = 3 mol (total = 5 mol) ⇒ x(A) = 2 / 5 = 0.40' },
        { label: 'Partial pressure', expr: 'p_A = x_A × p_{total}', note: 'Same units as p_{total} (Pa or kPa)', example: 'x(A) = 0.40, p(total) = 200 kPa ⇒ p(A) = 0.40 × 200 = 80 kPa' },
        { label: 'K_p', expr: 'K_p = (p_C^c × p_D^d) / (p_A^a × p_B^b)', note: 'Gases only; no K_p↔K_c conversion required at AS', example: 'A(g) ⇌ 2B(g): p(A) = 2.0 kPa, p(B) = 4.0 kPa ⇒ K_p = 4.0² / 2.0 = 8.0 kPa' },
      ],
      table: {
        caption: 'Effect of changing conditions on equilibrium (ONLY temperature changes K_c or K_p)',
        headers: ['Change', 'Position of equilibrium', 'Value of K_c / K_p'],
        rows: [
          ['Increase temperature', 'Shifts in endothermic direction', 'Changes (↑ if endo, ↓ if exo)'],
          ['Increase pressure (gases)', 'Shifts to side with fewer gas moles', 'No change'],
          ['Increase [reactant]', 'Shifts right (to consume added reactant)', 'No change'],
          ['Add catalyst', 'No change (speeds forward & reverse equally)', 'No change'],
        ],
      },
      points: [
        'Haber process (N₂ + 3H₂ ⇌ 2NH₃, ΔH = −92 kJ mol⁻¹): ~450 °C (compromise between yield & rate), ~200 atm (high yield vs cost/safety), Fe catalyst.',
        'Contact process (2SO₂ + O₂ ⇌ 2SO₃, ΔH = −196 kJ mol⁻¹): ~450 °C, ~1–2 atm (already high conversion at low pressure), V₂O₅ catalyst.',
      ],
    },
    {
      code: '7.2',
      title: 'Brønsted–Lowry theory of acids and bases',
      definitions: [
        {
          term: 'Brønsted–Lowry acid / base',
          text: 'An acid is a proton (H⁺) donor. A base is a proton (H⁺) acceptor.',
          keywords: ['proton (H⁺) donor', 'proton (H⁺) acceptor'],
        },
        {
          term: 'Strong vs weak acid / base',
          text: 'Strong acids/bases fully dissociate in aqueous solution; weak acids/bases only partially dissociate in aqueous solution.',
          keywords: ['fully dissociate', 'partially dissociate', 'aqueous solution'],
        },
      ],
      table: {
        caption: 'Required AS acids, alkalis & indicators (p. 24 & p. 67)',
        headers: ['Category', 'Formulae / pH range'],
        rows: [
          ['Strong acids', 'HCl, H₂SO₄, HNO₃ (fully dissociated)'],
          ['Weak acid', 'CH₃COOH (partially dissociated; higher pH, slower rate with Mg, lower conductivity)'],
          ['Strong alkalis', 'NaOH, KOH (fully dissociated)'],
          ['Weak base', 'NH₃ (partially dissociated in water)'],
          ['Indicators (p. 67)', 'Methyl orange 2.9–4.6 · Bromophenol blue 3.0–4.5 · Thymol blue 8.0–9.6 · Thymolphthalein 9.3–10.5'],
        ],
      },
      points: [
        'Neutralisation ionic equation: H⁺(aq) + OH⁻(aq) → H₂O(l), forming a salt. Water has pH 7; acidic solutions pH < 7; alkaline solutions pH > 7.',
        'AS Level excludes K_a, pK_a, K_w, buffers, K_sp and K_pc (all A2 Topic 25).',
      ],
      diagramIds: ['titration-curves'],
    },
  ],

  '9701-8': [
    {
      code: '8.1',
      title: 'Rate of reaction',
      definitions: [
        {
          term: 'Rate of reaction',
          text: 'The change in concentration of a reactant or product per unit time (units: mol dm⁻³ s⁻¹).',
          keywords: ['change in concentration', 'per unit time'],
        },
      ],
      points: [
        'Effective collisions have energy ≥ E_a (and correct orientation); non-effective collisions bounce apart without reacting.',
        'Increasing concentration (or gas pressure) packs more particles per unit volume, increasing the frequency of effective collisions (collisions per unit time) and thus the rate.',
        'Always write "frequency of effective collisions" (or "effective collisions per unit time") — never just "more collisions".',
      ],
    },
    {
      code: '8.2',
      title: 'Effect of temperature on reaction rates and activation energy',
      definitions: [
        {
          term: 'Activation energy (E_a)',
          text: 'The minimum energy required for colliding particles to react (for a collision to be effective).',
          keywords: ['minimum energy', 'effective'],
        },
      ],
      points: [
        'Key Boltzmann curve rules: starts at origin (0, 0), never touches x-axis at high E, total area under curve = total number of molecules (constant).',
        'Raising temperature shifts the peak lower and to the right, increasing the proportion (and number) of molecules with energy ≥ E_a AND slightly increasing total collision frequency.',
      ],
      diagramIds: ['boltzmann-distribution'],
    },
    {
      code: '8.3',
      title: 'Homogeneous and heterogeneous catalysts',
      definitions: [
        {
          term: 'Catalyst',
          text: 'A substance that increases the rate of a chemical reaction without being used up, by providing an alternative reaction pathway (different mechanism) with a lower activation energy.',
          keywords: ['alternative reaction pathway', 'lower activation energy', 'without being used up'],
        },
      ],
      points: [
        'Homogeneous catalyst: same physical state as reactants (e.g. NO/NO₂ oxidising SO₂ in the atmosphere).',
        'Heterogeneous catalyst: different physical state from reactants (e.g. solid Fe in Haber process; Pt/Pd/Rh in catalytic converters).',
        'On a Boltzmann curve, a catalyst leaves the curve unchanged and shifts the vertical E_a line LEFT to E_a(cat), increasing the area (fraction) of molecules with E ≥ E_a(cat).',
      ],
      diagramIds: ['enthalpy-profile'],
    },
  ],

  '9701-9': [
    {
      code: '9.1',
      title: 'Periodicity of physical properties of the elements in Period 3',
      points: [
        'Atomic radius decreases Na → Cl (higher nuclear charge, similar shielding).',
        'Ionic radius: cations (Na⁺ > Mg²⁺ > Al³⁺) are smaller than atoms; jumps up at anions (P³⁻ > S²⁻ > Cl⁻) due to extra shell, then decreases across anions.',
        'Melting point: rises Na → Mg → Al (stronger metallic bonding, more delocalised e⁻), peaks at Si (giant covalent lattice), drops low for simple molecular P₄, S₈, Cl₂, Ar (S₈ > P₄ > Cl₂ > Ar due to number of electrons and id–id forces).',
        'Electrical conductivity: increases Na → Mg → Al (1, 2, 3 delocalised e⁻ per atom), Si is a semiconductor, P, S, Cl, Ar are insulators.',
      ],
      diagramIds: ['period3-trends'],
    },
    {
      code: '9.2',
      title: 'Periodicity of chemical properties of the elements in Period 3',
      table: {
        caption: 'Period 3 oxides & chlorides with water (Syllabus 9.2.2–9.2.5)',
        headers: ['Compound', 'ON of el.', 'Bonding / structure', 'Reaction with H₂O & approx. pH'],
        rows: [
          ['Na₂O', '+1', 'Giant ionic', 'Forms NaOH(aq) · pH 13–14 (basic)'],
          ['MgO', '+2', 'Giant ionic', 'Slightly soluble → Mg(OH)₂ · pH 9–10 (weakly basic)'],
          ['Al₂O₃', '+3', 'Giant ionic (covalent char.)', 'Insoluble · pH 7 (amphoteric: reacts with HCl and hot NaOH)'],
          ['SiO₂', '+4', 'Giant covalent', 'Insoluble · pH 7 (acidic: reacts with hot conc. NaOH)'],
          ['P₄O₁₀', '+5', 'Simple molecular', 'Forms H₃PO₄(aq) · pH 1–2 (acidic)'],
          ['SO₂ / SO₃', '+4 / +6', 'Simple molecular', 'Forms H₂SO₃ (pH 2–3) / H₂SO₄ (pH 0–1)'],
          ['NaCl / MgCl₂', '+1 / +2', 'Giant ionic', 'Dissolves (NaCl pH 7) / slight hydrolysis (MgCl₂ pH 6.5)'],
          ['AlCl₃ (Al₂Cl₆)', '+3', 'Simple molecular', 'Hydrolyses vigorously → [Al(H₂O)₅OH]²⁺ + HCl · pH ~3'],
          ['SiCl₄ / PCl₅', '+4 / +5', 'Simple molecular', 'Hydrolyses violently → SiO₂/H₃PO₄ + steamy HCl · pH 0–2'],
        ],
      },
      points: [
        'Water reactions of elements required at AS: Na (vigorous, cold H₂O → 2NaOH + H₂) and Mg (very slow with cold H₂O → Mg(OH)₂; fast with steam → MgO + H₂).',
        'Amphoteric equations: Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O; Al₂O₃ + 2NaOH + 3H₂O → 2NaAl(OH)₄ (similarly Al(OH)₃ + NaOH → NaAl(OH)₄; base limited to NaOH only).',
        'Elements with Cl₂ give NaCl, MgCl₂, AlCl₃, SiCl₄, PCl₅ only. Elements with O₂ give Na₂O, MgO, Al₂O₃, P₄O₁₀, SO₂.',
      ],
    },
    {
      code: '9.3',
      title: 'Chemical periodicity of other elements',
      points: [
        'Use position in the Periodic Table (group & period trends) to predict bonding type, oxide/chloride pH, reactivity, and identity of unknown elements from given physical/chemical observations.',
      ],
    },
  ],

  '9701-10': [
    {
      code: '10.1',
      title: 'Similarities and trends in Group 2 (Mg to Ba)',
      summary:
        'Reactivity increases down Group 2 because first and second ionisation energies decrease (larger atomic radius and greater shielding outweigh higher nuclear charge). AS does NOT require lattice/hydration energy explanations (those are A2 Topic 27).',
      table: {
        caption: 'Group 2 key reactions & trends (Mg → Ba)',
        headers: ['Property / Reaction', 'Trend down group (Mg → Ba) / Equation'],
        rows: [
          ['With O₂(g)', '2M(s) + O₂(g) → 2MO(s) (burns brighter down group)'],
          ['With H₂O', 'M + 2H₂O(l) → M(OH)₂ + H₂(g) (faster down group; Mg + H₂O(g) → MgO + H₂)'],
          ['With dil. HCl / H₂SO₄', 'M + 2HCl → MCl₂ + H₂ (note BaSO₄/CaSO₄ coat metal, slowing reaction with H₂SO₄)'],
          ['Oxide + H₂O', 'MO + H₂O → M(OH)₂ (alkalinity increases down group as solubility rises)'],
          ['Thermal stability', 'Nitrates & carbonates become MORE thermally stable down the group'],
          ['Hydroxide solubility', 'INCREASES down group (Mg(OH)₂ sparingly soluble → Ba(OH)₂ soluble)'],
          ['Sulfate solubility', 'DECREASES down group (MgSO₄ soluble → BaSO₄ insoluble white ppt)'],
        ],
      },
      equations: [
        { label: 'Carbonate decomp.', expr: 'MCO₃(s) → MO(s) + CO₂(g)', note: 'Requires heating' },
        { label: 'Nitrate decomp.', expr: '2M(NO₃)₂(s) → 2MO(s) + 4NO₂(g) + O₂(g)', note: 'Brown NO₂ gas evolved' },
      ],
    },
  ],

  '9701-11': [
    {
      code: '11.1',
      title: 'Physical properties of Group 17 elements',
      table: {
        caption: 'Group 17 physical state, colour & volatility (at r.t.p.)',
        headers: ['Halogen', 'State & colour', 'Volatility / id–id forces', 'Bond energy (p. 83)'],
        rows: [
          ['Chlorine (Cl₂)', 'Pale yellow-green gas', 'Highest volatility (fewest e⁻)', '242 kJ mol⁻¹'],
          ['Bromine (Br₂)', 'Red-brown liquid', 'Intermediate volatility', '193 kJ mol⁻¹'],
          ['Iodine (I₂)', 'Grey-black solid (violet vapour)', 'Lowest volatility (strongest id–id)', '151 kJ mol⁻¹'],
        ],
      },
      points: [
        'Bond strength decreases Cl–Cl > Br–Br > I–I as atomic radius increases, so bonding electrons lie further from nuclei and overlap less effectively. (F–F = 158 kJ mol⁻¹ is anomalously weak due to lone-pair repulsion.)',
      ],
    },
    {
      code: '11.2',
      title: 'Halogen elements and hydrogen halides',
      points: [
        'Oxidising power decreases down the group (Cl₂ > Br₂ > I₂): larger radius and greater shielding make it harder to attract an incoming electron.',
        'Reaction with H₂: explosively fast with F₂/Cl₂, moderate on heating with Br₂, slow/reversible equilibrium with I₂.',
        'HX thermal stability decreases HCl > HBr > HI because the H–X bond energy decreases (H–F 562, H–Cl 431, H–Br 366, H–I 299 kJ mol⁻¹, p. 83).',
      ],
    },
    {
      code: '11.3',
      title: 'Reactions of the halide ions',
      table: {
        caption: 'Qualitative halide tests with Ag⁺(aq) then NH₃(aq) (p. 70)',
        headers: ['Halide', 'With Ag⁺(aq)', 'With NH₃(aq) — formula of complex NOT required at AS'],
        rows: [
          ['Cl⁻(aq)', 'White ppt (AgCl)', 'Soluble in dilute NH₃(aq)'],
          ['Br⁻(aq)', 'Cream / off-white ppt (AgBr)', 'Partially soluble in NH₃(aq) (soluble in conc. NH₃)'],
          ['I⁻(aq)', 'Pale yellow ppt (AgI)', 'Insoluble in NH₃(aq)'],
        ],
      },
      equations: [
        { label: 'NaCl + conc. H₂SO₄', expr: 'NaCl + H₂SO₄ → NaHSO₄ + HCl', note: 'Acid–base only (no redox; steamy HCl)' },
        { label: '2HBr + H₂SO₄', expr: '2HBr + H₂SO₄ → Br₂ + SO₂ + 2H₂O', note: 'Redox: S reduced +6 → +4 (brown Br₂)' },
        { label: '8HI + H₂SO₄', expr: '8HI + H₂SO₄ → 4I₂ + H₂S + 4H₂O', note: 'Also forms SO₂ (+4) and S (0); H₂S is −2' },
      ],
      points: [
        'Reducing power of halide ions increases down the group: Cl⁻ < Br⁻ < I⁻ (outer electron is further from nucleus and more shielded, lost more easily).',
      ],
    },
    {
      code: '11.4',
      title: 'The reactions of chlorine (disproportionation & water purification)',
      equations: [
        { label: 'Cold dil. NaOH', expr: 'Cl₂ + 2NaOH → NaCl + NaClO + H₂O', note: 'Cl: 0 → −1 and +1 (~15 °C)' },
        { label: 'Hot conc. NaOH', expr: '3Cl₂ + 6NaOH → 5NaCl + NaClO₃ + 3H₂O', note: 'Cl: 0 → −1 and +5 (~70 °C)' },
        { label: 'Water purification', expr: 'Cl₂ + H₂O ⇌ HCl + HOCl', note: 'Active species HOCl & ClO⁻ kill bacteria' },
      ],
    },
  ],

  '9701-12': [
    {
      code: '12.1',
      title: 'Nitrogen and sulfur',
      summary:
        'Covers atmospheric nitrogen, ammonia/ammonium acid–base chemistry, NOₓ formation/removal, PAN photochemical smog, and acid rain catalysis.',
      points: [
        'Unreactivity of N₂: (1) extremely strong N≡N triple covalent bond (exact bond energy 944 kJ mol⁻¹, Data Section p. 83) requires huge E_a to break; (2) non-polar molecule (zero dipole, not easily attacked by polar reagents).',
        'Basicity of NH₃ (Brønsted–Lowry): lone pair on N accepts a proton (H⁺) to form the tetrahedral NH₄⁺ ion (109.5°) via a coordinate (dative covalent) bond.',
        'Displacement of NH₃: heating an ammonium salt with a base liberates NH₃ gas (NH₄⁺ + OH⁻ → NH₃ + H₂O); test: turns damp red litmus paper blue.',
        'Natural NOₓ: lightning provides high energy for N₂ + O₂ → 2NO (then 2NO + O₂ → 2NO₂). Man-made NOₓ: high temperature inside internal combustion engines.',
        'Catalytic converters (Pt/Pd/Rh) remove NO and CO: 2CO + 2NO → 2CO₂ + N₂.',
        'Photochemical smog: NO and NO₂ react with unburned hydrocarbons (in sunlight) to form peroxyacetyl nitrate (PAN).',
      ],
      equations: [
        { label: 'Direct acid rain', expr: '2NO₂ + H₂O + ½O₂ → 2HNO₃', note: 'Also NO₂ + H₂O → HNO₂ + HNO₃' },
        { label: 'Catalytic SO₂ step 1', expr: 'SO₂ + NO₂ → SO₃ + NO', note: 'NO₂ oxidises SO₂ directly' },
        { label: 'Catalytic SO₂ step 2', expr: 'NO + ½O₂ → NO₂', note: 'NO₂ regenerated → homogeneous catalyst' },
        { label: 'Acid rain', expr: 'SO₃ + H₂O → H₂SO₄', note: 'Sulfuric acid lowers rainwater pH' },
      ],
    },
  ],
};
