export type SubjectCode = '9701' | '9702' | '9709' | '9708';

export type WorkspaceId = 'vault' | 'syllabus' | 'topicals' | 'decoder' | 'blitz' | 'studio';

export type ExamSession = 'Feb/March' | 'May/June' | 'Oct/Nov';

export type PaperVariant = 1 | 2 | 3;

export type DifficultyTier =
  | 'Brutal Paper'
  | 'High Difficulty'
  | 'Standard'
  | 'Accessible';

export type ChemistryDiagramId =
  | 'electric-deflection'
  | 'atomic-orbitals'
  | 'ie-period3'
  | 'vsepr-shapes'
  | 'sigma-pi-overlap'
  | 'enthalpy-profile'
  | 'hess-cycle'
  | 'titration-curves'
  | 'boltzmann-distribution'
  | 'period3-trends'
  | 'isomerism-types'
  | 'electrophilic-addition'
  | 'sn1-sn2'
  | 'nucleophilic-addition'
  | 'organic-synthesis-map'
  | 'ir-mass-spec'
  | 'born-haber-cycle'
  | 'solution-hydration-cycle'
  | 'electrochemical-cell'
  | 'kinetics-order-graphs'
  | 'd-orbital-shapes'
  | 'd-orbital-splitting'
  | 'complex-stereoisomers'
  | 'benzene-electrophilic-sub'
  | 'acyl-chloride-add-elim'
  | 'amino-acid-electrophoresis'
  | 'a2-organic-synthesis-map'
  | 'nmr-chemical-shifts';

export type PhysicsDiagramId =
  | 'phys-vector-resolution'
  | 'phys-motion-graphs'
  | 'phys-projectile-path'
  | 'phys-terminal-velocity'
  | 'phys-moments-equilibrium'
  | 'phys-hydrostatic-upthrust'
  | 'phys-stress-strain-fx'
  | 'phys-wave-phase-cro'
  | 'phys-em-spectrum'
  | 'phys-polarisation-malus'
  | 'phys-stationary-wave'
  | 'phys-double-slit-grating'
  | 'phys-iv-characteristics'
  | 'phys-emf-internal-resistance'
  | 'phys-potential-divider'
  | 'phys-alpha-scattering'
  | 'phys-quark-decay'
  | 'phys-a2-circular-motion'
  | 'phys-a2-grav-field-potential'
  | 'phys-a2-ideal-gas-pressure'
  | 'phys-a2-shm-graphs'
  | 'phys-a2-shm-energy'
  | 'phys-a2-damping-resonance'
  | 'phys-a2-electric-fields'
  | 'phys-a2-capacitor-discharge'
  | 'phys-a2-hall-velocity-selector'
  | 'phys-a2-magnetic-fields-induction'
  | 'phys-a2-ac-rectification'
  | 'phys-a2-photoelectric-graph'
  | 'phys-a2-energy-levels-spectra'
  | 'phys-a2-binding-energy-curve'
  | 'phys-a2-ultrasound-xray-pet'
  | 'phys-a2-astro-wien-redshift';

export type EconomicsDiagramId =
  | 'econ-ppc-shifts'
  | 'econ-sd-surplus'
  | 'econ-elasticity-slopes'
  | 'econ-price-controls'
  | 'econ-tax-subsidy'
  | 'econ-externalities-dwl'
  | 'econ-circular-flow'
  | 'econ-ad-as'
  | 'econ-tariff-quota'
  | 'econ-floating-fx'
  | 'econ-a2-indifference-budget'
  | 'econ-a2-costs-returns'
  | 'econ-a2-perf-comp'
  | 'econ-a2-monopoly-dwl'
  | 'econ-a2-kinked-oligopoly'
  | 'econ-a2-mrp-labour'
  | 'econ-a2-phillips'
  | 'econ-a2-laffer';

export type MathsDiagramId =
  | 'maths-quadratic-discriminant'
  | 'maths-functions-inverse'
  | 'maths-functions-transforms'
  | 'maths-coordinate-circle'
  | 'maths-circular-measure'
  | 'maths-trig-cast-unit'
  | 'maths-trig-graphs'
  | 'maths-series-ap-gp'
  | 'maths-diff-tangent-stat'
  | 'maths-int-area-volume'
  | 'maths-stats-plots'
  | 'maths-perm-gaps'
  | 'maths-prob-tree-venn'
  | 'maths-normal-bell'
  | 'maths-a2-modulus-graphs'
  | 'maths-a2-exp-log-inverse'
  | 'maths-a2-trig-harmonic'
  | 'maths-a2-iteration-cobweb'
  | 'maths-a2-vectors-3d'
  | 'maths-a2-argand-loci'
  | 'maths-a2-inclined-friction'
  | 'maths-a2-kinematics-momentum'
  | 'maths-a2-pulley-connected'
  | 'maths-a2-work-energy'
  | 'maths-a2-poisson-approx'
  | 'maths-a2-continuous-pdf'
  | 'maths-a2-clt-ci'
  | 'maths-a2-hypothesis-tails';

export type SyllabusDiagramId =
  | ChemistryDiagramId
  | PhysicsDiagramId
  | EconomicsDiagramId
  | MathsDiagramId;

export interface RevisionDefinition {
  term: string;
  text: string;
  keywords: string[];
}

export interface RevisionTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface RevisionMechanismStep {
  title: string;
  equation?: string;
  detail: string;
  dipolesAndArrows?: string;
}

export interface SyllabusSubtopicNote {
  code: string;
  title: string;
  intuition?: string;
  summary?: string;
  definitions?: RevisionDefinition[];
  equations?: { label: string; expr: string; note?: string; example?: string }[];
  points?: string[];
  table?: RevisionTable;
  mechanism?: {
    name: string;
    reagents: string;
    steps: RevisionMechanismStep[];
  };
  diagramIds?: SyllabusDiagramId[];
}

export interface SyllabusTopic {
  id: string;
  subject: SubjectCode;
  code: string;
  level: 'AS' | 'A2';
  paperComponents: string[];
  title: string;
  examWeight: 'High' | 'Medium' | 'Low';
  keySubtopics: string[];
  examinerTraps: string[];
  requiredKeywords: string[];
  recommendedPackId?: string;
  revisionNotes?: SyllabusSubtopicNote[];
}

export type SyllabusEntry = SyllabusTopic;

export interface SubjectMeta {
  code: SubjectCode;
  name: string;
  shortName: string;
  components: string[];
  accentText: string;
  accentBg: string;
  examBoardCode: string;
  topics: SyllabusTopic[];
}

export interface MarkSchemePoint {
  code: 'M1' | 'M2' | 'M3' | 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
  criterion: string;
  requiredKeywords: string[];
  guidance?: string;
}

export interface PaperQuestion {
  id: string;
  number: string;
  topicId: string;
  marks: number;
  prompt: string;
  markScheme: MarkSchemePoint[];
  examinerNote: string;
  modelAnswer: string;
}

export interface PastPaper {
  id: string;
  subject: SubjectCode;
  paperCode: string; // e.g., 9701/22/M/J/24
  component: string; // e.g., Paper 2 Structured
  session: ExamSession;
  year: number;
  variant: PaperVariant;
  maxMarks: number;
  thresholdA: number;
  thresholdB: number;
  thresholdC: number;
  durationMinutes: number;
  topicsCovered: string[];
  questions: PaperQuestion[];
}

export interface DecoderMarkItem {
  code: string;
  awarded: boolean;
  reason: string;
}

export interface DecoderKeywordAudit {
  term: string;
  status: 'accepted' | 'missing';
  note: string;
}

export interface DecoderAnalysis {
  marksAwarded: number;
  marksAvailable: number;
  markBreakdown: DecoderMarkItem[];
  keywordAudit: DecoderKeywordAudit[];
  rejectionReason: string;
  modelAnswer: string;
  detectedTopicId: string;
  detectedSubjectCode?: SubjectCode;
  detectedChapter?: string;
  examinerSummary: string;
  isSample?: boolean;
}

export interface DecoderSample {
  id: string;
  subject: SubjectCode;
  paperCode: string;
  topicId: string;
  title: string;
  marksAvailable: number;
  questionText: string;
  markSchemeText: string;
  studentAnswer: string;
  sampleAnalysis: DecoderAnalysis;
}

export interface TrapBlitzQuestion {
  id: string;
  subject: SubjectCode;
  topicId: string;
  paperCode: string;
  correctRatePct: number;
  question: string;
  options: { label: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctLabel: 'A' | 'B' | 'C' | 'D';
  trapExplanation: string;
  examinerRule: string;
}

export interface KeywordSniperPrompt {
  id: string;
  subject: SubjectCode;
  topicId: string;
  paperCode: string;
  questionStem: string;
  blankedSentence: string;
  acceptedAnswers: string[];
  hint: string;
  marks: number;
  markNote: string;
}

export interface ThresholdPair {
  id: string;
  subject: SubjectCode;
  basePaper: {
    paperCode: string;
    component: string;
    session: ExamSession;
    year: number;
    thresholdA: number;
    maxMarks: number;
  };
  challengerPaper: {
    paperCode: string;
    component: string;
    session: ExamSession;
    year: number;
    thresholdA: number;
    maxMarks: number;
  };
  contextNote: string;
}

export interface MicroTool {
  id: string;
  subject: SubjectCode | 'ALL';
  title: string;
  category: 'Flash-Tester' | 'Calculator' | 'Outliner' | 'Checker' | 'Custom';
  description: string;
  inputPlaceholder: string;
  systemPrompt: string;
  samplePrompt: string;
  isCustom?: boolean;
  createdAt?: string;
}

export interface WeakTopicStat {
  topicId: string;
  subject: SubjectCode;
  marksEarned: number;
  marksAvailable: number;
  attempts: number;
  lastPracticed: string;
}

export interface VaultFilters {
  subject: SubjectCode;
  component: string; // 'ALL' or component name
  session: 'ALL' | ExamSession;
  year: 'ALL' | string;
  variant: 'ALL' | string;
  topicId: 'ALL' | string;
  bookmarkedOnly: boolean;
  searchQuery: string;
}

export interface RecentLocalPdf {
  id: string;
  fileName: string;
  pairedMsFileName?: string;
  subject: SubjectCode | null;
  paperCode: string | null;
  session: ExamSession | null;
  year: number | null;
  paperNumber: string | null;
  role: 'qp' | 'ms' | 'er' | 'gt' | 'other';
  displayLabel: string;
  thresholdLabel: string | null;
  thresholdIsExact: boolean;
  lastOpenedAt: string;
}

export interface WorkspaceState {
  activeSubject: SubjectCode;
  activeWorkspace: WorkspaceId;
  theme: 'dark' | 'light';
  bookmarkedPaperIds: string[];
  streakDays: number;
  totalXp: number;
  lastActiveDate: string;
  progressResetV1?: boolean;
  rewardedPaperIds?: string[];
  rewardedRunIds?: string[];
  blitzBestScore: number;
  thresholdBestStreak: number;
  krillionBestScore?: number | null;
  cambrillionBestScore?: number | null;
  weakTopics: Record<string, WeakTopicStat>;
  customTools: MicroTool[];
  recentLocalPdfs?: RecentLocalPdf[];
  localPdfScratchpads?: Record<string, string>;
}
