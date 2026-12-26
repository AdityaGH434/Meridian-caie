import type { SubjectCode } from '../types/caie';
import {
  CHEM_PROMPTS,
  type CambrillionEntry,
  type CambrillionPrompt,
} from './cambrillion-chem';
import { PHYS_PROMPTS } from './cambrillion-phys';
import { ECON_PROMPTS } from './cambrillion-econ';
import { MATHS_PROMPTS } from './cambrillion-maths';
import {
  EXTRA_CHEM_PROMPTS,
  EXTRA_PHYS_PROMPTS,
} from './cambrillion-extra-chem-phys';
import {
  EXTRA_ECON_PROMPTS,
  EXTRA_MATHS_PROMPTS,
} from './cambrillion-extra-econ-maths';

export type { CambrillionEntry, CambrillionPrompt };

export const CAMBRILLION_PROMPTS: CambrillionPrompt[] = [
  ...CHEM_PROMPTS,
  ...EXTRA_CHEM_PROMPTS,
  ...PHYS_PROMPTS,
  ...EXTRA_PHYS_PROMPTS,
  ...ECON_PROMPTS,
  ...EXTRA_ECON_PROMPTS,
  ...MATHS_PROMPTS,
  ...EXTRA_MATHS_PROMPTS,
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
    description: '9701 mechanisms, arenes, polymers, NMR, and IR peaks',
    subjects: ['9701'],
    promptIds: ['chem-3', 'chem-4', 'chem-7', 'chem-8', 'chem-13', 'chem-14', 'chem-15'],
  },
  {
    id: 'pack-physical-inorg',
    label: 'Inorganic & Energetics',
    description: '9701 VSEPR, equilibria, Born-Haber, Group 2/17, and redox',
    subjects: ['9701'],
    promptIds: ['chem-1', 'chem-2', 'chem-5', 'chem-6', 'chem-11', 'chem-12', 'chem-16'],
  },
  {
    id: 'pack-waves-quantum',
    label: 'Waves, Medical & Cosmology',
    description: '9702 optics, quantum, X-rays, PET, and astronomy',
    subjects: ['9702'],
    promptIds: ['phys-2', 'phys-3', 'phys-4', 'phys-10', 'phys-13', 'phys-14', 'phys-16'],
  },
  {
    id: 'pack-mechanics-fields',
    label: 'Mechanics, Thermal & Fields',
    description: '9702 forces, materials, ideal gases, orbits, and circuits',
    subjects: ['9702'],
    promptIds: ['phys-1', 'phys-5', 'phys-6', 'phys-7', 'phys-11', 'phys-12', 'phys-15'],
  },
  {
    id: 'pack-micro-econ',
    label: 'Micro, Labour & Structures',
    description: '9708 elasticity, monopoly, game theory, and labour',
    subjects: ['9708'],
    promptIds: ['econ-1', 'econ-2', 'econ-6', 'econ-7', 'econ-10', 'econ-11', 'econ-14'],
  },
  {
    id: 'pack-macro-econ',
    label: 'Macro, Money & Development',
    description: '9708 inflation, banking, BoP, multiplier, and growth',
    subjects: ['9708'],
    promptIds: ['econ-3', 'econ-8', 'econ-9', 'econ-12', 'econ-13', 'econ-15', 'econ-16'],
  },
  {
    id: 'pack-pure-maths',
    label: 'Pure Maths (P1 & P3)',
    description: '9709 functions, series, calculus, DEs, and integration',
    subjects: ['9709'],
    promptIds: ['maths-1', 'maths-5', 'maths-6', 'maths-11', 'maths-12', 'maths-13', 'maths-16'],
  },
  {
    id: 'pack-applied-maths',
    label: 'Stats & Mechanics (S1 & M1)',
    description: '9709 distributions, SUVAT, energy, momentum, and friction',
    subjects: ['9709'],
    promptIds: ['maths-3', 'maths-4', 'maths-10', 'maths-14', 'maths-15', 'maths-2', 'maths-7'],
  },
  {
    id: 'pack-a2-boss-rush',
    label: 'A2 Boss Rush (All Subjects)',
    description: 'High-difficulty synthesis across 9701, 9702, 9708 & 9709',
    subjects: ['9701', '9702', '9708', '9709'],
    promptIds: ['chem-12', 'phys-16', 'econ-13', 'maths-16', 'chem-13', 'phys-12', 'maths-12'],
  },
  {
    id: 'pack-foundations',
    label: 'AS Foundations Blitz',
    description: 'Core laws, tests, units, and identities across all 4 subjects',
    subjects: ['9701', '9702', '9708', '9709'],
    promptIds: ['chem-16', 'phys-15', 'econ-16', 'maths-13', 'chem-11', 'phys-11', 'maths-11'],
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
