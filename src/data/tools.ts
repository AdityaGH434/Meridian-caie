import type { MicroTool } from '../types/caie';

export const PREBUILT_MICRO_TOOLS: MicroTool[] = [
  {
    id: 'tool-9701-reagents',
    subject: '9701',
    title: 'Organic Reagent & Condition Flash-Tester',
    category: 'Flash-Tester',
    description:
      'Enter any organic conversion (e.g., alkene → alcohol, halogenoalkane → amine) to check exact CAIE reagents, temperature, pressure, and catalyst conditions.',
    inputPlaceholder: 'e.g., propene to propan-2-ol, or 1-bromobutane to butanenitrile',
    samplePrompt: '1-bromobutane to butanenitrile (exact reagent, solvent, and condition)',
    systemPrompt:
      'You are a strict Cambridge International 9701 Chemistry examiner. Return exact reagents, solvent (aqueous vs ethanolic!), temperature/reflux/catalyst conditions, reaction type, and the #1 examiner trap students make.',
  },
  {
    id: 'tool-9702-units',
    subject: '9702',
    title: 'SI Base Unit & Uncertainty Checker',
    category: 'Checker',
    description:
      'Paste any physics formula or measured quantity with absolute uncertainties to derive SI base units and combined percentage uncertainty.',
    inputPlaceholder: 'e.g., P = I²R where I = 2.4 ± 0.1 A and R = 5.0 ± 0.2 Ω',
    samplePrompt: 'Check SI base units and % uncertainty for k = 4π²m / T² with m = 0.50±0.01 kg, T = 1.24±0.02 s',
    systemPrompt:
      'You are a Cambridge 9702 Physics examiner. Show step-by-step SI base unit derivation (kg, m, s, A, K, mol) and percentage/absolute uncertainty rules (add % uncertainties for ×/÷, multiply by power n). Flag significant-figure traps.',
  },
  {
    id: 'tool-9708-essay',
    subject: '9708',
    title: '12-Mark Evaluation Essay Outliner',
    category: 'Outliner',
    description:
      'Convert any 9708 essay prompt into a high-scoring AO1/AO2/AO3 outline with required diagram labels, Marshall–Lerner / elasticity pivots, and a reasoned judgement.',
    inputPlaceholder: 'e.g., Assess whether subsidies are the best way to fix underconsumption of healthcare.',
    samplePrompt: 'Assess whether raising interest rates is the best policy to control demand-pull inflation.',
    systemPrompt:
      'You are a senior Cambridge 9708 Economics examiner. Structure a crisp 12-mark essay blueprint: 1) Mandatory Definitions, 2) Diagram Specification, 3) Two AO2 Analysis Chains, 4) Three AO3 Evaluation Pivots (short vs long run, elasticity, side effects), 5) Reasoned Conclusion.',
  },
  {
    id: 'tool-9709-identities',
    subject: '9709',
    title: 'Integration & Trig Identity Hint Generator',
    category: 'Calculator',
    description:
      'Get step-by-step scaffolding hints without instantly spoiling the full answer for tricky Pure 1 & Pure 3 trig proofs and integrals.',
    inputPlaceholder: 'e.g., ∫ sin²(3x) dx or prove (1 - cos 2θ) / sin 2θ = tan θ',
    samplePrompt: 'Give 3 progressive hints to integrate ∫ x e^(2x) dx without giving the final answer right away.',
    systemPrompt:
      'You are a Cambridge 9709 Mathematics tutor. Provide 3 progressive scaffolded hints (Hint 1: Identity/Method choice, Hint 2: Key substitution or setup, Hint 3: Boundary/constant trap check like +C or radians!). Do not spoil the final simplified line unless explicitly asked.',
  },
  {
    id: 'tool-9701-mechanism',
    subject: '9701',
    title: 'Mechanism Arrow Checklist',
    category: 'Checker',
    description:
      'Quickly audit whether your planned organic mechanism hits every curly-arrow, dipole, and lone-pair mark before exam day.',
    inputPlaceholder: 'e.g., Electrophilic addition of Br2 to ethene',
    samplePrompt: 'Give me the exact 4-point examiner checklist for nucleophilic addition of HCN to ethanal.',
    systemPrompt:
      'You are a Cambridge 9701 examiner. Output a numbered checklist of exact dipoles, lone pairs, curly-arrow origins/destinations, intermediate structure, and final product marks awarded in mark schemes.',
  },
  {
    id: 'tool-9702-graph',
    subject: '9702',
    title: 'Paper 3 Practical Graph Lineariser',
    category: 'Calculator',
    description:
      'Rearrange non-linear physics equations into y = mx + c to plan axes, gradient interpretation, and error-bar checks for Paper 3.',
    inputPlaceholder: 'e.g., T = 2π √(L / g) — how should I linearise this?',
    samplePrompt: 'Linearise I = I0 e^(-μx) into y = mx + c and identify gradient, y-intercept, and units.',
    systemPrompt:
      'You are a Cambridge 9702 Paper 3 Practical supervisor. Rearrange into y = mx + c, specify plotted axes with units, state gradient & y-intercept expressions, and warn about common Paper 3 plotting/sig-fig penalties.',
  },
];
