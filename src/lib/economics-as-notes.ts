import type { SyllabusSubtopicNote } from '../types/caie';
import { ECONOMICS_9708_AS_NOTES_MICRO } from './economics-as-notes-micro';
import { ECONOMICS_9708_AS_NOTES_MACRO } from './economics-as-notes-macro';

/**
 * Combined AS Level Economics (9708) revision notes keyed by syllabus topic ID ('9708-1'..'9708-6').
 * Source: Cambridge International AS & A Level Economics (9708) 2026–2028 Syllabus (Version 2).
 * Strictly AS Level only — zero A2 topics (7–11) included.
 */
export const ECONOMICS_9708_AS_NOTES: Record<string, SyllabusSubtopicNote[]> = {
  ...ECONOMICS_9708_AS_NOTES_MICRO,
  ...ECONOMICS_9708_AS_NOTES_MACRO,
};
