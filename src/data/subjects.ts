import type { SubjectMeta, SubjectCode } from '../types/caie';
import { CAIE_SYLLABUS, getSyllabusTopicById } from '../lib/caie-syllabus';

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
    topics: CAIE_SYLLABUS['9701'],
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
    topics: CAIE_SYLLABUS['9702'],
  },
  '9709': {
    code: '9709',
    name: 'Mathematics',
    shortName: 'Maths',
    examBoardCode: 'CAIE 9709',
    accentText: 'text-amber-600 dark:text-amber-400',
    accentBg: 'bg-amber-500/10',
    components: [
      'Paper 1 (Pure 1)',
      'Paper 2 (Pure 2)',
      'Paper 3 (Pure 3)',
      'Paper 4 (Mechanics)',
      'Paper 5 (Prob & Stats 1)',
      'Paper 6 (Prob & Stats 2)',
    ],
    topics: CAIE_SYLLABUS['9709'],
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
    topics: CAIE_SYLLABUS['9708'],
  },
};

export const SUBJECT_LIST: SubjectMeta[] = Object.values(SUBJECTS);

export function getTopicById(topicId: string) {
  return getSyllabusTopicById(topicId);
}
