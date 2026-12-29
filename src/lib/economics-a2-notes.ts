import type { SyllabusSubtopicNote } from '../types/caie';
import { ECONOMICS_9708_A2_NOTES_MICRO } from './economics-a2-notes-micro';
import { ECONOMICS_9708_A2_NOTES_MACRO } from './economics-a2-notes-macro';

/**
 * Combined A2 Level Economics (9708) revision notes keyed by syllabus topic ID ('9708-7'..'9708-11').
 * Source: Cambridge International AS & A Level Economics (9708) 2026–2028 Syllabus (Version 2).
 * Strictly A2 Level only — zero AS topics (1–6) overwritten.
 */
export const ECONOMICS_9708_A2_NOTES: Record<string, SyllabusSubtopicNote[]> = {
  ...ECONOMICS_9708_A2_NOTES_MICRO,
  ...ECONOMICS_9708_A2_NOTES_MACRO,
};
