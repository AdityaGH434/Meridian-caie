import type { SubjectMeta, SubjectCode } from '../types/caie';

export const SUBJECTS: Record<SubjectCode, SubjectMeta> = {
  '9701': {
    code: '9701',
    name: 'Chemistry',
    shortName: 'Chem',
    examBoardCode: 'CAIE 9701',
    accentText: 'text-emerald-600 dark:text-emerald-400',
    accentBg: 'bg-emerald-500/10',
    components: [
      'Paper 1 MCQ',
      'Paper 2 Structured',
      'Paper 3 Practical',
      'Paper 4 A2 Structured',
    ],
    topics: [
      { id: '9701-1', subject: '9701', code: '1.3', title: 'Atomic Structure & Ionisation', level: 'AS', examWeight: 'High' },
      { id: '9701-3', subject: '9701', code: '3.2', title: 'Chemical Bonding & Shapes', level: 'AS', examWeight: 'High' },
      { id: '9701-7', subject: '9701', code: '7.1', title: 'Chemical Equilibria & Le Chatelier', level: 'AS', examWeight: 'High' },
      { id: '9701-8', subject: '9701', code: '8.2', title: 'Reaction Kinetics & Boltzmann', level: 'AS', examWeight: 'Medium' },
      { id: '9701-14', subject: '9701', code: '14.2', title: 'Hydrocarbons & Electrophilic Addition', level: 'AS', examWeight: 'High' },
      { id: '9701-15', subject: '9701', code: '15.1', title: 'Halogenoalkanes & SN1/SN2', level: 'AS', examWeight: 'High' },
      { id: '9701-23', subject: '9701', code: '23.1', title: 'Entropy & Gibbs Free Energy', level: 'A2', examWeight: 'Medium' },
      { id: '9701-25', subject: '9701', code: '25.1', title: 'Benzene & Aromatic Electrophiles', level: 'A2', examWeight: 'High' },
    ],
  },
  '9702': {
    code: '9702',
    name: 'Physics',
    shortName: 'Phys',
    examBoardCode: 'CAIE 9702',
    accentText: 'text-sky-600 dark:text-sky-400',
    accentBg: 'bg-sky-500/10',
    components: [
      'Paper 1 MCQ',
      'Paper 2 Structured',
      'Paper 3 Practical',
      'Paper 4 A2 Structured',
    ],
    topics: [
      { id: '9702-1', subject: '9702', code: '1.3', title: 'SI Base Units & Uncertainties', level: 'AS', examWeight: 'High' },
      { id: '9702-2', subject: '9702', code: '2.1', title: 'Kinematics & Projectile Motion', level: 'AS', examWeight: 'High' },
      { id: '9702-3', subject: '9702', code: '3.2', title: 'Momentum & Elastic Collisions', level: 'AS', examWeight: 'High' },
      { id: '9702-7', subject: '9702', code: '7.4', title: 'Superposition & Diffraction Grating', level: 'AS', examWeight: 'High' },
      { id: '9702-9', subject: '9702', code: '9.2', title: 'D.C. Circuits & Internal Resistance', level: 'AS', examWeight: 'High' },
      { id: '9702-14', subject: '9702', code: '17.1', title: 'Simple Harmonic Oscillations', level: 'A2', examWeight: 'Medium' },
      { id: '9702-20', subject: '9702', code: '20.1', title: 'Magnetic Fields & Faraday Law', level: 'A2', examWeight: 'High' },
      { id: '9702-22', subject: '9702', code: '22.1', title: 'Quantum Physics & Photoelectric Effect', level: 'A2', examWeight: 'High' },
    ],
  },
  '9709': {
    code: '9709',
    name: 'Mathematics',
    shortName: 'Maths',
    examBoardCode: 'CAIE 9709',
    accentText: 'text-amber-600 dark:text-amber-400',
    accentBg: 'bg-amber-500/10',
    components: [
      'Pure 1 (P1)',
      'Pure 3 (P3)',
      'Mechanics (M1)',
      'Prob & Stats 1 (S1)',
    ],
    topics: [
      { id: '9709-1.1', subject: '9709', code: '1.1', title: 'Quadratics & Discriminants', level: 'AS', examWeight: 'High' },
      { id: '9709-1.2', subject: '9709', code: '1.2', title: 'Functions & Inverse Domain', level: 'AS', examWeight: 'High' },
      { id: '9709-1.5', subject: '9709', code: '1.5', title: 'Trigonometry & Identities', level: 'AS', examWeight: 'High' },
      { id: '9709-1.7', subject: '9709', code: '1.7', title: 'Differentiation & Stationary Points', level: 'AS', examWeight: 'High' },
      { id: '9709-1.8', subject: '9709', code: '1.8', title: 'Integration & Volumes of Revolution', level: 'AS', examWeight: 'High' },
      { id: '9709-3.4', subject: '9709', code: '3.4', title: 'Logarithmic & Exponential Proofs', level: 'A2', examWeight: 'Medium' },
      { id: '9709-5.3', subject: '9709', code: '5.3', title: 'Normal Distribution & Continuity', level: 'AS', examWeight: 'High' },
      { id: '9709-4.2', subject: '9709', code: '4.2', title: 'Newton Laws & Connected Particles', level: 'AS', examWeight: 'Medium' },
    ],
  },
  '9708': {
    code: '9708',
    name: 'Economics',
    shortName: 'Econ',
    examBoardCode: 'CAIE 9708',
    accentText: 'text-indigo-600 dark:text-indigo-400',
    accentBg: 'bg-indigo-500/10',
    components: [
      'Paper 1 MCQ',
      'Paper 2 Data & Essay',
      'Paper 3 A2 MCQ',
      'Paper 4 A2 Essay',
    ],
    topics: [
      { id: '9708-1', subject: '9708', code: '1.4', title: 'Production Possibility Curves', level: 'AS', examWeight: 'Medium' },
      { id: '9708-2', subject: '9708', code: '2.2', title: 'Elasticity (PED, YED, XED, PES)', level: 'AS', examWeight: 'High' },
      { id: '9708-3', subject: '9708', code: '3.1', title: 'Price System & Consumer Surplus', level: 'AS', examWeight: 'High' },
      { id: '9708-4', subject: '9708', code: '4.1', title: 'Government Micro Intervention', level: 'AS', examWeight: 'High' },
      { id: '9708-5', subject: '9708', code: '5.2', title: 'Inflation, Deflation & CPI', level: 'AS', examWeight: 'High' },
      { id: '9708-6', subject: '9708', code: '6.3', title: 'Exchange Rates & J-Curve Effect', level: 'AS', examWeight: 'High' },
      { id: '9708-8', subject: '9708', code: '8.2', title: 'Market Failure & Deadweight Loss', level: 'A2', examWeight: 'High' },
      { id: '9708-10', subject: '9708', code: '10.1', title: 'Monetary Policy & Liquidity Trap', level: 'A2', examWeight: 'Medium' },
    ],
  },
};

export const SUBJECT_LIST: SubjectMeta[] = Object.values(SUBJECTS);

export function getTopicById(topicId: string) {
  for (const subject of SUBJECT_LIST) {
    const found = subject.topics.find((t) => t.id === topicId);
    if (found) return found;
  }
  return undefined;
}
