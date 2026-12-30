import type { SyllabusSubtopicNote } from '../types/caie';

/**
 * Cambridge International A Level Chemistry (9701) — 2025–2027 Syllabus (Version 2)
 * A2 Level Revision Notes: Organic Chemistry & Analysis (Topics 29–37 strictly).
 * Source: official syllabus pp. 47–55, 78–79, 88–89.
 */
export const CHEMISTRY_9701_A2_NOTES_ORG_ANALYSIS: Record<string, SyllabusSubtopicNote[]> = {
  '9701-29': [
    {
      code: '29.1',
      title: 'Formulas, functional groups and the naming of organic compounds',
      summary:
        'A2 introduces aromatic rings, halogenoarenes, phenols, acyl chlorides, secondary/tertiary amines, amides, and amino acids. Displayed formulas are not expected where a benzene ring is present.',
      table: {
        caption: 'New A2 homologous series and functional groups (syllabus p. 47)',
        headers: ['Homologous series', 'Functional group', 'Structural formula', 'Naming / Example'],
        rows: [
          ['Arene', 'arene (benzene ring)', 'C₆H₆ / ring with circle', 'benzene (displayed formula not expected)'],
          ['Halogenoarene', 'halogen (–X)', 'C₆H₅–X', 'chlorobenzene (when X = Cl)'],
          ['Phenol', 'phenol (–OH on ring)', 'C₆H₅–OH', 'phenol; e.g. 2,4,6-tribromophenol'],
          ['Acyl chloride', 'acyl chloride (–COCl)', 'R–COCl', 'propanoyl chloride (up to 6 C)'],
          ['Amines (2° & 3°)', 'amine (–NH–, –N<)', 'R₂NH, R₃N', 'naming of 2° and 3° amines is not required'],
          ['Amide (1°, 2° & 3°)', 'amide (–CONH₂ / –CONHR / –CONR₂)', 'R–CONH₂', 'propanamide (up to 6 + 6 C)'],
          ['Amino acid', 'amine and carboxyl', 'HO–CO–CHRNH₂', '2-aminoethanoic acid'],
        ],
      },
      points: [
        'Use systematic numbering for simple substituted benzenes: e.g. 3-nitrobenzoic acid (–COOH at C1 takes priority) and 2,4,6-tribromophenol (–OH at C1).',
        'Cambridge prefers the hexagon-with-inner-circle symbol for the delocalised benzene ring (p. 78).',
        'Aliphatic molecules up to 6 carbons (6 + 6 for esters and amides; straight chains only for esters and nitriles) including single rings up to 6 carbons may be tested.',
      ],
    },
    {
      code: '29.2',
      title: 'Characteristic organic reactions',
      summary:
        'Two key A2 reaction mechanism classes join AS mechanisms: electrophilic substitution (arenes) and addition–elimination (acyl chlorides).',
      definitions: [
        {
          term: 'Electrophilic substitution',
          text: 'A reaction in which an electrophile (electron-pair acceptor) replaces an atom or group (usually H⁺) attached to an aromatic ring.',
          keywords: ['electrophile', 'replaces', 'aromatic ring'],
        },
        {
          term: 'Addition–elimination',
          text: 'A two-stage reaction in which a nucleophile first adds across a polar C=O double bond to form a tetrahedral intermediate, followed by elimination of a small molecule (such as HCl) to restore C=O.',
          keywords: ['nucleophile', 'adds', 'tetrahedral intermediate', 'elimination', 'small molecule'],
        },
      ],
    },
    {
      code: '29.3',
      title: 'Shapes of aromatic organic molecules; σ and π bonds',
      summary:
        'Benzene (C₆H₆) is a planar, regular hexagonal ring of sp² hybridised carbon atoms with bond angles of 120° and a delocalised π electron system.',
      points: [
        'Each carbon atom uses three sp² hybrid orbitals to form three σ bonds (two C–C and one C–H), giving a planar hexagonal framework with 120° bond angles.',
        'Each carbon has one unhybridised p orbital perpendicular to the plane of the ring containing one electron.',
        'Adjacent p orbitals overlap sideways around the whole ring above and below the plane to form a continuous delocalised π electron system (all C–C bond lengths equal and intermediate between C–C and C=C; average bond energy 520 kJ mol⁻¹).',
        'Because delocalisation confers extra aromatic stability, benzene resists addition reactions (which would disrupt the π ring) and undergoes substitution instead.',
      ],
    },
    {
      code: '29.4',
      title: 'Optical isomerism and chirality in drugs',
      summary:
        'Enantiomers share identical physical and chemical properties except for rotating plane-polarised light in opposite directions and interacting differently with chiral biological targets. (Meso compounds and diastereoisomers are not required.)',
      definitions: [
        {
          term: 'Optically active',
          text: 'A substance or mixture capable of rotating the plane of plane-polarised light.',
          keywords: ['rotating', 'plane', 'plane-polarised light'],
        },
        {
          term: 'Racemic mixture',
          text: 'An equimolar (50:50) mixture of two enantiomers that is optically inactive because their equal and opposite rotations of plane-polarised light cancel out.',
          keywords: ['equimolar', 'two enantiomers', 'optically inactive', 'cancel'],
        },
      ],
      points: [
        'Two enantiomers of a chiral drug can show different biological activities because biological receptors/enzymes are themselves chiral (one enantiomer may be therapeutic while the other is inactive or causes harmful side effects).',
        'Synthesising a racemic drug therefore creates the need to separate the two enantiomers (reducing yield and increasing cost) — or to use chiral catalysts / asymmetric synthesis to produce a single pure optical isomer.',
        'When drawing 3D optical isomers, show the mirror plane and use wedge/dash bonds clearly around the chiral centre (syllabus p. 79).',
      ],
    },
  ],

  '9701-30': [
    {
      code: '30.1',
      title: 'Arenes (benzene and methylbenzene)',
      summary:
        'Arenes undergo electrophilic substitution to preserve their stable delocalised π ring system. Substituents direct incoming electrophiles either to positions 2,4 (activating/electron-donating) or position 3 (deactivating/electron-withdrawing).',
      table: {
        caption: 'Key reactions of benzene and methylbenzene (syllabus p. 49)',
        headers: ['Reaction', 'Reagents & conditions', 'Product (from benzene / methylbenzene)'],
        rows: [
          ['Ring halogenation', 'Cl₂ or Br₂ + anhydrous AlCl₃ or AlBr₃ catalyst (dry, room temp / gentle heat)', 'Chlorobenzene / bromobenzene; 2- and 4-chloromethylbenzene'],
          ['Side-chain halogenation', 'Cl₂ or Br₂ + UV light (no AlCl₃ catalyst)', '(Chloromethyl)benzene, C₆H₅CH₂Cl (free-radical substitution on methyl group only)'],
          ['Nitration', 'Conc. HNO₃ + conc. H₂SO₄, 25–60 °C (55 °C typical; above 60 °C causes dinitration)', 'Nitrobenzene (C₆H₅NO₂); 2- and 4-nitromethylbenzene'],
          ['Friedel–Crafts alkylation', 'CH₃Cl + anhydrous AlCl₃ catalyst, heat', 'Methylbenzene (C₆H₅CH₃)'],
          ['Friedel–Crafts acylation', 'CH₃COCl + anhydrous AlCl₃ catalyst, heat', 'Phenylethanone (C₆H₅COCH₃)'],
          ['Side-chain oxidation', 'Hot alkaline KMnO₄ (reflux), then dilute acid (e.g. H₂SO₄/HCl)', 'Benzoic acid (C₆H₅COOH); any alkyl side-chain with a benzylic H oxidises to –COOH'],
          ['Hydrogenation', 'H₂ + Pt or Ni catalyst, heat', 'Cyclohexane (C₆H₁₂) / methylcyclohexane'],
        ],
      },
      mechanism: {
        name: 'Electrophilic substitution in benzene (nitration & bromination)',
        reagents: 'Nitration: conc. HNO₃ / conc. H₂SO₄ (25–60 °C)   |   Bromination: Br₂ / anhydrous AlBr₃',
        steps: [
          {
            title: '1. Generation of the electrophile',
            equation: 'HNO₃ + 2H₂SO₄ → NO₂⁺ + 2HSO₄⁻ + H₃O⁺   |   Br₂ + AlBr₃ → Br⁺ + AlBr₄⁻',
            detail: 'H₂SO₄ protonates HNO₃ to generate the nitronium ion NO₂⁺; AlBr₃ acts as a halogen carrier (Lewis acid) to generate Br⁺ (or polarise Br₂).',
          },
          {
            title: '2. Electrophilic attack to form carbocation intermediate',
            equation: 'C₆H₆ + NO₂⁺ → [C₆H₆NO₂]⁺',
            detail: 'A curly arrow runs from the delocalised π ring circle directly to the N atom of NO₂⁺ (or to Br⁺).',
            dipolesAndArrows: 'In the intermediate, draw the horseshoe (partial delocalised ring) spanning the 5 sp² carbons (NOT touching the sp³ carbon bonded to H and NO₂), with the + charge inside the horseshoe.',
          },
          {
            title: '3. Loss of H⁺ and restoration of aromaticity',
            equation: '[C₆H₆NO₂]⁺ → C₆H₅NO₂ + H⁺   (H⁺ + HSO₄⁻ → H₂SO₄)',
            detail: 'A curly arrow runs from the C–H bond (NOT the H atom) back into the ring to restore the complete delocalised π circle. The catalyst (H₂SO₄ or AlBr₃) is regenerated.',
          },
        ],
      },
      points: [
        'Why substitution predominates over addition: addition destroys the delocalised π system (losing aromatic stabilisation energy), whereas substitution restores the stable delocalised ring.',
        'Directing effects (required 9701 list):',
        '• 2,4-directing (and ring-activating / electron-donating): –NH₂, –OH, –R (alkyl groups, e.g. –CH₃).',
        '• 3-directing (and ring-deactivating / electron-withdrawing): –NO₂, –COOH, –COR (acyl/carbonyl).',
        'Ring vs side-chain halogenation of methylbenzene: use AlCl₃/AlBr₃ (dark) for ring electrophilic substitution; use UV light (no catalyst) for side-chain free-radical substitution.',
      ],
      diagramIds: ['benzene-electrophilic-sub'],
    },
  ],

  '9701-31': [
    {
      code: '31.1',
      title: 'Halogen compounds (halogenoarenes)',
      summary:
        'Syllabus alignment note: In the official 2025–2027 Cambridge 9701 syllabus (p. 49), Topic 31 covers Halogen compounds (halogenoarenes), while acyl chlorides sit in Topic 33.3.',
      equations: [
        {
          label: 'Preparation of halogenoarenes from arenes',
          expr: 'C₆H₆ + Cl₂ → C₆H₅Cl + HCl   (anhydrous AlCl₃ catalyst)',
          note: 'With methylbenzene (–CH₃ is 2,4-directing): forms a mixture of 2-chloromethylbenzene and 4-chloromethylbenzene. Use Br₂ / AlBr₃ for bromoarenes.',
        },
      ],
      table: {
        caption: 'Reactivity comparison: chloroethane vs chlorobenzene',
        headers: ['Compound', 'Hydrolysis / nucleophilic substitution', 'Explanation'],
        rows: [
          ['Chloroethane (C₂H₅Cl)', 'Readily hydrolysed by NaOH(aq) / heat (forms ethanol + Cl⁻)', 'The C–Cl bond is a normal polar single bond; δ⁺ carbon is readily attacked by nucleophiles such as OH⁻ (S_N2).'],
          ['Chlorobenzene (C₆H₅Cl)', 'Unreactive / resists hydrolysis under normal conditions', 'A lone pair of electrons on the Cl atom overlaps with the delocalised π system of the benzene ring. This gives the C–Cl bond partial double-bond character, making it stronger and shorter, and the high electron density of the ring also repels incoming nucleophiles.'],
        ],
      },
      points: [
        'For acyl chlorides (preparation with PCl₅/PCl₃/SOCl₂ and addition–elimination reactions with H₂O, alcohols, phenols, NH₃, and amines), see Topic 33.3 below.',
        'Do not describe the lone pair on Cl as forming a full double bond — always use "delocalised into the π ring system" giving "partial double-bond character" and a "stronger C–Cl bond".',
      ],
    },
  ],

  '9701-32': [
    {
      code: '32.1',
      title: 'Alcohols (reaction with acyl chlorides)',
      summary:
        'Alcohols react vigorously with acyl chlorides at room temperature to form esters without needing an acid catalyst or heating.',
      equations: [
        {
          label: 'Formation of ethyl ethanoate',
          expr: 'CH₃COCl + CH₃CH₂OH → CH₃COOCH₂CH₃ + HCl(g)   (room temperature)',
          note: 'Produces misty white fumes of HCl(g). Faster and higher-yielding (irreversible) than carboxylic acid + alcohol.',
        },
      ],
    },
    {
      code: '32.2',
      title: 'Phenol',
      summary:
        'Phenol (C₆H₅OH) is weakly acidic and far more reactive toward electrophilic substitution than benzene because the oxygen lone pair donates electron density into the π ring.',
      equations: [
        {
          label: 'Preparation of phenol from phenylamine (two steps)',
          expr: 'Step 1 (<10 °C): C₆H₅NH₂ + HNO₂ + HCl → C₆H₅N₂⁺Cl⁻ + 2H₂O\nStep 2 (warm): C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂(g) + HCl',
          note: 'HNO₂ is generated in situ using NaNO₂ + dilute acid (e.g. HCl) below 10 °C.',
        },
        {
          label: 'Acidic reactions of phenol',
          expr: 'C₆H₅OH + NaOH(aq) → C₆H₅O⁻Na⁺(aq) + H₂O(l)\n2C₆H₅OH + 2Na(s) → 2C₆H₅O⁻Na⁺ + H₂(g)',
          note: 'Phenol reacts with NaOH(aq) and Na(s), but does NOT react with Na₂CO₃(aq) (distinguishes phenol from carboxylic acids).',
        },
        {
          label: 'Electrophilic substitution & azo coupling',
          expr: 'Nitration (dilute HNO₃(aq), r.t.): forms 2-nitrophenol + 4-nitrophenol\nBromination (Br₂(aq), r.t.): C₆H₅OH + 3Br₂(aq) → 2,4,6-tribromophenol(s) [white ppt.] + 3HBr\nCoupling (NaOH(aq), <10 °C): C₆H₅N₂⁺ + C₆H₅O⁻ → C₆H₅–N=N–C₆H₄OH (azo dye)',
          note: 'Phenol decolorises bromine water and forms a white precipitate with an antiseptic smell.',
        },
      ],
      table: {
        caption: 'Relative acidities: ethanol < water < phenol (and comparison with benzene)',
        headers: ['Species', 'Relative acidity', 'Explanation'],
        rows: [
          ['Ethanol (C₂H₅OH)', 'Weakest (less acidic than water)', 'Electron-donating alkyl group intensifies negative charge on ethoxide ion (C₂H₅O⁻), destabilising the conjugate base.'],
          ['Water (H₂O)', 'Intermediate', 'No alkyl group or aromatic ring stabilising OH⁻.'],
          ['Phenol (C₆H₅OH)', 'Strongest of the three (weak acid, pH < 7)', 'The negative charge (lone pair) on the phenoxide oxygen (C₆H₅O⁻) is delocalised into the π electron system of the benzene ring. This spreads out the charge, stabilises the conjugate base, and shifts equilibrium right to release H⁺ more readily.'],
        ],
      },
      points: [
        'Why phenol reacts under milder conditions than benzene (dilute HNO₃ r.t. vs conc. HNO₃/H₂SO₄ 55 °C; Br₂(aq) vs Br₂ + AlBr₃): a lone pair on the oxygen of –OH overlaps with / is delocalised into the benzene π ring, increasing electron density in the ring and polarising the incoming electrophile (e.g. Br₂) more strongly.',
        'The –OH group in phenol is activating and 2,4,6-directing.',
        'Apply these exact reactions to other phenolic compounds such as naphthol (e.g. reacts with NaOH, Na, diazonium salts in NaOH, Br₂(aq), dilute HNO₃).',
      ],
    },
  ],

  '9701-33': [
    {
      code: '33.1',
      title: 'Carboxylic acids',
      summary:
        'A2 covers benzoic acid synthesis, acyl chloride formation, further oxidation of methanoic and ethanedioic acids, and inductive effects explaining acid strengths.',
      equations: [
        {
          label: 'Preparation of benzoic acid',
          expr: 'C₆H₅CH₃ + 3[O] → C₆H₅COOH + H₂O   (hot alkaline KMnO₄, then dilute acid)',
          note: 'Hot alkaline KMnO₄ initially forms potassium benzoate (C₆H₅COO⁻K⁺); acidification precipitates benzoic acid.',
        },
        {
          label: 'Converting carboxylic acids to acyl chlorides',
          expr: 'RCOOH + PCl₅ → RCOCl + POCl₃ + HCl\n3RCOOH + PCl₃ → 3RCOCl + H₃PO₃  (heat)\nRCOOH + SOCl₂ → RCOCl + SO₂ + HCl',
          note: 'SOCl₂ is convenient because both by-products (SO₂ and HCl) are gases.',
        },
        {
          label: 'Oxidation of HCOOH and HOOCCOOH',
          expr: 'HCOOH + [O] → CO₂ + H₂O   (Fehling’s, Tollens’, acidified KMnO₄ or K₂Cr₂O₇)\nHOOCCOOH + [O] → 2CO₂ + H₂O   (warm acidified KMnO₄)',
          note: 'HCOOH contains an aldehyde-like –CHO fragment so it reduces both Tollens’ (silver mirror) and Fehling’s (brick-red ppt.).',
        },
      ],
      table: {
        caption: 'Relative acidities: alcohols < phenols < carboxylic acids & Cl-substituted acids',
        headers: ['Comparison', 'Order of acid strength (strongest → weakest)', 'Explanation'],
        rows: [
          ['Functional groups', 'Carboxylic acids > phenols > alcohols', 'In RCOO⁻, the negative charge is delocalised over TWO electronegative oxygen atoms (stabilised most). In C₆H₅O⁻, negative charge is delocalised into the π ring (less effective). In RO⁻, the alkyl group pushes electrons onto O, intensifying the charge (least stable).'],
          ['Chlorine substitution', 'CCl₃COOH > CHCl₂COOH > CH₂ClCOOH > CH₃COOH', 'Electronegative Cl atoms exert a negative inductive effect, withdrawing electron density through the σ bonds. This weakens the O–H bond and disperses the negative charge on the carboxylate anion (conjugate base), increasing its stability and making the acid stronger.'],
        ],
      },
      points: [
        'Use the precise phrase "stronger acid" (greater dissociation) rather than just "more acidic" when comparing pK_a or pH of equal-concentration solutions.',
      ],
    },
    {
      code: '33.2',
      title: 'Esters (from acyl chlorides)',
      summary:
        'Acyl chlorides react rapidly at room temperature with alcohols and phenols to produce esters and HCl(g).',
      equations: [
        {
          label: 'Ethyl ethanoate',
          expr: 'CH₃COCl + CH₃CH₂OH → CH₃COOCH₂CH₃ + HCl   (r.t.)',
          note: 'Irreversible esterification.',
        },
        {
          label: 'Phenyl benzoate',
          expr: 'C₆H₅COCl + C₆H₅OH → C₆H₅COOC₆H₅ + HCl   (r.t.)',
          note: 'Phenol reacts poorly with carboxylic acids directly, so acyl chlorides (or NaOH(aq) with phenol to form phenoxide) are used to prepare phenyl esters.',
        },
      ],
    },
    {
      code: '33.3',
      title: 'Acyl chlorides',
      summary:
        'Acyl chlorides (RCOCl) are the most reactive carboxylic acid derivatives and undergo rapid addition–elimination reactions at room temperature.',
      table: {
        caption: 'Reactions of acyl chlorides (RCOCl) at room temperature (syllabus p. 51)',
        headers: ['Reactant', 'Equation', 'Organic product'],
        rows: [
          ['Water (hydrolysis)', 'RCOCl + H₂O → RCOOH + HCl', 'Carboxylic acid'],
          ['Alcohol (R′OH)', 'RCOCl + R′OH → RCOOR′ + HCl', 'Ester (e.g. ethyl ethanoate)'],
          ['Phenol (C₆H₅OH)', 'RCOCl + C₆H₅OH → RCOOC₆H₅ + HCl', 'Phenyl ester (e.g. phenyl benzoate)'],
          ['Ammonia (NH₃)', 'RCOCl + NH₃ → RCONH₂ + HCl  (excess NH₃ forms NH₄Cl)', 'Primary amide'],
          ['1° or 2° amine (R′NH₂ / R′₂NH)', 'RCOCl + R′NH₂ → RCONHR′ + HCl', 'N-substituted (2° or 3°) amide'],
        ],
      },
      mechanism: {
        name: 'Addition–elimination mechanism of acyl chlorides (e.g. RCOCl + H₂O or R′NH₂)',
        reagents: 'H₂O, R′OH, C₆H₅OH, NH₃, or 1°/2° amine at room temperature',
        steps: [
          {
            title: '1. Nucleophilic addition to the δ⁺ carbonyl carbon',
            detail: 'Show δ⁺ on C and δ⁻ on O (and δ⁻ on Cl) of R–C(=O)–Cl. One curly arrow runs from the lone pair on the nucleophile (e.g. :OH₂ or :NH₂R′) to the δ⁺ carbonyl carbon; a second curly arrow breaks the π bond of C=O onto the O atom.',
            dipolesAndArrows: 'Include the lone pair on the attacking atom and dipoles C(δ⁺)=O(δ⁻).',
          },
          {
            title: '2. Elimination from the tetrahedral intermediate',
            detail: 'The intermediate carries O⁻ (with lone pair), –Cl, and the positively charged added group (e.g. –⁺OH₂). A curly arrow from the lone pair on O⁻ reforms the C=O bond, a second arrow breaks the C–Cl bond onto Cl (releasing Cl⁻), and a third arrow from an O–H (or N–H) bond removes H⁺ (yielding HCl overall).',
          },
        ],
      },
      points: [
        'Relative ease of hydrolysis: acyl chlorides (very fast at r.t.) > alkyl chlorides (slow; require NaOH(aq) + heat) > aryl chlorides / halogenoarenes (no reaction / extremely resistant).',
        'Why acyl chlorides hydrolyse fastest: the carbonyl carbon is strongly δ⁺ because it is bonded to two highly electronegative atoms (O and Cl), attracting nucleophiles strongly; the C=O double bond allows the low-energy addition–elimination pathway.',
        'Why aryl chlorides resist hydrolysis: lone pair on Cl is delocalised into the benzene π ring, giving the C–Cl bond partial double-bond character (stronger bond) and the electron-rich ring repels nucleophiles.',
      ],
      diagramIds: ['acyl-chloride-add-elim'],
    },
  ],

  '9701-34': [
    {
      code: '34.1',
      title: 'Primary and secondary amines',
      summary:
        'Amines act as nucleophiles and weak Brønsted–Lowry bases because the nitrogen lone pair can form a dative bond to a proton (H⁺) or δ⁺ carbon.',
      table: {
        caption: 'Preparation of primary and secondary amines (syllabus p. 51)',
        headers: ['Route', 'Reagents & conditions', 'Product'],
        rows: [
          ['Halogenoalkane + NH₃', 'NH₃ in ethanol, heated under pressure (sealed tube)', '1° amine (R–NH₂); excess NH₃ suppresses further substitution to 2°/3° amines'],
          ['Halogenoalkane + 1° amine', 'Primary amine in ethanol, heated in a sealed tube / under pressure', '2° amine (R–NH–R′)'],
          ['Reduction of amide', 'LiAlH₄ (in dry ether)', 'Amine (RCONH₂ + 4[H] → RCH₂NH₂ + H₂O)'],
          ['Reduction of nitrile', 'LiAlH₄ (in dry ether) OR H₂ / Ni catalyst', '1° amine (RCN + 4[H] → RCH₂NH₂)'],
        ],
      },
      points: [
        'Condensation reaction: NH₃ or a 1°/2° amine reacts with an acyl chloride at room temperature to form an amide and HCl (addition–elimination).',
        'Aqueous basicity of aliphatic amines: RNH₂ + H₂O ⇌ RNH₃⁺ + OH⁻. Electron-donating alkyl groups exert a positive inductive effect, increasing electron density on nitrogen so its lone pair is more available to accept a proton (H⁺).',
      ],
    },
    {
      code: '34.2',
      title: 'Phenylamine and azo compounds',
      summary:
        'Phenylamine (C₆H₅NH₂) is a weaker base than ammonia and aliphatic amines because the N lone pair is delocalised into the benzene ring, which also makes the ring highly reactive toward Br₂(aq).',
      equations: [
        {
          label: 'Preparation of phenylamine from benzene',
          expr: '1. C₆H₆ → C₆H₅NO₂  (conc. HNO₃ / conc. H₂SO₄, 25–60 °C)\n2. C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O  (hot Sn / conc. HCl, then NaOH(aq) to liberate free amine from C₆H₅NH₃⁺Cl⁻)',
          note: 'Do NOT forget the NaOH(aq) step after hot Sn/conc. HCl.',
        },
        {
          label: 'Reactions of phenylamine',
          expr: 'Br₂(aq), r.t.: C₆H₅NH₂ + 3Br₂(aq) → 2,4,6-tribromophenylamine(s) [white ppt.] + 3HBr\nDiazotisation (<10 °C): C₆H₅NH₂ + HNO₂ + HCl → C₆H₅N₂⁺Cl⁻ + 2H₂O\nHydrolysis of diazonium salt (warm): C₆H₅N₂⁺Cl⁻ + H₂O → C₆H₅OH + N₂(g) + HCl',
          note: 'HNO₂ is made in situ from NaNO₂ + dilute acid below 10 °C (above 10 °C the diazonium salt decomposes to phenol + N₂).',
        },
        {
          label: 'Azo coupling (azo dyes)',
          expr: 'C₆H₅N₂⁺Cl⁻ + C₆H₅O⁻Na⁺ → C₆H₅–N=N–C₆H₄OH + NaCl   (phenol in NaOH(aq), <10 °C)',
          note: 'The azo group is –N=N–. Many brightly coloured azo dyes are made by coupling diazonium ions with phenols or aromatic amines in similar routes.',
        },
      ],
      table: {
        caption: 'Relative basicities: ethylamine > ammonia > phenylamine',
        headers: ['Base', 'Relative basicity', 'Explanation (availability of N lone pair)'],
        rows: [
          ['Ethylamine (C₂H₅NH₂)', 'Strongest base', 'Ethyl group has a positive inductive (electron-donating) effect → increases electron density on N → lone pair is most available to accept H⁺.'],
          ['Ammonia (NH₃)', 'Intermediate', 'H atoms neither donate nor withdraw significantly compared with ethyl / phenyl.'],
          ['Phenylamine (C₆H₅NH₂)', 'Weakest base', 'The N lone pair is delocalised into the π electron system of the benzene ring → less available to accept a proton (H⁺).'],
        ],
      },
      points: [
        'In the benzenediazonium ion (C₆H₅–N⁺≡N), the positive charge sits on the nitrogen directly bonded to the benzene ring.',
      ],
    },
    {
      code: '34.3',
      title: 'Amides',
      summary:
        'Amides (–CONH–) are neutral / far weaker bases than amines because the N lone pair is delocalised into the adjacent C=O group.',
      equations: [
        {
          label: 'Preparation of amides (room temperature)',
          expr: 'RCOCl + NH₃ → RCONH₂ + HCl   |   RCOCl + R′NH₂ → RCONHR′ + HCl',
          note: 'Forms 1° amide (from NH₃) or 2° amide (from 1° amine).',
        },
        {
          label: 'Hydrolysis of amides',
          expr: 'Acid (heat): RCONH₂ + H₂O + H⁺ → RCOOH + NH₄⁺\nAlkali (heat): RCONH₂ + OH⁻ → RCOO⁻ + NH₃(g)',
          note: 'N-substituted amides yield the corresponding protonated amine (acid) or free amine (alkali).',
        },
        {
          label: 'Reduction of amides (C=O → CH₂)',
          expr: 'RCONH₂ + 4[H] → RCH₂NH₂ + H₂O   (LiAlH₄ in dry ether)',
          note: 'Converts the carbonyl group to –CH₂– to yield an amine (NOT an alcohol).',
        },
      ],
      points: [
        'Why amides are much weaker bases than amines: the lone pair on the nitrogen atom overlaps with / is delocalised into the electron-withdrawing C=O group, so it is much less available to accept a proton (H⁺).',
      ],
    },
    {
      code: '34.4',
      title: 'Amino acids',
      summary:
        'Amino acids contain both a basic –NH₂ group and an acidic –COOH group, forming zwitterions at their isoelectric point and condensing to form peptide (amide) bonds.',
      definitions: [
        {
          term: 'Zwitterion',
          text: 'A dipolar ion containing both a positive charge (–NH₃⁺) and a negative charge (–COO⁻) within the same molecule, giving zero overall net charge.',
          keywords: ['positive charge', 'negative charge', 'same molecule', 'zero overall'],
        },
        {
          term: 'Isoelectric point',
          text: 'The pH at which an amino acid (or peptide) exists predominantly as a neutral zwitterion with zero net overall charge (does not migrate in an electric field).',
          keywords: ['pH', 'zwitterion', 'zero net overall charge'],
        },
      ],
      table: {
        caption: 'Charge state and electrophoresis migration of amino acids',
        headers: ['Solution pH vs isoelectric point (pI)', 'Predominant form', 'Electrophoresis migration'],
        rows: [
          ['pH < pI (more acidic)', 'Cation: H₃N⁺–CHR–COOH (overall +)', 'Migrates toward the cathode (− electrode)'],
          ['pH = pI (at isoelectric point)', 'Zwitterion: H₃N⁺–CHR–COO⁻ (overall 0)', 'Remains stationary at the origin'],
          ['pH > pI (more alkaline)', 'Anion: H₂N–CHR–COO⁻ (overall −)', 'Migrates toward the anode (+ electrode)'],
        ],
      },
      points: [
        'Peptide (amide) bond formation: –COOH of one amino acid condenses with –NH₂ of another, eliminating H₂O to form the –CONH– peptide linkage in dipeptides and tripeptides.',
        'Electrophoresis speed depends on net charge magnitude AND molar mass/size (higher charge and smaller mass → migrates further).',
        'Acidic side chains (extra –COOH) lower pI; basic side chains (extra –NH₂) raise pI.',
      ],
      diagramIds: ['amino-acid-electrophoresis'],
    },
  ],

  '9701-35': [
    {
      code: '35.1',
      title: 'Condensation polymerisation',
      summary:
        'Condensation polymers form when bifunctional monomers join together with the elimination of a small molecule (usually H₂O or HCl), creating ester (–COO–) or amide (–CONH–) linkages.',
      table: {
        caption: 'Types of condensation polymers (syllabus p. 53)',
        headers: ['Polymer type', 'Monomers', 'Linkage & small molecule lost'],
        rows: [
          ['Polyester', 'Diol + dicarboxylic acid (or dioyl chloride)', 'Ester bond –COO–; loses H₂O (or HCl with dioyl chloride)'],
          ['Polyester (single monomer)', 'Hydroxycarboxylic acid (HO–R–COOH)', 'Ester bond –COO–; loses H₂O'],
          ['Polyamide', 'Diamine + dicarboxylic acid (or dioyl chloride)', 'Amide bond –CONH–; loses H₂O (or HCl with dioyl chloride)'],
          ['Polyamide (single monomer)', 'Aminocarboxylic acid / amino acids (H₂N–R–COOH)', 'Amide (peptide) bond –CONH–; loses H₂O'],
        ],
      },
      points: [
        'Always draw continuation (trailing) bonds clearly extending through the square brackets of a repeat unit.',
        'To identify monomers from a polymer section, break each ester (–CO–O–) or amide (–CO–NH–) bond and add –OH to the C=O carbon (or –Cl for dioyl chloride) and –H to the O or N atom.',
      ],
    },
    {
      code: '35.2',
      title: 'Predicting the type of polymerisation',
      summary:
        'Distinguish addition from condensation polymerisation by inspecting the functional groups of monomers or the polymer backbone.',
      table: {
        caption: 'Addition vs condensation polymerisation',
        headers: ['Feature', 'Addition polymerisation', 'Condensation polymerisation'],
        rows: [
          ['Monomer functional groups', 'Contains C=C double bond (alkene)', 'Two reactive functional groups (–OH/–COOH/–COCl/–NH₂)'],
          ['Backbone atoms in polymer', 'Carbon atoms only (–C–C–)', 'Contains heteroatoms (O or N) in –COO– or –CONH– linkages'],
          ['Small molecule eliminated?', 'No (100% atom economy)', 'Yes (usually H₂O or HCl)'],
        ],
      },
    },
    {
      code: '35.3',
      title: 'Degradable polymers',
      summary:
        'Polymer disposal depends on whether the polymer backbone contains chemically labile bonds or photodegradable groups.',
      points: [
        'Poly(alkenes) are made of strong, non-polar C–C and C–H bonds; they are chemically inert and therefore non-biodegradable.',
        'Some polymers are photodegradable: they can be degraded by the action of light (e.g. UV light breaking C=O or incorporated light-sensitive bonds).',
        'Polyesters and polyamides are biodegradable because their polar ester (–COO–) and amide (–CONH–) linkages can be broken down by acidic or alkaline hydrolysis (and enzymes).',
      ],
    },
  ],

  '9701-36': [
    {
      code: '36.1',
      title: 'Organic synthesis (A Level multi-step routes)',
      summary:
        'Combines all AS and A2 reactions to identify functional groups in polyfunctional molecules, predict properties/reactions, devise multi-step synthetic routes, and identify reaction types, reagents, and by-products.',
      points: [
        'Step-up in carbon chain length: haloalkane + KCN/EtOH (heat) → nitrile (+1 C); aldehyde/ketone + HCN/KCN catalyst (+1 C); benzene + CH₃Cl/AlCl₃ or CH₃COCl/AlCl₃ (Friedel–Crafts).',
        'Aromatic entry routes: benzene → nitrobenzene → phenylamine → diazonium salt (<10 °C) → phenol (warm H₂O) OR azo dye (+ phenol/NaOH).',
        'Always check for side reactions in multi-functional molecules (e.g. LiAlH₄ reduces –COOH, –CHO, –COR, –CONH₂, and –CN, but NOT C=C; NaBH₄ reduces –CHO and –COR only; H₂/Ni reduces C=C and –CN).',
        'Remember exact conditions for every step — omitting "heat", "dry ether", "anhydrous", "<10 °C", "aqueous", or "excess" frequently forfeits marks in synthesis questions.',
        'Analyse possible by-products: e.g. over-substitution of NH₃ with R–X gives 2°/3° amines; nitration of methylbenzene yields both 2- and 4-isomers; acyl chloride reactions liberate HCl(g).',
      ],
      diagramIds: ['a2-organic-synthesis-map'],
    },
  ],

  '9701-37': [
    {
      code: '37.1',
      title: 'Thin-layer chromatography (TLC)',
      summary:
        'TLC separates components of a mixture based on differences in their adsorption to the stationary phase and solubility in the mobile phase.',
      definitions: [
        {
          term: 'Retention factor, R_f',
          text: 'The distance travelled by a component spot from the baseline divided by the distance travelled by the solvent front from the baseline.',
          keywords: ['distance travelled', 'spot', 'solvent front', 'baseline'],
        },
      ],
      equations: [
        {
          label: 'R_f formula',
          expr: 'R_f = (distance travelled by spot) / (distance travelled by solvent front)',
          note: 'Dimensionless value strictly between 0 and 1.',
          example: 'spot = 4.5 cm, solvent front = 9.0 cm ⇒ R_f = 4.5 / 9.0 = 0.50',
        },
      ],
      points: [
        'Stationary phase: a polar solid such as aluminium oxide (Al₂O₃) or silica coated on a solid support (glass/plastic/metal plate).',
        'Mobile phase: a liquid solvent (polar or non-polar) that rises up the plate past the pencil baseline.',
        'Components that interact more strongly with (adsorb more strongly to) the stationary phase and are less soluble in the mobile phase travel slower and have a lower R_f value.',
        'Components that are more soluble in the mobile phase and interact less strongly with the stationary phase travel faster and have a higher R_f value.',
      ],
    },
    {
      code: '37.2',
      title: 'Gas/liquid chromatography (GLC)',
      summary:
        'GLC separates volatile mixtures inside a heated column and measures retention times and relative peak areas to determine percentage composition.',
      definitions: [
        {
          term: 'Retention time',
          text: 'The time taken for a component to travel through the chromatography column from injection to detection.',
          keywords: ['time taken', 'column', 'injection', 'detection'],
        },
      ],
      points: [
        'Stationary phase: a high boiling point non-polar liquid coated on a solid support packed/lined inside the column.',
        'Mobile phase: an unreactive (inert) carrier gas (e.g. N₂, He, or Ar).',
        'Components that interact more strongly with (are more soluble in) the non-polar stationary phase take longer to elute and have a longer retention time.',
        'Percentage composition of a component = (area under component peak / total area under all peaks) × 100%.',
      ],
    },
    {
      code: '37.3',
      title: 'Carbon-13 (¹³C) NMR spectroscopy',
      summary:
        'Each chemically distinct carbon environment produces a single peak in the ¹³C NMR spectrum (no splitting). Use the number of peaks to assess molecular symmetry.',
      table: {
        caption: 'Typical ¹³C NMR chemical shift values relative to TMS = 0 (syllabus Data section p. 89)',
        headers: ['Hybridisation', 'Carbon environment', 'Example', 'δ / ppm'],
        rows: [
          ['sp³', 'alkyl', 'CH₃–, CH₂–, –CH<, >C<', '0–50'],
          ['sp³', 'next to alkene/arene', '–C–C=C, –C–Ar', '25–50'],
          ['sp³', 'next to carbonyl/carboxyl', 'C–COR, C–O₂R', '30–65'],
          ['sp³', 'next to halogen', 'C–X', '30–60'],
          ['sp³', 'next to oxygen', 'C–O', '50–70'],
          ['sp²', 'alkene or arene', '>C=C<, aromatic ring', '110–160'],
          ['sp²', 'carboxyl', 'R–COOH, R–COOR', '160–185'],
          ['sp²', 'carbonyl', 'R–CHO, R–CO–R', '190–220'],
          ['sp', 'nitrile', 'R–C≡N', '100–125'],
        ],
      },
      points: [
        'Chemically equivalent carbon atoms (due to symmetry or free rotation) give only ONE peak.',
        'Always check whether two molecules with the same formula have different numbers of distinct carbon environments (e.g. symmetrical vs unsymmetrical disubstituted benzenes).',
      ],
    },
    {
      code: '37.4',
      title: 'Proton (¹H) NMR spectroscopy',
      summary:
        '¹H NMR reveals four pieces of structural information: number of proton environments (number of peaks), chemical environment (δ/ppm), relative number of protons (peak area / integration), and adjacent equivalent protons (n + 1 splitting rule).',
      table: {
        caption: 'Typical ¹H NMR chemical shift values relative to TMS = 0 (syllabus Data section p. 88)',
        headers: ['Environment of proton', 'Example', 'δ / ppm'],
        rows: [
          ['alkane', '–CH₃, –CH₂–, >CH–', '0.9–1.7'],
          ['alkyl next to C=O', 'CH₃–C=O, –CH₂–C=O, >CH–C=O', '2.2–3.0'],
          ['alkyl next to aromatic ring', 'CH₃–Ar, –CH₂–Ar, >CH–Ar', '2.3–3.0'],
          ['alkyl next to electronegative atom', 'CH₃–O, –CH₂–O, –CH₂–Cl', '3.2–4.0'],
          ['attached to alkene', '=CHR', '4.5–6.0'],
          ['attached to aromatic ring', 'H–Ar', '6.0–9.0'],
          ['aldehyde', 'HCOR', '9.3–10.5'],
          ['alcohol', 'ROH', '0.5–6.0'],
          ['phenol', 'Ar–OH', '4.5–7.0'],
          ['carboxylic acid', 'RCOOH', '9.0–13.0'],
          ['alkyl amine', 'R–NH–', '1.0–5.0'],
          ['aryl amine', 'Ar–NH₂', '3.0–6.0'],
          ['amide', 'RCONHR', '5.0–12.0'],
        ],
      },
      points: [
        'n + 1 splitting rule: a proton environment with n equivalent protons on the adjacent carbon(s) splits into n + 1 peaks: 0 → singlet, 1 → doublet, 2 → triplet, 3 → quartet, >3 → multiplet.',
        'Tetramethylsilane, TMS (Si(CH₃)₄), is the reference standard at δ = 0 ppm because it is chemically inert, volatile (easy to remove), has 12 equivalent protons giving a single sharp strong peak, and absorbs upfield of almost all organic protons.',
        'Deuterated solvents (e.g. CDCl₃) contain deuterium (²H) instead of ¹H, so they do not produce interfering proton NMR peaks that would obscure the sample spectrum.',
        'D₂O shake test: O–H and N–H protons undergo rapid proton exchange with D₂O (giving O–D / N–D); deuterium is invisible in ¹H NMR, so the O–H or N–H peak disappears from the spectrum.',
        'Note: δ values for O–H and N–H protons vary significantly depending on solvent and concentration (syllabus p. 88).',
      ],
      diagramIds: ['nmr-chemical-shifts'],
    },
  ],
};
