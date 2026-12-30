import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International AS Level Chemistry (9701) 2025–2027 Syllabus (Version 2)
 * Organic Chemistry (Topics 13–21) & Analytical Techniques (Topic 22).
 * Includes updated 2025–2027 reagents in 15.1(c) and 16.2(b) (p. 97).
 * Strictly AS Level only — zero A2 topics (29–37) included.
 */
export const CHEMISTRY_9701_AS_NOTES_ORG_ANALYSIS: Record<string, SyllabusSubtopicNote[]> = {
  '9701-13': [
    {
      code: '13.1',
      title: 'Formulae, functional groups and the naming of organic compounds',
      summary:
        'Hydrocarbons contain C and H atoms only. Alkanes are saturated hydrocarbons with no functional group. Systematic IUPAC naming covers up to 6 carbons (6 + 6 for esters; straight chains only for esters and nitriles).',
      table: {
        caption: 'AS Level homologous series & functional groups ONLY (pp. 29–30)',
        headers: ['Homologous series', 'Functional group', 'Formula', 'Example'],
        rows: [
          ['Alkene', 'C=C double bond', 'R₂C=CR₂', 'propene'],
          ['Halogenoalkane (1°/2°/3°)', 'Halogen', 'R–X', '1-chloropropane'],
          ['Alcohol (1°/2°/3°)', 'Hydroxyl', 'R–OH', 'propan-1-ol'],
          ['Aldehyde', 'Carbonyl (terminal)', 'R–CHO', 'propanal'],
          ['Ketone', 'Carbonyl (internal)', 'R–CO–R′', 'propanone'],
          ['Carboxylic acid', 'Carboxyl', 'R–COOH', 'propanoic acid'],
          ['Ester', 'Ester', 'R–COO–R′', 'methyl propanoate'],
          ['Amine (primary only)', 'Amine', 'R–NH₂', 'propylamine'],
          ['Nitrile', 'Nitrile', 'R–C≡N', 'propanenitrile'],
        ],
      },
      points: [
        'Structural formula: minimal unambiguous detail (e.g. CH₃CH₂CH₂OH, CH₃CHCHCH₃ — never just C₃H₇OH or C₄H₈).',
        'Displayed formula: shows every atom and every covalent bond (e.g. –OH drawn explicitly as –O–H).',
        'Skeletal formula: carbon skeleton lines only; H on C omitted, functional groups shown.',
      ],
    },
    {
      code: '13.2',
      title: 'Characteristic organic reactions',
      definitions: [
        {
          term: 'Homologous series',
          text: 'A family of organic compounds with the same functional group and general formula, where successive members differ by CH₂.',
          keywords: ['same functional group', 'general formula', 'differ by CH₂'],
        },
        {
          term: 'Homolytic vs heterolytic fission',
          text: 'Homolytic: bond breaks evenly, one electron to each atom (forms free radicals). Heterolytic: both bonding electrons go to one atom (forms positive & negative ions).',
          keywords: ['evenly', 'free radicals', 'both bonding electrons', 'ions'],
        },
        {
          term: 'Nucleophile vs electrophile',
          text: 'A nucleophile is an electron-pair donor (attracted to δ⁺/positive centres). An electrophile is an electron-pair acceptor (attracted to electron-rich centres).',
          keywords: ['electron-pair donor', 'electron-pair acceptor'],
        },
      ],
      points: [
        'Reaction types: addition (one product only), substitution (atom/group replaced), elimination (small molecule removed to form C=C), hydrolysis (breakdown by water/aq acid/alkali), condensation (joining with loss of H₂O).',
        'Organic redox shorthand: [O] = one oxygen atom from oxidising agent; [H] = one hydrogen atom from reducing agent.',
        'Four AS mechanisms: free-radical substitution, electrophilic addition, nucleophilic substitution, nucleophilic addition. Curly arrows show movement of an electron PAIR and must start at a bond or a lone pair.',
      ],
    },
    {
      code: '13.3',
      title: 'Shapes of organic molecules; σ and π bonds',
      points: [
        'Molecules can be straight-chained, branched or cyclic.',
        'sp³ hybridised C (alkanes): 4 σ bonds, tetrahedral, 109.5°.',
        'sp² hybridised C (alkenes, carbonyls): 3 σ + 1 π bond, trigonal planar, 120° (ethene is planar).',
        'sp hybridised C (nitriles): 2 σ + 2 π bonds, linear, 180°.',
      ],
      diagramIds: ['sigma-pi-overlap'],
    },
    {
      code: '13.4',
      title: 'Isomerism: structural isomerism and stereoisomerism',
      definitions: [
        {
          term: 'Chiral centre',
          text: 'A carbon atom bonded to four different atoms or groups, giving rise to two non-superimposable mirror-image optical isomers (enantiomers).',
          keywords: ['four different atoms or groups', 'non-superimposable mirror-image'],
        },
      ],
      points: [
        'Structural isomerism (same molecular formula, different structural formula): chain (branched vs straight), positional (functional group in different position), and functional group (e.g. aldehyde vs ketone; alcohol vs ether).',
        'Geometrical (cis/trans) isomerism: requires (1) restricted rotation due to a π bond (C=C), AND (2) two different groups attached to EACH carbon of the C=C bond. (E/Z naming acceptable but not required at AS.)',
        'Meso compounds and diastereoisomers are NOT required at AS Level.',
      ],
      diagramIds: ['isomerism-types'],
    },
  ],

  '9701-14': [
    {
      code: '14.1',
      title: 'Alkanes',
      table: {
        caption: 'Alkane preparation & reactions (Syllabus 14.1)',
        headers: ['Process', 'Reagents & conditions', 'Notes / Products'],
        rows: [
          ['Hydrogenation of alkene', 'H₂(g), Pt or Ni catalyst + heat', 'Forms alkane'],
          ['Cracking of long alkane', 'Heated Al₂O₃ catalyst', 'Produces shorter alkane + alkene(s) from heavy fractions'],
          ['Complete combustion', 'Excess O₂(g)', 'CO₂ + H₂O'],
          ['Incomplete combustion', 'Limited O₂(g)', 'CO and/or C (soot) + H₂O'],
          ['Free-radical substitution', 'Cl₂ or Br₂, UV light', 'Forms halogenoalkane + HX (mixture of products)'],
        ],
      },
      mechanism: {
        name: 'Free-radical substitution (e.g. ethane + Cl₂)',
        reagents: 'Cl₂(g), UV light (homolytic fission)',
        steps: [
          {
            title: 'Initiation',
            equation: 'Cl₂ → 2Cl•',
            detail: 'UV light causes homolytic fission of the Cl–Cl bond, generating two free radicals.',
          },
          {
            title: 'Propagation (chain)',
            equation: 'C₂H₆ + Cl• → •C₂H₅ + HCl   ;   •C₂H₅ + Cl₂ → C₂H₅Cl + Cl•',
            detail: 'Each step consumes one radical and generates another, keeping the chain reaction going.',
          },
          {
            title: 'Termination',
            equation: '2Cl• → Cl₂   ;   •C₂H₅ + Cl• → C₂H₅Cl   ;   2•C₂H₅ → C₄H₁₀',
            detail: 'Two free radicals collide and combine to form a stable neutral molecule.',
          },
        ],
      },
      points: [
        'Alkanes are generally unreactive (especially towards polar reagents) because C–C and C–H bonds are strong and almost non-polar (C = 2.5, H = 2.1).',
        'Internal combustion pollutants: CO (toxic, binds haemoglobin), unburned hydrocarbons (smog/VOCs), NOₓ (acid rain & PAN). Catalytic converters (Pt/Pd/Rh) convert CO + NO → CO₂ + N₂ and oxidise unburned hydrocarbons to CO₂ + H₂O.',
      ],
    },
    {
      code: '14.2',
      title: 'Alkenes',
      table: {
        caption: 'Alkene preparation & reactions (Syllabus 14.2)',
        headers: ['Reaction', 'Reagents & conditions', 'Product / Observation'],
        rows: [
          ['Prep: elimination from R–X', 'Ethanolic NaOH + heat', 'Alkene + NaX + H₂O'],
          ['Prep: dehydration of alcohol', 'Heated Al₂O₃ or conc. H₂SO₄', 'Alkene + H₂O'],
          ['Hydrogenation', 'H₂(g), Pt/Ni catalyst + heat', 'Alkane'],
          ['Hydration (steam)', 'H₂O(g), H₃PO₄ catalyst', 'Alcohol'],
          ['Hydrohalogenation', 'HX(g), room temperature', 'Halogenoalkane (Markovnikov major product)'],
          ['Halogenation / C=C test', 'X₂ / aqueous Br₂, r.t.', 'Dihalogenoalkane (Br₂(aq): orange/brown → colourless)'],
          ['Mild oxidation', 'Cold dilute acidified KMnO₄', 'Diol (purple → colourless)'],
          ['Vigorous oxidation (cleavage)', 'Hot conc. acidified KMnO₄', 'C=CH₂ → CO₂; C=CHR → RCOOH; C=CR₂ → R₂C=O'],
          ['Addition polymerisation', 'High p / T / catalyst', 'Poly(alkene) (see Topic 20)'],
        ],
      },
      mechanism: {
        name: 'Markovnikov addition (propene + HBr)',
        reagents: 'HBr(g), room temperature (heterolytic)',
        steps: [
          {
            title: 'Step 1: Electrophilic attack',
            equation: 'CH₃CH=CH₂ + Hδ⁺–Brδ⁻ → CH₃CH⁺–CH₃ + :Br⁻',
            detail: 'Major intermediate is the secondary carbocation rather than the primary carbocation.',
            dipolesAndArrows: 'Curly arrow from C=C to Hδ⁺; arrow from H–Br bond to Brδ⁻.',
          },
          {
            title: 'Step 2: Stability & nucleophilic capture',
            equation: 'CH₃CH⁺–CH₃ + :Br⁻ → CH₃CHBrCH₃',
            detail: 'Secondary carbocation is more stable than primary (2 electron-donating alkyl groups vs 1) due to the stronger positive inductive effect. Major product: 2-bromopropane.',
            dipolesAndArrows: 'Curly arrow from lone pair on :Br⁻ to C⁺.',
          },
        ],
      },
      diagramIds: ['electrophilic-addition'],
    },
  ],

  '9701-15': [
    {
      code: '15.1',
      title: 'Halogenoalkanes',
      summary:
        'Updated 2025–2027 Syllabus (p. 97): alcohol → halogenoalkane reagents in 15.1(c) explicitly include HX(g), KCl + conc. H₂SO₄ or conc. H₃PO₄, PCl₃ + heat, PCl₅, or SOCl₂. Primary (1°), secondary (2°), tertiary (3°) depend on how many C atoms are bonded to the C bearing –X.',
      table: {
        caption: 'Halogenoalkane preparations & reactions (Syllabus 15.1)',
        headers: ['Conversion', 'Reagents & conditions', 'Mechanism / Product'],
        rows: [
          ['Prep from alkane', 'Cl₂ or Br₂, UV light', 'Free-radical substitution'],
          ['Prep from alkene', 'X₂ or HX(g), room temperature', 'Electrophilic addition'],
          ['Prep from alcohol (2025–27)', 'HX(g); OR KCl + conc. H₂SO₄/H₃PO₄; OR PCl₃ + heat; OR PCl₅; OR SOCl₂', 'Substitution → R–X'],
          ['R–X → alcohol', 'NaOH(aq) + heat (reflux)', 'Nucleophilic substitution (Sₙ1/Sₙ2)'],
          ['R–X → nitrile (+1 C)', 'KCN in ethanol + heat', 'Nucleophilic substitution'],
          ['R–X → primary amine', 'Excess NH₃ in ethanol, heated under pressure', 'Nucleophilic substitution'],
          ['Halogen ID test', 'AgNO₃ in ethanol (aq/warm)', 'AgCl white, AgBr cream, AgI yellow ppt'],
          ['R–X → alkene', 'NaOH in ethanol + heat', 'Elimination (removes HX)'],
        ],
      },
      points: [
        'Mechanism choice: 1° halogenoalkanes react predominantly via Sₙ2 (concerted 1-step); 3° via Sₙ1 (2-step via stable tertiary carbocation, positive inductive effect of 3 alkyl groups); 2° by a mixture of both.',
        'Rate of hydrolysis trend: R–I > R–Br > R–Cl (fastest with iodoalkanes). Controlled by C–X BOND ENERGY (C–Cl 340, C–Br 280, C–I 240 kJ mol⁻¹, p. 84), NOT bond polarity.',
      ],
      diagramIds: ['sn1-sn2'],
    },
  ],

  '9701-16': [
    {
      code: '16.1',
      title: 'Alcohols',
      summary:
        'Updated 2025–2027 Syllabus (p. 97): alcohol → halogenoalkane reagents in 16.2(b) explicitly include HX(g), KCl + conc. H₂SO₄ or conc. H₃PO₄, PCl₃ + heat, PCl₅, or SOCl₂. Classify alcohols as 1°, 2° or 3° (including polyols with more than one –OH).',
      table: {
        caption: 'Alcohol preparations & reactions (Syllabus 16.1–16.2)',
        headers: ['Reaction / Prep', 'Reagents & conditions', 'Product / Observation'],
        rows: [
          ['Prep from alkene (steam)', 'H₂O(g), H₃PO₄ catalyst', 'Alcohol'],
          ['Prep from alkene (diol)', 'Cold dilute acidified KMnO₄', 'Diol'],
          ['Prep from R–X', 'NaOH(aq) + heat', 'Alcohol'],
          ['Prep from aldehyde/ketone', 'NaBH₄ or LiAlH₄', '1° or 2° alcohol'],
          ['Prep from carboxylic acid', 'LiAlH₄ (in dry ether)', '1° alcohol (NaBH₄ does NOT work)'],
          ['Prep from ester', 'Dil. acid or dil. alkali + heat', 'Alcohol + carboxylic acid/salt'],
          ['Combustion', 'O₂(g)', 'CO₂ + H₂O'],
          ['→ Halogenoalkane (2025–27)', 'HX(g); KCl + conc. H₂SO₄/H₃PO₄; PCl₃ + heat; PCl₅; SOCl₂', 'R–X (steamy HCl with PCl₅/SOCl₂)'],
          ['With sodium', 'Na(s)', 'Alkoxide (RONa) + ½H₂(g) effervescence'],
          ['Oxidation (partial, 1°)', 'K₂Cr₂O₇/H⁺ (or KMnO₄/H⁺) + DISTILL', 'Aldehyde (Cr₂O₇²⁻: orange → green)'],
          ['Oxidation (complete, 1°)', 'K₂Cr₂O₇/H⁺ (or KMnO₄/H⁺) + REFLUX', 'Carboxylic acid (2° → ketone; 3° no rxn)'],
          ['Dehydration', 'Heated Al₂O₃ or conc. H₂SO₄', 'Alkene + H₂O'],
          ['Esterification', 'RCOOH + conc. H₂SO₄ catalyst', 'Ester + H₂O (reversible)'],
        ],
      },
      points: [
        'Iodoform (tri-iodomethane) test: warm with alkaline aqueous iodine, I₂(aq) + NaOH(aq). Positive ONLY for alcohols containing CH₃CH(OH)– (e.g. ethanol, propan-2-ol) → yellow precipitate of CHI₃ + carboxylate ion RCO₂⁻.',
        'Acidity of alcohols vs water: alcohols are WEAKER acids than water because the electron-donating alkyl group (positive inductive effect) destabilises the alkoxide ion R–O⁻, increasing electron density on O so it accepts H⁺ more readily.',
      ],
    },
  ],

  '9701-17': [
    {
      code: '17.1',
      title: 'Aldehydes and ketones',
      table: {
        caption: 'Carbonyl preparations, reactions & diagnostic tests (Syllabus 17.1 & p. 64)',
        headers: ['Test / Reaction', 'Reagents & conditions', 'Aldehyde (RCHO)', 'Ketone (RCOR′)'],
        rows: [
          ['Prep from alcohol', 'K₂Cr₂O₇/H⁺ or KMnO₄/H⁺ + distill', 'From 1° alcohol', 'From 2° alcohol'],
          ['Reduction', 'NaBH₄ or LiAlH₄', '→ 1° alcohol', '→ 2° alcohol'],
          ['Nucleophilic addition', 'HCN, KCN catalyst + heat', '→ hydroxynitrile', '→ hydroxynitrile'],
          ['2,4-DNPH test', '2,4-DNPH reagent', 'Orange/yellow ppt', 'Orange/yellow ppt'],
          ['Fehling’s reagent', 'Warm with Fehling’s', 'Orange/red ppt (Cu₂O)', 'No change (stays blue)'],
          ['Tollens’ reagent', 'Warm with Tollens’', 'Silver mirror / black ppt', 'No change (colourless)'],
          ['Iodoform test', 'Alkaline I₂(aq), warm', 'Yellow ppt CHI₃ if CH₃CO– (ethanal)', 'Yellow ppt CHI₃ if CH₃CO–'],
        ],
      },
      points: [
        '2,4-DNPH detects ANY carbonyl group (aldehyde or ketone). Fehling’s and Tollens’ distinguish aldehydes (easily oxidised to carboxylic acids) from ketones (cannot be oxidised further).',
        'Iodoform reaction produces yellow ppt of CHI₃ plus carboxylate anion RCO₂⁻ (reduces carbon chain by 1 C).',
      ],
      diagramIds: ['nucleophilic-addition'],
    },
  ],

  '9701-18': [
    {
      code: '18.1',
      title: 'Carboxylic acids',
      summary:
        'AS scope covers carboxylic acids and esters only (acyl chlorides are A2 Topic 33).',
      table: {
        caption: 'Carboxylic acid preparation & reactions (Syllabus 18.1)',
        headers: ['Process', 'Reagents & conditions', 'Products'],
        rows: [
          ['Prep: oxidation', '1° alcohol or aldehyde + K₂Cr₂O₇/H⁺ (or KMnO₄/H⁺), reflux', 'RCOOH'],
          ['Prep: nitrile hydrolysis', 'Dil. acid OR dil. alkali (+ acidification), heat', 'RCOOH'],
          ['Prep: ester hydrolysis', 'Dil. acid OR dil. alkali + heat (+ acidification)', 'RCOOH + alcohol'],
          ['With reactive metals', 'e.g. Na or Mg (redox)', 'Salt (RCOO⁻M⁺) + H₂(g)'],
          ['With alkalis', 'NaOH(aq) (neutralisation)', 'Salt + H₂O(l)'],
          ['With carbonates', 'Na₂CO₃ / NaHCO₃ (acid–base)', 'Salt + H₂O(l) + CO₂(g) (effervescence)'],
          ['Esterification', 'Alcohol + conc. H₂SO₄ catalyst, heat', 'Ester + H₂O (equilibrium)'],
          ['Reduction', 'LiAlH₄ in dry ether', '1° alcohol (NaBH₄ is too weak)'],
        ],
      },
    },
    {
      code: '18.2',
      title: 'Esters',
      equations: [
        { label: 'Formation', expr: 'RCOOH + R′OH ⇌ RCOOR′ + H₂O', note: 'Conc. H₂SO₄ catalyst, heat (condensation)' },
        { label: 'Acid hydrolysis', expr: 'RCOOR′ + H₂O ⇌ RCOOH + R′OH', note: 'Dil. acid + heat (reversible)' },
        { label: 'Alkaline hydrolysis', expr: 'RCOOR′ + NaOH → RCOO⁻Na⁺ + R′OH', note: 'Dil. alkali + heat (goes to completion; acidify to get RCOOH)' },
      ],
      points: [
        'Naming esters: alkyl group from alcohol first (–yl), acyl group from carboxylic acid second (–oate), e.g. ethanol + propanoic acid → ethyl propanoate.',
      ],
    },
  ],

  '9701-19': [
    {
      code: '19.1',
      title: 'Primary amines',
      summary:
        'AS Level covers primary amines ONLY (classification of amines, secondary/tertiary amines, phenylamine, azo dyes, amides and amino acids are A2 Topic 34).',
      equations: [
        { label: 'Preparation', expr: 'R–X + NH₃ → R–NH₂ + HX', note: 'Excess NH₃ in ethanol, heated under pressure (sealed tube)' },
      ],
      points: [
        'Excess NH₃ suppresses further nucleophilic substitution of the primary amine with remaining R–X.',
      ],
    },
    {
      code: '19.2',
      title: 'Nitriles and hydroxynitriles',
      equations: [
        { label: 'Nitrile prep (+1 C)', expr: 'R–X + KCN → R–CN + KX', note: 'KCN in ethanol + heat (nucleophilic substitution)' },
        { label: 'Hydroxynitrile prep (+1 C)', expr: 'RCHO + HCN → RCH(OH)CN', note: 'HCN, KCN catalyst + heat (nucleophilic addition)' },
        { label: 'Acid hydrolysis', expr: 'R–CN + 2H₂O + H⁺ → RCOOH + NH₄⁺', note: 'Dil. acid + heat under reflux' },
        { label: 'Alkaline hydrolysis', expr: 'R–CN + OH⁻ + H₂O → RCOO⁻ + NH₃', note: 'Dil. alkali + heat, then acidify for RCOOH' },
      ],
      points: [
        'Both nitrile-forming routes extend the carbon chain by EXACTLY 1 carbon atom (step-up synthesis).',
      ],
    },
  ],

  '9701-20': [
    {
      code: '20.1',
      title: 'Addition polymerisation',
      summary:
        'AS Level covers addition polymerisation ONLY (condensation polymers such as polyesters/polyamides are A2 Topic 35).',
      table: {
        caption: 'Key AS addition polymers',
        headers: ['Monomer', 'Polymer', 'Repeat unit'],
        rows: [
          ['Ethene (CH₂=CH₂)', 'Poly(ethene)', '–[CH₂–CH₂]–'],
          ['Chloroethene (CH₂=CHCl)', 'Poly(chloroethene) / PVC', '–[CH₂–CHCl]–'],
          ['Propene (CH₃CH=CH₂)', 'Poly(propene)', '–[CH(CH₃)–CH₂]–'],
        ],
      },
      points: [
        'To draw a repeat unit: replace C=C with C–C, keep side groups on their respective carbons, and draw trailing extension bonds through the brackets.',
        'To find the monomer from a polymer section: isolate 2 adjacent backbone carbons and restore the C=C double bond.',
        'Disposal issues: (1) non-biodegradable because strong, non-polar C–C and C–H bonds are inert to hydrolysis and microbial breakdown; (2) combustion produces harmful gases (e.g. CO from incomplete combustion, toxic HCl from PVC).',
      ],
    },
  ],

  '9701-21': [
    {
      code: '21.1',
      title: 'Organic synthesis',
      summary:
        'Synthesise multi-step routes and predict reactions of polyfunctional molecules using AS Level functional groups and reagents strictly (Topics 13–20).',
      points: [
        'Check carbon count FIRST: +1 C → KCN/EtOH on R–X or HCN/KCN on carbonyl; −1 C → iodoform (CH₃CO– / CH₃CH(OH)–) or oxidative cleavage of terminal =CH₂.',
        'Always write BOTH reagent AND exact condition (e.g. aqueous vs ethanolic, distillation vs reflux, cold dilute vs hot conc. KMnO₄, catalyst, dry ether).',
        'For molecules with multiple functional groups, evaluate each group independently (e.g. alkene + alcohol: Br₂(aq) adds across C=C; Na(s) reacts only with –OH; K₂Cr₂O₇/H⁺ oxidises 1°/2° –OH without cleaving C=C).',
        'Identify by-products when analysing a route (e.g. HCl from PCl₅/SOCl₂, NaBr from NaOH(aq), H₂O from esterification/dehydration).',
      ],
      diagramIds: ['organic-synthesis-map'],
    },
  ],

  '9701-22': [
    {
      code: '22.1',
      title: 'Infrared (IR) spectroscopy',
      summary:
        'Match characteristic absorption troughs (wavenumbers in cm⁻¹) from the Data Section (p. 90) to AS functional groups only. Always name the specific vibrating bond (e.g. "C=O stretch"), not just the compound class.',
      table: {
        caption: 'AS Level IR absorption ranges ONLY (Data Section, p. 90)',
        headers: ['Bond', 'AS functional group(s)', 'Wavenumber / cm⁻¹'],
        rows: [
          ['C–O', 'Hydroxy (alcohol), ester', '1040–1300'],
          ['C=C', 'Alkene', '1500–1680'],
          ['C=O', 'Carbonyl (aldehyde/ketone), carboxyl', '1670–1740'],
          ['C=O', 'Ester', '1710–1750'],
          ['C≡N', 'Nitrile', '2200–2250'],
          ['C–H', 'Alkane (present in almost all organics)', '2850–2950'],
          ['N–H', 'Primary amine', '3300–3500'],
          ['O–H', 'Carboxyl (very broad)', '2500–3000'],
          ['O–H', 'Hydroxy (broad)', '3200–3600'],
        ],
      },
      points: [
        'C–H stretches (2850–2950 cm⁻¹) appear in nearly every organic spectrum — never use them alone to identify a functional group.',
        'Note: Amide C=O (1640–1690) and aromatic C=C are A2 functional groups; TLC, GLC, ¹³C-NMR and ¹H-NMR are all A2 Topic 37.',
      ],
    },
    {
      code: '22.2',
      title: 'Mass spectrometry',
      equations: [
        { label: 'Isotopic A_r', expr: 'A_r = Σ(m/e × abundance) / Σ(abundance)', note: 'From peak heights / % abundance', example: 'Cu (m/e 63 at 69%, m/e 65 at 31%) ⇒ Aᵣ = (63 × 69 + 65 × 31) / 100 = 63.62' },
        { label: 'Carbon count (M+1)', expr: 'n = (100 × abundance of [M+1]⁺) / (1.1 × abundance of M⁺)', note: 'Due to ¹³C (1.1% natural abundance)', example: 'M⁺ = 90%, [M+1]⁺ = 3.0% ⇒ n = (100 × 3.0) / (1.1 × 90) ≈ 3.03 ⇒ 3 C atoms' },
      ],
      points: [
        'Knowledge of how the mass spectrometer operates is NOT required at AS Level.',
        'Molecular ion peak (M⁺) gives the relative molecular mass M_r of the molecule.',
        'Common simple fragment ions: CH₃⁺ (15), C₂H₅⁺ (29), CHO⁺ (29), CH₃CO⁺ (43), C₃H₇⁺ (43), COOH⁺ (45).',
        '[M+2]⁺ halogen signature: M⁺ : [M+2]⁺ ≈ 3 : 1 indicates 1 chlorine atom (³⁵Cl 75% : ³⁷Cl 25%); ≈ 1 : 1 indicates 1 bromine atom (⁷⁹Br 50% : ⁸¹Br 50%).',
      ],
      diagramIds: ['ir-mass-spec'],
    },
  ],
};
