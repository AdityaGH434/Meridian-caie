import type { PastPaper } from '../types/caie';

export const PAST_PAPERS: PastPaper[] = [
  // ── 9701 CHEMISTRY ──────────────────────────────────────────────────────────
  {
    id: 'paper-9701-22-mj-24',
    subject: '9701',
    paperCode: '9701/22/M/J/24',
    component: 'Paper 2 Structured',
    session: 'May/June',
    year: 2024,
    variant: 2,
    maxMarks: 60,
    thresholdA: 34,
    thresholdB: 28,
    thresholdC: 22,
    durationMinutes: 75,
    topicsCovered: ['9701-14', '9701-15', '9701-7'],
    questions: [
      {
        id: '9701-22-mj-24-q1',
        number: 'Question 1(b)',
        topicId: '9701-15',
        marks: 4,
        prompt:
          '2-bromopropane reacts with warm aqueous NaOH via an SN1 or SN2 mechanism. Complete the mechanism for the SN2 reaction of 1-bromopropane with hydroxide ions, stating dipoles, lone pairs, and curly arrows.',
        markScheme: [
          {
            code: 'M1',
            criterion: 'Correct Cδ+ — Brδ- dipole shown on the C–Br bond.',
            requiredKeywords: ['dipole', 'δ+', 'δ-'],
            guidance: 'Ignore partial charges elsewhere unless contradictory.',
          },
          {
            code: 'M2',
            criterion: 'Curly arrow from lone pair on O of OH- to the carbon atom (backside attack).',
            requiredKeywords: ['lone pair', 'OH-', 'carbon'],
            guidance: 'Arrow must start at the lone pair or negative charge on oxygen, not H.',
          },
          {
            code: 'M3',
            criterion: 'Curly arrow from the C–Br bond directly to the Br atom.',
            requiredKeywords: ['C-Br bond', 'Br'],
          },
          {
            code: 'A1',
            criterion: 'Correct transition state OR final products propan-1-ol and Br- shown.',
            requiredKeywords: ['propan-1-ol', 'Br-'],
          },
        ],
        examinerNote:
          'Most common rejection: candidates drew the curly arrow from the H of OH-, or drew it stopping mid-air before the C atom. Cambridge strictly deducts M2 if the arrow starts ambiguously between O and H.',
        modelAnswer:
          'Label Cδ+ and Brδ- on 1-bromopropane. Draw a curly arrow starting precisely from the lone pair on the oxygen of :OH- pointing to the Cδ+ atom. Simultaneously draw a second curly arrow starting on the C–Br bond pointing directly to the Brδ- atom. Show products CH3CH2CH2OH and :Br-.',
      },
      {
        id: '9701-22-mj-24-q2',
        number: 'Question 2(a)',
        topicId: '9701-14',
        marks: 3,
        prompt:
          'Propene reacts with HBr to form 2-bromopropane as the major product. Explain why 2-bromopropane is formed in greater yield than 1-bromopropane.',
        markScheme: [
          {
            code: 'B1',
            criterion: 'Identifies that the intermediate formed is a secondary carbocation (versus primary).',
            requiredKeywords: ['secondary carbocation', 'primary'],
          },
          {
            code: 'M1',
            criterion: 'States that the secondary carbocation is more stable.',
            requiredKeywords: ['more stable'],
          },
          {
            code: 'A1',
            criterion: 'Attributes stability to the greater positive inductive effect of two alkyl (methyl) groups.',
            requiredKeywords: ['inductive effect', 'alkyl'],
            guidance: 'Do not accept "hyperconjugation" alone without reference to electron-donating alkyl groups.',
          },
        ],
        examinerNote:
          'Examiners rejected answers stating only "Markovnikov’s rule" without explaining carbocation stability. Always mention the positive inductive effect from two electron-donating alkyl groups.',
        modelAnswer:
          'Protonation of propene at C-1 forms a secondary carbocation rather than a primary carbocation. The secondary carbocation is more stable because it has two electron-donating alkyl (methyl) groups exerting a greater positive inductive effect, dispersing the positive charge.',
      },
      {
        id: '9701-22-mj-24-q3',
        number: 'Question 3(c)',
        topicId: '9701-7',
        marks: 2,
        prompt:
          'For the equilibrium N2(g) + 3H2(g) ⇌ 2NH3(g), ΔH = -92 kJ mol-1, explain the effect on the value of Kc when a powdered iron catalyst is added.',
        markScheme: [
          {
            code: 'B1',
            criterion: 'States there is no change / no effect on the value of Kc.',
            requiredKeywords: ['no change', 'no effect'],
          },
          {
            code: 'A1',
            criterion: 'States a catalyst increases forward and reverse reaction rates equally / only temperature changes Kc.',
            requiredKeywords: ['rates equally', 'temperature'],
          },
        ],
        examinerNote:
          'A persistent error is confusing "equilibrium is reached faster" with "equilibrium shifts to the right". Kc is strictly temperature-dependent.',
        modelAnswer:
          'There is no change in the value of Kc. A catalyst increases the rates of both the forward and reverse reactions equally, so the equilibrium composition is unaffected; Kc changes only with temperature.',
      },
    ],
  },
  {
    id: 'paper-9701-12-mj-25',
    subject: '9701',
    paperCode: '9701/12/M/J/25',
    component: 'Paper 1 MCQ',
    session: 'May/June',
    year: 2025,
    variant: 2,
    maxMarks: 40,
    thresholdA: 29,
    thresholdB: 24,
    thresholdC: 20,
    durationMinutes: 75,
    topicsCovered: ['9701-1', '9701-3', '9701-8'],
    questions: [
      {
        id: '9701-12-mj-25-q1',
        number: 'Question 8',
        topicId: '9701-1',
        marks: 1,
        prompt:
          'Why is the first ionisation energy of sulfur slightly lower than that of phosphorus?',
        markScheme: [
          {
            code: 'B1',
            criterion: 'Spin-pair repulsion between two paired electrons in the same 3p orbital in sulfur.',
            requiredKeywords: ['spin-pair repulsion', '3p orbital'],
          },
        ],
        examinerNote:
          'Never write "full subshell stability" as the CAIE reason for the P → S dip. Examiners specifically look for spin-pair repulsion in the doubly occupied 3p orbital.',
        modelAnswer:
          'Sulfur has a pair of electrons in one of its 3p orbitals. The spin-pair repulsion between these electrons makes it slightly easier to remove one electron compared to phosphorus, which has three unpaired 3p electrons.',
      },
    ],
  },
  {
    id: 'paper-9701-21-on-24',
    subject: '9701',
    paperCode: '9701/21/O/N/24',
    component: 'Paper 2 Structured',
    session: 'Oct/Nov',
    year: 2024,
    variant: 1,
    maxMarks: 60,
    thresholdA: 41,
    thresholdB: 35,
    thresholdC: 29,
    durationMinutes: 75,
    topicsCovered: ['9701-3', '9701-8', '9701-14'],
    questions: [
      {
        id: '9701-21-on-24-q1',
        number: 'Question 1(c)',
        topicId: '9701-3',
        marks: 3,
        prompt:
          'Explain why H2O has a bond angle of 104.5° whereas NH3 has a bond angle of 107°.',
        markScheme: [
          {
            code: 'B1',
            criterion: 'H2O has 2 lone pairs and 2 bonding pairs; NH3 has 1 lone pair and 3 bonding pairs around the central atom.',
            requiredKeywords: ['2 lone pairs', '1 lone pair'],
          },
          {
            code: 'M1',
            criterion: 'Lone pair–lone pair repulsion > lone pair–bonding pair repulsion > bonding pair–bonding pair repulsion.',
            requiredKeywords: ['repulsion', 'greater'],
          },
          {
            code: 'A1',
            criterion: 'Therefore bonding pairs in H2O are pushed closer together (about 2.5° more per extra lone pair).',
            requiredKeywords: ['closer together'],
          },
        ],
        examinerNote:
          'Write the exact counts for BOTH molecules (2 lp + 2 bp vs 1 lp + 3 bp). Saying only "oxygen is more electronegative" scores 0/3.',
        modelAnswer:
          'Water has 2 lone pairs and 2 bonding pairs around oxygen, whereas ammonia has 1 lone pair and 3 bonding pairs around nitrogen. Because lone pair–lone pair repulsion is greater than lone pair–bonding pair repulsion, which is greater than bonding pair–bonding pair repulsion, the H–O–H bonding pairs are pushed closer together to 104.5°.',
      },
    ],
  },
  {
    id: 'paper-9701-42-fm-25',
    subject: '9701',
    paperCode: '9701/42/F/M/25',
    component: 'Paper 4 A2 Structured',
    session: 'Feb/March',
    year: 2025,
    variant: 2,
    maxMarks: 100,
    thresholdA: 63,
    thresholdB: 53,
    thresholdC: 44,
    durationMinutes: 120,
    topicsCovered: ['9701-23', '9701-30'],
    questions: [
      {
        id: '9701-42-fm-25-q1',
        number: 'Question 6(a)',
        topicId: '9701-30',
        marks: 3,
        prompt:
          'Explain why benzene undergoes electrophilic substitution rather than electrophilic addition with bromine.',
        markScheme: [
          {
            code: 'B1',
            criterion: 'Mentions delocalised pi (π) electron system / ring across all six carbon atoms.',
            requiredKeywords: ['delocalised', 'pi'],
          },
          {
            code: 'M1',
            criterion: 'Addition would disrupt / destroy the stable delocalised ring (aromatic stability).',
            requiredKeywords: ['disrupt', 'stability'],
          },
          {
            code: 'A1',
            criterion: 'Substitution preserves / retains the delocalised ring stability.',
            requiredKeywords: ['preserves', 'substitution'],
          },
        ],
        examinerNote:
          'Remember British or US spelling ("delocalised" / "delocalized") are both accepted, but writing just "double bonds are strong" loses all marks.',
        modelAnswer:
          'Benzene contains a ring of delocalised pi electrons spread over all six carbon atoms, conferring extra stability. Electrophilic addition would disrupt this delocalised ring and lose aromatic stability, whereas electrophilic substitution preserves the delocalised system.',
      },
    ],
  },
  {
    id: 'paper-9701-33-mj-23',
    subject: '9701',
    paperCode: '9701/33/M/J/23',
    component: 'Paper 3 Practical',
    session: 'May/June',
    year: 2023,
    variant: 3,
    maxMarks: 40,
    thresholdA: 26,
    thresholdB: 22,
    thresholdC: 18,
    durationMinutes: 120,
    topicsCovered: ['9701-7', '9701-8'],
    questions: [
      {
        id: '9701-33-mj-23-q1',
        number: 'Question 2(d)',
        topicId: '9701-8',
        marks: 2,
        prompt:
          'Explain why rinsing the burette with distilled water immediately before filling it with dilute HCl introduces an error in the titre.',
        markScheme: [
          {
            code: 'B1',
            criterion: 'Residual water dilutes the HCl solution inside the burette.',
            requiredKeywords: ['dilutes', 'HCl'],
          },
          {
            code: 'A1',
            criterion: 'Therefore a larger volume (titre) of acid is required for neutralisation.',
            requiredKeywords: ['larger', 'volume'],
          },
        ],
        examinerNote:
          'State both the chemical cause (dilution lowers concentration) AND the direction of error (larger titre). Missing the direction caps the answer at 1/2.',
        modelAnswer:
          'Remaining distilled water dilutes the HCl added to the burette, lowering its concentration. Consequently, a larger titre volume of HCl is needed to reach the endpoint.',
      },
    ],
  },
  {
    id: 'paper-9701-22-on-22',
    subject: '9701',
    paperCode: '9701/22/O/N/22',
    component: 'Paper 2 Structured',
    session: 'Oct/Nov',
    year: 2022,
    variant: 2,
    maxMarks: 60,
    thresholdA: 43,
    thresholdB: 37,
    thresholdC: 31,
    durationMinutes: 75,
    topicsCovered: ['9701-1', '9701-7'],
    questions: [],
  },
  {
    id: 'paper-9701-23-fm-26',
    subject: '9701',
    paperCode: '9701/22/F/M/26',
    component: 'Paper 2 Structured',
    session: 'Feb/March',
    year: 2026,
    variant: 2,
    maxMarks: 60,
    thresholdA: 39,
    thresholdB: 33,
    thresholdC: 27,
    durationMinutes: 75,
    topicsCovered: ['9701-14', '9701-15', '9701-3'],
    questions: [],
  },

  // ── 9702 PHYSICS ────────────────────────────────────────────────────────────
  {
    id: 'paper-9702-22-mj-24',
    subject: '9702',
    paperCode: '9702/22/M/J/24',
    component: 'Paper 2 Structured',
    session: 'May/June',
    year: 2024,
    variant: 2,
    maxMarks: 60,
    thresholdA: 35,
    thresholdB: 29,
    thresholdC: 23,
    durationMinutes: 75,
    topicsCovered: ['9702-1', '9702-8', '9702-10'],
    questions: [
      {
        id: '9702-22-mj-24-q1',
        number: 'Question 1(a)',
        topicId: '9702-1',
        marks: 3,
        prompt:
          'The drag force F on a sphere is given by F = 6πηrv, where r is radius and v is velocity. Determine the SI base units of the viscosity coefficient η.',
        markScheme: [
          {
            code: 'M1',
            criterion: 'Base units of Force F written correctly as kg m s-2.',
            requiredKeywords: ['kg m s-2'],
          },
          {
            code: 'M2',
            criterion: 'Correct rearrangement η = F / (6πrv) substituting r in m and v in m s-1.',
            requiredKeywords: ['m s-1', 'dimensionless'],
          },
          {
            code: 'A1',
            criterion: 'Final simplified SI base unit: kg m-1 s-1.',
            requiredKeywords: ['kg m-1 s-1'],
          },
        ],
        examinerNote:
          'Writing "Pa s" or "N s m-2" receives zero for the final A1 because the question explicitly asks for SI BASE units.',
        modelAnswer:
          '6π is dimensionless. [F] = kg m s-2, [r] = m, [v] = m s-1. Therefore [η] = (kg m s-2) / (m × m s-1) = kg m-1 s-1.',
      },
      {
        id: '9702-22-mj-24-q2',
        number: 'Question 5(b)',
        topicId: '9702-8',
        marks: 3,
        prompt:
          'Explain why a sharp bright fringe is produced at the second-order maximum when coherent monochromatic light illuminates a diffraction grating.',
        markScheme: [
          {
            code: 'B1',
            criterion: 'Light from adjacent slits has a path difference equal to 2λ (integer multiple of wavelength).',
            requiredKeywords: ['path difference', '2λ'],
          },
          {
            code: 'M1',
            criterion: 'Waves arrive in phase (phase difference 0 or 4π rad) and undergo constructive interference.',
            requiredKeywords: ['in phase', 'constructive interference'],
          },
          {
            code: 'A1',
            criterion: 'Large number of slits produces very narrow/sharp principal maxima with destructive interference at slight angle deviations.',
            requiredKeywords: ['many slits', 'destructive'],
          },
        ],
        examinerNote:
          'Never skip the phrase "in phase" when defining constructive interference on CAIE 9702.',
        modelAnswer:
          'Waves from adjacent slits travel with a path difference of 2λ, so they arrive in phase (phase difference 4π) and superpose constructively. Because a grating has many slits, even a tiny deviation from the diffraction angle produces rapid destructive interference, keeping the fringe very sharp.',
      },
    ],
  },
  {
    id: 'paper-9702-12-mj-25',
    subject: '9702',
    paperCode: '9702/12/M/J/25',
    component: 'Paper 1 MCQ',
    session: 'May/June',
    year: 2025,
    variant: 2,
    maxMarks: 40,
    thresholdA: 26,
    thresholdB: 22,
    thresholdC: 18,
    durationMinutes: 75,
    topicsCovered: ['9702-2', '9702-3'],
    questions: [
      {
        id: '9702-12-mj-25-q1',
        number: 'Question 14',
        topicId: '9702-3',
        marks: 1,
        prompt:
          'State the necessary condition relating relative speeds for a perfectly elastic head-on collision between two objects.',
        markScheme: [
          {
            code: 'B1',
            criterion: 'Relative speed of approach equals relative speed of separation (u1 - u2 = v2 - v1).',
            requiredKeywords: ['relative speed of approach', 'relative speed of separation'],
          },
        ],
        examinerNote:
          'Candidates frequently forget the word "relative" and write "speed of approach equals speed of separation", losing the mark immediately.',
        modelAnswer:
          'In a perfectly elastic head-on collision, the relative speed of approach is equal to the relative speed of separation.',
      },
    ],
  },
  {
    id: 'paper-9702-21-on-23',
    subject: '9702',
    paperCode: '9702/21/O/N/23',
    component: 'Paper 2 Structured',
    session: 'Oct/Nov',
    year: 2023,
    variant: 1,
    maxMarks: 60,
    thresholdA: 42,
    thresholdB: 36,
    thresholdC: 30,
    durationMinutes: 75,
    topicsCovered: ['9702-2', '9702-10'],
    questions: [],
  },
  {
    id: 'paper-9702-42-mj-24',
    subject: '9702',
    paperCode: '9702/42/M/J/24',
    component: 'Paper 4 A2 Structured',
    session: 'May/June',
    year: 2024,
    variant: 2,
    maxMarks: 100,
    thresholdA: 58,
    thresholdB: 49,
    thresholdC: 40,
    durationMinutes: 120,
    topicsCovered: ['9702-17', '9702-20', '9702-22'],
    questions: [
      {
        id: '9702-42-mj-24-q1',
        number: 'Question 10(b)',
        topicId: '9702-22',
        marks: 3,
        prompt:
          'Increasing the intensity of incident ultraviolet light on a clean zinc plate increases the photoelectric current, but leaves the maximum kinetic energy of emitted electrons unchanged. Explain why.',
        markScheme: [
          {
            code: 'B1',
            criterion: 'Higher intensity means more photons incident per unit time (constant frequency/photon energy).',
            requiredKeywords: ['more photons per unit time'],
          },
          {
            code: 'M1',
            criterion: 'One-to-one interaction: each photon interacts with a single electron.',
            requiredKeywords: ['one-to-one'],
          },
          {
            code: 'A1',
            criterion: 'Since hf and work function Φ are unchanged, Ek,max = hf - Φ remains constant while rate of electron emission rises.',
            requiredKeywords: ['work function', 'constant'],
          },
        ],
        examinerNote:
          'Do not say "intensity means more energy per photon". Energy of one photon depends solely on frequency (E = hf).',
        modelAnswer:
          'Increasing intensity increases the number of photons incident per unit time without changing the photon energy hf. Because each photon undergoes a one-to-one interaction with a single electron, more electrons are emitted per second (higher current). However, since f and the work function Φ are unchanged, Ek,max = hf − Φ remains constant.',
      },
    ],
  },
  {
    id: 'paper-9702-22-fm-25',
    subject: '9702',
    paperCode: '9702/22/F/M/25',
    component: 'Paper 2 Structured',
    session: 'Feb/March',
    year: 2025,
    variant: 2,
    maxMarks: 60,
    thresholdA: 46,
    thresholdB: 39,
    thresholdC: 33,
    durationMinutes: 75,
    topicsCovered: ['9702-1', '9702-3'],
    questions: [],
  },
  {
    id: 'paper-9702-23-on-24',
    subject: '9702',
    paperCode: '9702/23/O/N/24',
    component: 'Paper 2 Structured',
    session: 'Oct/Nov',
    year: 2024,
    variant: 3,
    maxMarks: 60,
    thresholdA: 37,
    thresholdB: 31,
    thresholdC: 25,
    durationMinutes: 75,
    topicsCovered: ['9702-8', '9702-10'],
    questions: [],
  },

  // ── 9709 MATHEMATICS ────────────────────────────────────────────────────────
  {
    id: 'paper-9709-12-mj-24',
    subject: '9709',
    paperCode: '9709/12/M/J/24',
    component: 'Paper 1 (Pure 1)',
    session: 'May/June',
    year: 2024,
    variant: 2,
    maxMarks: 75,
    thresholdA: 44,
    thresholdB: 36,
    thresholdC: 29,
    durationMinutes: 110,
    topicsCovered: ['9709-1.1', '9709-1.2', '9709-1.5'],
    questions: [
      {
        id: '9709-12-mj-24-q1',
        number: 'Question 5',
        topicId: '9709-1.5',
        marks: 5,
        prompt:
          'Solve the equation (sin θ + 2 cos θ) / (cos θ − sin θ) = 3 for 0° ≤ θ ≤ 360°, showing exact trigonometric identity steps.',
        markScheme: [
          {
            code: 'M1',
            criterion: 'Cross-multiply to obtain sin θ + 2 cos θ = 3 cos θ − 3 sin θ.',
            requiredKeywords: ['3 cos', '3 sin'],
          },
          {
            code: 'M2',
            criterion: 'Rearrange and divide by cos θ using tan θ = sin θ / cos θ to obtain tan θ = 1/4.',
            requiredKeywords: ['tan', '1/4'],
          },
          {
            code: 'A1',
            criterion: 'First solution θ = 14.0° (1 d.p.).',
            requiredKeywords: ['14.0'],
          },
          {
            code: 'A2',
            criterion: 'Second solution θ = 194.0° (1 d.p.) with no extra values inside the range.',
            requiredKeywords: ['194.0'],
          },
        ],
        examinerNote:
          'CAIE 9709 requires angles in degrees to be given to 1 decimal place (unless exact). Writing 14° loses the final A1 rounding mark.',
        modelAnswer:
          'sin θ + 2 cos θ = 3(cos θ − sin θ) ⇒ 4 sin θ = cos θ ⇒ tan θ = 1/4. Principal value θ = 14.0°. In [0°, 360°], tan is positive in Q1 and Q3, so θ = 14.0° and 180° + 14.0° = 194.0°.',
      },
      {
        id: '9709-12-mj-24-q2',
        number: 'Question 7(b)',
        topicId: '9709-1.2',
        marks: 3,
        prompt:
          'Given f(x) = (x − 3)² + 4 for x ≥ 3, find the inverse function f⁻¹(x) and state its domain clearly.',
        markScheme: [
          {
            code: 'M1',
            criterion: 'Set y = (x − 3)² + 4 and isolate x = 3 ± √(y − 4).',
            requiredKeywords: ['√(x - 4)', '3'],
          },
          {
            code: 'A1',
            criterion: 'Select positive square root: f⁻¹(x) = 3 + √(x − 4).',
            requiredKeywords: ['3 + √'],
          },
          {
            code: 'B1',
            criterion: 'State domain of f⁻¹(x) as x ≥ 4 (matching range of f).',
            requiredKeywords: ['x ≥ 4'],
          },
        ],
        examinerNote:
          'Half the candidates who correctly got 3 + √(x − 4) either forgot to state the domain or wrote x ≥ 3 (copying f’s domain instead of f’s range).',
        modelAnswer:
          'Let y = (x − 3)² + 4 ⇒ (x − 3)² = y − 4 ⇒ x = 3 + √(y − 4) (taking + root since x ≥ 3). Thus f⁻¹(x) = 3 + √(x − 4). The range of f is y ≥ 4, so the domain of f⁻¹ is x ≥ 4.',
      },
    ],
  },
  {
    id: 'paper-9709-13-on-24',
    subject: '9709',
    paperCode: '9709/13/O/N/24',
    component: 'Paper 1 (Pure 1)',
    session: 'Oct/Nov',
    year: 2024,
    variant: 3,
    maxMarks: 75,
    thresholdA: 56,
    thresholdB: 47,
    thresholdC: 39,
    durationMinutes: 110,
    topicsCovered: ['9709-1.7', '9709-1.8'],
    questions: [
      {
        id: '9709-13-on-24-q1',
        number: 'Question 9(a)',
        topicId: '9709-1.8',
        marks: 4,
        prompt:
          'Find the volume of revolution formed when the region bounded by y = √(2x + 1), the x-axis, x = 0 and x = 4 is rotated through 360° about the x-axis.',
        markScheme: [
          {
            code: 'M1',
            criterion: 'Apply π ∫ y² dx = π ∫₀⁴ (2x + 1) dx.',
            requiredKeywords: ['π', '2x + 1'],
          },
          {
            code: 'A1',
            criterion: 'Correct integration [x² + x]₀⁴.',
            requiredKeywords: ['x² + x'],
          },
          {
            code: 'A2',
            criterion: 'Exact answer 20π (or 62.8 to 3 s.f.).',
            requiredKeywords: ['20π'],
          },
        ],
        examinerNote:
          'Forgetting the leading factor of π or forgetting to square √(2x + 1) removes the opening M1 and collapses all dependent A marks.',
        modelAnswer:
          'V = π ∫₀⁴ (2x + 1) dx = π [x² + x]₀⁴ = π ((16 + 4) − 0) = 20π units³.',
      },
    ],
  },
  {
    id: 'paper-9709-32-mj-25',
    subject: '9709',
    paperCode: '9709/32/M/J/25',
    component: 'Paper 3 (Pure 3)',
    session: 'May/June',
    year: 2025,
    variant: 2,
    maxMarks: 75,
    thresholdA: 51,
    thresholdB: 43,
    thresholdC: 35,
    durationMinutes: 110,
    topicsCovered: ['9709-3.2', '9709-3.3'],
    questions: [],
  },
  {
    id: 'paper-9709-52-mj-24',
    subject: '9709',
    paperCode: '9709/52/M/J/24',
    component: 'Paper 5 (Prob & Stats 1)',
    session: 'May/June',
    year: 2024,
    variant: 2,
    maxMarks: 50,
    thresholdA: 37,
    thresholdB: 32,
    thresholdC: 27,
    durationMinutes: 75,
    topicsCovered: ['9709-5.5'],
    questions: [],
  },
  {
    id: 'paper-9709-42-on-23',
    subject: '9709',
    paperCode: '9709/42/O/N/23',
    component: 'Paper 4 (Mechanics)',
    session: 'Oct/Nov',
    year: 2023,
    variant: 2,
    maxMarks: 50,
    thresholdA: 35,
    thresholdB: 29,
    thresholdC: 24,
    durationMinutes: 75,
    topicsCovered: ['9709-4.4'],
    questions: [],
  },

  // ── 9708 ECONOMICS ──────────────────────────────────────────────────────────
  {
    id: 'paper-9708-22-mj-24',
    subject: '9708',
    paperCode: '9708/22/M/J/24',
    component: 'Paper 2 Data & Essay',
    session: 'May/June',
    year: 2024,
    variant: 2,
    maxMarks: 60,
    thresholdA: 39,
    thresholdB: 33,
    thresholdC: 28,
    durationMinutes: 120,
    topicsCovered: ['9708-2', '9708-4', '9708-6'],
    questions: [
      {
        id: '9708-22-mj-24-q1',
        number: 'Section B Q2(a)',
        topicId: '9708-2',
        marks: 8,
        prompt:
          'Explain why the price elasticity of demand (PED) for a product usually becomes more elastic over time, and why this matters to firms changing prices.',
        markScheme: [
          {
            code: 'B1',
            criterion: 'Accurate definition of PED (%ΔQd / %ΔP) with explicit reference to ceteris paribus.',
            requiredKeywords: ['ceteris paribus', 'percentage change'],
          },
          {
            code: 'M1',
            criterion: 'Explains consumers find close substitutes and adjust habits/contracts in the long run.',
            requiredKeywords: ['substitutes', 'habits'],
          },
          {
            code: 'A1',
            criterion: 'Links PED < 1 (inelastic) vs PED > 1 (elastic) to total revenue direction after price rises.',
            requiredKeywords: ['total revenue', 'inelastic'],
          },
        ],
        examinerNote:
          'High-scoring 9708 scripts always state "ceteris paribus" and specify both numerator and denominator as *percentage* changes. Omitting "percentage" caps AO1 knowledge marks.',
        modelAnswer:
          'PED measures the responsiveness of quantity demanded to a change in price, defined as %ΔQd / %ΔP, ceteris paribus. Over time, demand becomes more price elastic because consumers have more time to discover close substitutes, cancel contracts, and change habitual consumption. For firms, if demand is initially inelastic, a price rise increases total revenue, but in the long run elastic demand causes total revenue to fall if prices stay elevated.',
      },
      {
        id: '9708-22-mj-24-q2',
        number: 'Section C Q4(b)',
        topicId: '9708-6',
        marks: 12,
        prompt:
          'Assess whether a depreciation of a country’s exchange rate will always improve its current account deficit.',
        markScheme: [
          {
            code: 'B1',
            criterion: 'States the Marshall–Lerner condition: |PEDx| + |PEDm| > 1 for improvement.',
            requiredKeywords: ['Marshall-Lerner', 'PED'],
          },
          {
            code: 'M1',
            criterion: 'Explains the J-curve effect: short-run worsening due to inelastic demand and pre-existing contracts before long-run recovery.',
            requiredKeywords: ['J-curve', 'short run'],
          },
          {
            code: 'A1',
            criterion: 'Balanced evaluation considering imported inflation, domestic supply capacity, or retaliatory policies.',
            requiredKeywords: ['imported inflation', 'depends on'],
          },
        ],
        examinerNote:
          'Evaluations saying "yes it definitely helps because exports get cheaper" fail AO3 completely. You must test Marshall–Lerner and the J-curve time lag.',
        modelAnswer:
          'Depreciation lowers foreign-currency export prices and raises domestic import prices. However, it improves the current account only if the Marshall–Lerner condition holds (|PEDx| + |PEDm| > 1). In the short run, the J-curve effect often worsens the deficit because export and import volumes are contractually fixed and inelastic. Long-run success also depends on whether spare domestic capacity exists and whether imported inflation erodes the competitiveness gain.',
      },
    ],
  },
  {
    id: 'paper-9708-12-mj-25',
    subject: '9708',
    paperCode: '9708/12/M/J/25',
    component: 'Paper 1 MCQ',
    session: 'May/June',
    year: 2025,
    variant: 2,
    maxMarks: 30,
    thresholdA: 23,
    thresholdB: 20,
    thresholdC: 17,
    durationMinutes: 60,
    topicsCovered: ['9708-1', '9708-3', '9708-5'],
    questions: [],
  },
  {
    id: 'paper-9708-42-on-24',
    subject: '9708',
    paperCode: '9708/42/O/N/24',
    component: 'Paper 4 A2 Essay',
    session: 'Oct/Nov',
    year: 2024,
    variant: 2,
    maxMarks: 60,
    thresholdA: 35,
    thresholdB: 29,
    thresholdC: 24,
    durationMinutes: 120,
    topicsCovered: ['9708-8', '9708-10'],
    questions: [],
  },
  {
    id: 'paper-9708-21-on-23',
    subject: '9708',
    paperCode: '9708/21/O/N/23',
    component: 'Paper 2 Data & Essay',
    session: 'Oct/Nov',
    year: 2023,
    variant: 1,
    maxMarks: 60,
    thresholdA: 42,
    thresholdB: 36,
    thresholdC: 30,
    durationMinutes: 120,
    topicsCovered: ['9708-3', '9708-5'],
    questions: [],
  },
];
