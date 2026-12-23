import type { SubjectCode } from '../types/caie';
import {
  CHEM_PROMPTS,
  type CambrillionEntry,
  type CambrillionPrompt,
} from './cambrillion-chem';
import { PHYS_PROMPTS } from './cambrillion-phys';
import { ECON_PROMPTS } from './cambrillion-econ';
import { MATHS_PROMPTS } from './cambrillion-maths';

export type { CambrillionEntry, CambrillionPrompt };

export const CAMBRILLION_PROMPTS: CambrillionPrompt[] = [
  ...CHEM_PROMPTS,
  ...PHYS_PROMPTS,
  ...ECON_PROMPTS,
  ...MATHS_PROMPTS,
];

export interface TopicPack {
  id: string;
  label: string;
  description: string;
  subjects: SubjectCode[];
  promptIds: string[];
}

export interface DomainAdapter {
  id: string;
  name: string;
  maxQuestions: number;
  maxScore: number;
  prompts: CambrillionPrompt[];
  getPromptsBySubject: (subject: SubjectCode, allMix: boolean) => CambrillionPrompt[];
  getTopicPacks: (subject: SubjectCode, allMix: boolean) => TopicPack[];
  getPromptById: (id: string) => CambrillionPrompt | undefined;
}

const ALL_TOPIC_PACKS: TopicPack[] = [
  {
    id: 'pack-organic-chem',
    label: 'Organic Chemistry & Tests',
    description: '9701 mechanisms, reagents, IR peaks, and tests',
    subjects: ['9701'],
    promptIds: ['chem-3', 'chem-4', 'chem-7', 'chem-8', 'chem-9', 'chem-1', 'chem-2'],
  },
  {
    id: 'pack-physical-inorg',
    label: 'Inorganic & Energetics',
    description: '9701 VSEPR, Group 2/17, redox, and equilibria',
    subjects: ['9701'],
    promptIds: ['chem-1', 'chem-2', 'chem-5', 'chem-6', 'chem-9', 'chem-10', 'chem-3'],
  },
  {
    id: 'pack-waves-quantum',
    label: 'Waves, Nuclear & Quantum',
    description: '9702 optics, particles, spectra, and radioactivity',
    subjects: ['9702'],
    promptIds: ['phys-1', 'phys-2', 'phys-3', 'phys-4', 'phys-8', 'phys-10', 'phys-9'],
  },
  {
    id: 'pack-mechanics-fields',
    label: 'Mechanics, Circuits & Fields',
    description: '9702 forces, energy, I–V curves, and electromagnetism',
    subjects: ['9702'],
    promptIds: ['phys-1', 'phys-5', 'phys-6', 'phys-7', 'phys-8', 'phys-9', 'phys-3'],
  },
  {
    id: 'pack-micro-econ',
    label: 'Micro & Market Failure',
    description: '9708 elasticity, intervention, and market structures',
    subjects: ['9708'],
    promptIds: ['econ-1', 'econ-2', 'econ-6', 'econ-7', 'econ-10', 'econ-3', 'econ-4'],
  },
  {
    id: 'pack-macro-econ',
    label: 'Macro, Trade & Policy',
    description: '9708 inflation, unemployment, tariffs, and supply-side',
    subjects: ['9708'],
    promptIds: ['econ-3', 'econ-4', 'econ-5', 'econ-8', 'econ-9', 'econ-2', 'econ-7'],
  },
  {
    id: 'pack-pure-maths',
    label: 'Pure Maths (P1 & P3)',
    description: '9709 calculus, trig, vectors, algebra, and complex',
    subjects: ['9709'],
    promptIds: ['maths-1', 'maths-2', 'maths-5', 'maths-6', 'maths-7', 'maths-8', 'maths-9'],
  },
  {
    id: 'pack-applied-maths',
    label: 'Stats & Mechanics (S1 & M1)',
    description: '9709 distributions, SUVAT, forces, and core tools',
    subjects: ['9709'],
    promptIds: ['maths-3', 'maths-4', 'maths-10', 'maths-1', 'maths-7', 'maths-2', 'maths-5'],
  },
  {
    id: 'pack-a2-boss-rush',
    label: 'A2 Boss Rush (All Subjects)',
    description: 'High-difficulty synthesis across 9701, 9702, 9708 & 9709',
    subjects: ['9701', '9702', '9708', '9709'],
    promptIds: ['chem-1', 'phys-10', 'econ-10', 'maths-9', 'chem-10', 'phys-9', 'maths-6'],
  },
  {
    id: 'pack-foundations',
    label: 'AS Foundations Blitz',
    description: 'Core laws, tests, units, and identities across all 4 subjects',
    subjects: ['9701', '9702', '9708', '9709'],
    promptIds: ['chem-5', 'phys-1', 'econ-2', 'maths-2', 'chem-6', 'phys-7', 'maths-4'],
  },
];

export const CAIE_DOMAIN_ADAPTER: DomainAdapter = {
  id: 'caie-a-level',
  name: 'Cambridge International AS & A Level',
  maxQuestions: 7,
  maxScore: 700,
  prompts: CAMBRILLION_PROMPTS,
  getPromptsBySubject(subject, allMix) {
    return allMix
      ? CAMBRILLION_PROMPTS
      : CAMBRILLION_PROMPTS.filter((p) => p.subject === subject);
  },
  getTopicPacks(subject, allMix) {
    if (allMix) return ALL_TOPIC_PACKS;
    return ALL_TOPIC_PACKS.filter((pack) => pack.subjects.includes(subject));
  },
  getPromptById(id) {
    return CAMBRILLION_PROMPTS.find((p) => p.id === id);
  },
};
