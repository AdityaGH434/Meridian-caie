import type { SyllabusSubtopicNote } from '../types/caie';
import { MATHS_9709_AS_NOTES_PURE1 } from './maths-as-notes-pure1';
import { MATHS_9709_AS_NOTES_STATS1 } from './maths-as-notes-stats1';

/**
 * Combined AS Level Mathematics (9709) revision notes keyed by syllabus topic ID:
 * - Paper 1 (Pure Mathematics 1): '9709-1.1'..'9709-1.8'
 * - Paper 5 (Probability & Statistics 1): '9709-5.1'..'9709-5.5'
 * Source: Cambridge International AS & A Level Mathematics (9709) 2026–2027 Syllabus (Version 5).
 * Strictly Pure 1 & Prob/Stats 1 — zero Pure 2/3, Mechanics, or Stats 2 topics included.
 */
export const MATHS_9709_AS_NOTES: Record<string, SyllabusSubtopicNote[]> = {
  ...MATHS_9709_AS_NOTES_PURE1,
  ...MATHS_9709_AS_NOTES_STATS1,
};
