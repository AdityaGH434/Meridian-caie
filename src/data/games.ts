import type {
  KeywordSniperPrompt,
  ThresholdPair,
  TrapBlitzQuestion,
} from '../types/caie';

export const TRAP_BLITZ_QUESTIONS: TrapBlitzQuestion[] = [
  // ── 9701 CHEMISTRY ──────────────────────────────────────────────────────────
  {
    id: 'trap-9701-1',
    subject: '9701',
    topicId: '9701-15',
    paperCode: '9701/12/M/J/23 Q24',
    correctRatePct: 31,
    question:
      'Which statement correctly explains why 1-iodobutane hydrolyses faster than 1-chlorobutane with aqueous AgNO3 in ethanol?',
    options: [
      { label: 'A', text: 'The C–I bond is more polar than the C–Cl bond.' },
      { label: 'B', text: 'Iodide ions are better nucleophiles than chloride ions.' },
      { label: 'C', text: 'The C–I bond enthalpy is lower than the C–Cl bond enthalpy.' },
      { label: 'D', text: 'Iodine is more electronegative than chlorine.' },
    ],
    correctLabel: 'C',
    trapExplanation:
      '69% of candidates either picked A (confusing bond polarity with rate) or forgot that bond enthalpy dominates the rate of C–X cleavage.',
    examinerRule:
      'Always rank halogenoalkane hydrolysis rate by C–X bond strength (C–I weakest → fastest), never bond polarity.',
  },
  {
    id: 'trap-9701-2',
    subject: '9701',
    topicId: '9701-1',
    paperCode: '9701/11/M/J/24 Q5',
    correctRatePct: 29,
    question:
      'Which species has the same number of unpaired electrons in its ground state as a gaseous iron(II) ion, Fe²⁺?',
    options: [
      { label: 'A', text: 'Cr (Z = 24)' },
      { label: 'B', text: 'Fe³⁺ (Z = 26)' },
      { label: 'C', text: 'Co²⁺ (Z = 27)' },
      { label: 'D', text: 'Mn³⁺ (Z = 25)' },
    ],
    correctLabel: 'D',
    trapExplanation:
      'Fe²⁺ loses 4s² first to become [Ar] 3d⁶ (4 unpaired e⁻). Mn³⁺ loses 4s² and one 3d¹ to become [Ar] 3d⁴ (4 unpaired e⁻). Candidates often remove 3d electrons before 4s.',
    examinerRule:
      'Always remove 4s electrons BEFORE 3d electrons when writing transition metal ion configurations.',
  },
  {
    id: 'trap-9701-3',
    subject: '9701',
    topicId: '9701-7',
    paperCode: '9701/12/O/N/23 Q13',
    correctRatePct: 37,
    question:
      'For N2(g) + 3H2(g) ⇌ 2NH3(g), ΔH = −92 kJ mol⁻¹, how do Kp and equilibrium yield of NH3 change when a powdered iron catalyst is added at constant temperature?',
    options: [
      { label: 'A', text: 'Kp increases; yield increases' },
      { label: 'B', text: 'Kp unchanged; yield increases' },
      { label: 'C', text: 'Kp unchanged; yield unchanged' },
      { label: 'D', text: 'Kp decreases; yield unchanged' },
    ],
    correctLabel: 'C',
    trapExplanation:
      'A catalyst lowers activation energy equally for both forward and reverse reactions, so equilibrium is reached faster with identical composition and Kp.',
    examinerRule:
      'Equilibrium constants (Kc, Kp) depend solely on temperature.',
  },

  // ── 9702 PHYSICS ────────────────────────────────────────────────────────────
  {
    id: 'trap-9702-1',
    subject: '9702',
    topicId: '9702-3',
    paperCode: '9702/11/O/N/22 Q12',
    correctRatePct: 36,
    question:
      'A ball of mass m hits a vertical wall horizontally at speed v and rebounds at speed v. What is the magnitude of the impulse exerted on the ball?',
    options: [
      { label: 'A', text: '0' },
      { label: 'B', text: '½ mv' },
      { label: 'C', text: 'mv' },
      { label: 'D', text: '2mv' },
    ],
    correctLabel: 'D',
    trapExplanation:
      'Velocity is a vector: rebounding changes direction from +v to −v, so Δp = m(−v) − mv = −2mv (magnitude 2mv).',
    examinerRule:
      'Define a positive direction before computing Δp on every bounce or rebound question.',
  },
  {
    id: 'trap-9702-2',
    subject: '9702',
    topicId: '9702-8',
    paperCode: '9702/12/M/J/24 Q26',
    correctRatePct: 34,
    question:
      'A stationary wave is formed on a string fixed at both ends. What is the phase difference between two points separated by one-quarter of a wavelength on opposite sides of a single node?',
    options: [
      { label: 'A', text: '0 rad' },
      { label: 'B', text: 'π/2 rad' },
      { label: 'C', text: 'π rad' },
      { label: 'D', text: '2π rad' },
    ],
    correctLabel: 'C',
    trapExplanation:
      'Students apply the progressive wave formula (Δφ = 2πx/λ → π/2). In a stationary wave, points on opposite sides of a node are strictly in antiphase (π rad).',
    examinerRule:
      'In a stationary wave, phase difference is either 0 (same loop) or π rad (adjacent loops).',
  },
  {
    id: 'trap-9702-3',
    subject: '9702',
    topicId: '9702-10',
    paperCode: '9702/12/F/M/24 Q34',
    correctRatePct: 35,
    question:
      'Two identical filament lamps are connected in parallel across a cell with negligible internal resistance. One lamp blows. What happens to the brightness of the remaining lamp?',
    options: [
      { label: 'A', text: 'It becomes twice as bright.' },
      { label: 'B', text: 'It becomes slightly brighter.' },
      { label: 'C', text: 'It stays the same brightness.' },
      { label: 'D', text: 'It goes out immediately.' },
    ],
    correctLabel: 'C',
    trapExplanation:
      'With negligible internal resistance, terminal p.d. stays equal to the e.m.f. across each parallel branch, so current and power in the remaining lamp are unchanged.',
    examinerRule:
      'Parallel branch p.d. changes when a bulb blows only if internal resistance r > 0.',
  },

  // ── 9709 MATHEMATICS ────────────────────────────────────────────────────────
  {
    id: 'trap-9709-1',
    subject: '9709',
    topicId: '9709-1.2',
    paperCode: '9709/12/M/J/23 Q4',
    correctRatePct: 38,
    question:
      'If f(x) = (x − 2)² + 5 is defined for x ≤ 2, which expression gives f⁻¹(x)?',
    options: [
      { label: 'A', text: '2 + √(x − 5)' },
      { label: 'B', text: '2 − √(x − 5)' },
      { label: 'C', text: '5 − √(x − 2)' },
      { label: 'D', text: '2 ± √(x − 5)' },
    ],
    correctLabel: 'B',
    trapExplanation:
      'Candidates reflexively choose the positive root (A) or keep ± (D), which is not a one-to-one inverse function.',
    examinerRule:
      'Check the domain of f(x): x ≤ 2 becomes the range of f⁻¹(x), forcing the negative square root.',
  },
  {
    id: 'trap-9709-2',
    subject: '9709',
    topicId: '9709-1.5',
    paperCode: '9709/12/O/N/23 Q6',
    correctRatePct: 32,
    question:
      'How many distinct solutions does sin(2θ) = 0.5 have in the interval 0° ≤ θ ≤ 360°?',
    options: [
      { label: 'A', text: '2' },
      { label: 'B', text: '3' },
      { label: 'C', text: '4' },
      { label: 'D', text: '6' },
    ],
    correctLabel: 'C',
    trapExplanation:
      'Candidates forget to double the interval to 0° ≤ 2θ ≤ 720° before dividing by 2, missing the third and fourth roots (195° and 255°).',
    examinerRule:
      'Always scale the interval to match the inner angle BEFORE finding principal and secondary roots.',
  },
  {
    id: 'trap-9709-3',
    subject: '9709',
    topicId: '9709-1.8',
    paperCode: '9709/11/M/J/24 Q8',
    correctRatePct: 39,
    question:
      'A curve y = f(x) satisfies ∫₁³ f(x) dx = 7 and f(x) is shifted vertically up by 2 units. What is ∫₁³ (f(x) + 2) dx?',
    options: [
      { label: 'A', text: '7' },
      { label: 'B', text: '9' },
      { label: 'C', text: '11' },
      { label: 'D', text: '14' },
    ],
    correctLabel: 'C',
    trapExplanation:
      'Many candidates add only 2 (getting 9), forgetting to integrate the constant 2 across the width (3 − 1 = 2), which adds 2 × 2 = 4.',
    examinerRule:
      'For constant shifts, ∫ₐᵇ c dx = c(b − a), not c.',
  },

  // ── 9708 ECONOMICS ──────────────────────────────────────────────────────────
  {
    id: 'trap-9708-1',
    subject: '9708',
    topicId: '9708-4',
    paperCode: '9708/12/O/N/23 Q21',
    correctRatePct: 33,
    question:
      'A country experiences disinflation over three consecutive quarters. What is happening to its general price level?',
    options: [
      { label: 'A', text: 'It is falling at an increasing rate.' },
      { label: 'B', text: 'It is falling at a decreasing rate.' },
      { label: 'C', text: 'It is rising, but at a slower percentage rate.' },
      { label: 'D', text: 'It remains completely unchanged.' },
    ],
    correctLabel: 'C',
    trapExplanation:
      'Most candidates confuse disinflation (slower positive inflation) with deflation (negative inflation / falling prices).',
    examinerRule:
      'Disinflation = positive rate moving toward 0% (e.g. 6% → 4% → 2%). Prices still rise.',
  },
  {
    id: 'trap-9708-2',
    subject: '9708',
    topicId: '9708-2',
    paperCode: '9708/11/M/J/24 Q11',
    correctRatePct: 35,
    question:
      'A good has an income elasticity of demand (YED) of +0.4. If average consumer incomes rise by 10%, ceteris paribus, what happens to quantity demanded?',
    options: [
      { label: 'A', text: 'Falls by 4%' },
      { label: 'B', text: 'Rises by 4%' },
      { label: 'C', text: 'Rises by 25%' },
      { label: 'D', text: 'Falls by 25%' },
    ],
    correctLabel: 'B',
    trapExplanation:
      'Candidates invert the YED formula (%ΔY / %ΔQd) and pick 25%, or assume YED < 1 means an inferior good.',
    examinerRule:
      'Positive YED between 0 and +1 is a normal necessity; inferior goods have strictly negative YED.',
  },
  {
    id: 'trap-9708-3',
    subject: '9708',
    topicId: '9708-3',
    paperCode: '9708/12/O/N/24 Q17',
    correctRatePct: 31,
    question:
      'A government sets a maximum price (price ceiling) ABOVE the free-market equilibrium price of wheat. What is the immediate market effect?',
    options: [
      { label: 'A', text: 'A persistent shortage of wheat' },
      { label: 'B', text: 'A persistent surplus of wheat' },
      { label: 'C', text: 'No effect on price or quantity traded' },
      { label: 'D', text: 'A black market price below equilibrium' },
    ],
    correctLabel: 'C',
    trapExplanation:
      'Students jump straight to "maximum price = shortage" without checking whether the ceiling is binding (below equilibrium).',
    examinerRule:
      'Always compare a price ceiling/floor against equilibrium BEFORE predicting a shortage or surplus.',
  },
];

export const KEYWORD_SNIPER_PROMPTS: KeywordSniperPrompt[] = [
  // 9701
  {
    id: 'kw-9701-1',
    subject: '9701',
    topicId: '9701-30',
    paperCode: '9701/42/M/J/23',
    questionStem: 'Explain why benzene is more resistant to electrophilic addition than cyclohexene.',
    blankedSentence:
      'Benzene contains a ring of [ ______ ] π electrons spread over all six carbon atoms.',
    acceptedAnswers: ['delocalised', 'delocalized', 'delocalised electrons', 'delocalized electrons'],
    hint: 'Describes the shared pi electron cloud (UK or US spelling accepted).',
    marks: 1,
    markNote: 'Required A1 terminology; "resonance" alone without delocalisation does not score.',
  },
  {
    id: 'kw-9701-2',
    subject: '9701',
    topicId: '9701-1',
    paperCode: '9701/21/O/N/24',
    questionStem: 'Account for the lower first ionisation energy of sulfur compared with phosphorus.',
    blankedSentence:
      'Sulfur experiences [ ______ ] repulsion between two electrons occupying the same 3p orbital.',
    acceptedAnswers: ['spin-pair', 'spin pair', 'electron-pair', 'electron pair'],
    hint: 'Hyphenated term referring to two paired electrons in one orbital.',
    marks: 1,
    markNote: 'Preferred mark-scheme phrasing over "filled subshell stability".',
  },
  // 9702
  {
    id: 'kw-9702-1',
    subject: '9702',
    topicId: '9702-3',
    paperCode: '9702/22/M/J/22',
    questionStem: 'State the condition for a perfectly elastic collision along a straight line.',
    blankedSentence:
      'The relative speed of approach equals the [ ______ ] of separation.',
    acceptedAnswers: ['relative speed'],
    hint: 'Two words — missing the word before "speed" loses the mark!',
    marks: 1,
    markNote: 'Examiner Report warns against omitting "relative" before "speed of separation".',
  },
  {
    id: 'kw-9702-2',
    subject: '9702',
    topicId: '9702-22',
    paperCode: '9702/42/M/J/24',
    questionStem: 'State the minimum energy needed to eject an electron from a clean metal surface.',
    blankedSentence:
      'The [ ______ ] is the minimum photon energy required to release a photoelectron from the surface.',
    acceptedAnswers: ['work function', 'work function energy'],
    hint: 'Symbol Φ in the photoelectric equation hf = Φ + Ek,max.',
    marks: 1,
    markNote: 'Specify "from the surface" (not interior of metal) in full 2-mark definitions.',
  },
  // 9709
  {
    id: 'kw-9709-1',
    subject: '9709',
    topicId: '9709-1.1',
    paperCode: '9709/12/M/J/24',
    questionStem: 'Condition for a quadratic equation ax² + bx + c = 0 to have two distinct real roots.',
    blankedSentence:
      'The [ ______ ], b² − 4ac, must be strictly greater than zero.',
    acceptedAnswers: ['discriminant'],
    hint: 'Single maths term for b² − 4ac.',
    marks: 1,
    markNote: 'Distinguish strictly > 0 (distinct) from ≥ 0 (real roots, possibly equal).',
  },
  {
    id: 'kw-9709-2',
    subject: '9709',
    topicId: '9709-1.2',
    paperCode: '9709/13/O/N/23',
    questionStem: 'Requirement for a function f(x) to possess an inverse function f⁻¹(x).',
    blankedSentence:
      'A function has an inverse only if it is [ ______ ] across its stated domain.',
    acceptedAnswers: ['one-to-one', 'one to one', '1-to-1', 'bijective'],
    hint: 'Hyphenated phrase contrasting with many-to-one.',
    marks: 1,
    markNote: 'Many candidates lose B1 by writing "passes vertical line test" (that only defines a function).',
  },
  // 9708
  {
    id: 'kw-9708-1',
    subject: '9708',
    topicId: '9708-2',
    paperCode: '9708/22/O/N/23',
    questionStem: 'Define price elasticity of demand (PED).',
    blankedSentence:
      'The responsiveness of quantity demanded to a change in price, [ ______ ], measured in percentage terms.',
    acceptedAnswers: ['ceteris paribus', 'all other things being equal'],
    hint: 'Classic Latin economics phrase meaning holding all other factors constant.',
    marks: 1,
    markNote: 'Mandatory precision phrase in CAIE 9708 Section B definitions.',
  },
  {
    id: 'kw-9708-2',
    subject: '9708',
    topicId: '9708-6',
    paperCode: '9708/22/M/J/24',
    questionStem: 'Which condition determines whether a depreciation improves the trade balance?',
    blankedSentence:
      'The trade balance improves only if the [ ______ ] condition holds (|PEDx| + |PEDm| > 1).',
    acceptedAnswers: ['marshall-lerner', 'marshall lerner'],
    hint: 'Two economists’ surnames, hyphenated.',
    marks: 1,
    markNote: 'Essential anchor concept for 12-mark current account evaluation essays.',
  },
];

export const THRESHOLD_PAIRS: ThresholdPair[] = [
  // 9701
  {
    id: 'th-9701-1',
    subject: '9701',
    basePaper: {
      paperCode: '9701/22/M/J/24',
      component: 'Paper 2 Structured',
      session: 'May/June',
      year: 2024,
      thresholdA: 34,
      maxMarks: 60,
    },
    challengerPaper: {
      paperCode: '9701/21/O/N/24',
      component: 'Paper 2 Structured',
      session: 'Oct/Nov',
      year: 2024,
      thresholdA: 41,
      maxMarks: 60,
    },
    contextNote: 'M/J 24 V2 was notoriously brutal on organic mechanisms; O/N 24 V1 was far more standard.',
  },
  {
    id: 'th-9701-2',
    subject: '9701',
    basePaper: {
      paperCode: '9701/12/M/J/25',
      component: 'Paper 1 MCQ',
      session: 'May/June',
      year: 2025,
      thresholdA: 29,
      maxMarks: 40,
    },
    challengerPaper: {
      paperCode: '9701/22/O/N/22',
      component: 'Paper 2 Structured',
      session: 'Oct/Nov',
      year: 2022,
      thresholdA: 43,
      maxMarks: 60,
    },
    contextNote: 'Compare percentages carefully: 29/40 (73%) vs 43/60 (72%). Razor-thin difference!',
  },
  // 9702
  {
    id: 'th-9702-1',
    subject: '9702',
    basePaper: {
      paperCode: '9702/22/F/M/25',
      component: 'Paper 2 Structured',
      session: 'Feb/March',
      year: 2025,
      thresholdA: 46,
      maxMarks: 60,
    },
    challengerPaper: {
      paperCode: '9702/22/M/J/24',
      component: 'Paper 2 Structured',
      session: 'May/June',
      year: 2024,
      thresholdA: 35,
      maxMarks: 60,
    },
    contextNote: 'Feb/March cohorts historically push P2 thresholds higher than global May/June papers.',
  },
  {
    id: 'th-9702-2',
    subject: '9702',
    basePaper: {
      paperCode: '9702/21/O/N/23',
      component: 'Paper 2 Structured',
      session: 'Oct/Nov',
      year: 2023,
      thresholdA: 42,
      maxMarks: 60,
    },
    challengerPaper: {
      paperCode: '9702/42/M/J/24',
      component: 'Paper 4 A2 Structured',
      session: 'May/June',
      year: 2024,
      thresholdA: 58,
      maxMarks: 100,
    },
    contextNote: 'Paper 4 A2 typically has a lower percentage boundary (58%) than AS Paper 2 (70%).',
  },
  // 9709
  {
    id: 'th-9709-1',
    subject: '9709',
    basePaper: {
      paperCode: '9709/12/M/J/24',
      component: 'Paper 1 (Pure 1)',
      session: 'May/June',
      year: 2024,
      thresholdA: 44,
      maxMarks: 75,
    },
    challengerPaper: {
      paperCode: '9709/13/O/N/24',
      component: 'Paper 1 (Pure 1)',
      session: 'Oct/Nov',
      year: 2024,
      thresholdA: 56,
      maxMarks: 75,
    },
    contextNote: 'May/June 2024 P12 dropped to 59% after a tough circular measure and functions paper.',
  },
  {
    id: 'th-9709-2',
    subject: '9709',
    basePaper: {
      paperCode: '9709/32/M/J/25',
      component: 'Paper 3 (Pure 3)',
      session: 'May/June',
      year: 2025,
      thresholdA: 51,
      maxMarks: 75,
    },
    challengerPaper: {
      paperCode: '9709/52/M/J/24',
      component: 'Paper 5 (Prob & Stats 1)',
      session: 'May/June',
      year: 2024,
      thresholdA: 37,
      maxMarks: 50,
    },
    contextNote: 'S1 percentages routinely sit higher (74%) than Pure 3 (68%).',
  },
  // 9708
  {
    id: 'th-9708-1',
    subject: '9708',
    basePaper: {
      paperCode: '9708/22/M/J/24',
      component: 'Paper 2 Data & Essay',
      session: 'May/June',
      year: 2024,
      thresholdA: 39,
      maxMarks: 60,
    },
    challengerPaper: {
      paperCode: '9708/21/O/N/23',
      component: 'Paper 2 Data & Essay',
      session: 'Oct/Nov',
      year: 2023,
      thresholdA: 42,
      maxMarks: 60,
    },
    contextNote: 'Tighter essay marking guidelines pushed O/N 23 slightly above M/J 24.',
  },
  {
    id: 'th-9708-2',
    subject: '9708',
    basePaper: {
      paperCode: '9708/12/M/J/25',
      component: 'Paper 1 MCQ',
      session: 'May/June',
      year: 2025,
      thresholdA: 23,
      maxMarks: 30,
    },
    challengerPaper: {
      paperCode: '9708/42/O/N/24',
      component: 'Paper 4 A2 Essay',
      session: 'Oct/Nov',
      year: 2024,
      thresholdA: 35,
      maxMarks: 60,
    },
    contextNote: 'A2 Paper 4 essays average near 58% for Grade A, well below Paper 1 MCQ (77%).',
  },
];
