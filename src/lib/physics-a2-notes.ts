import type { SyllabusSubtopicNote } from '../types/caie';
import { PHYSICS_9702_A2_NOTES_FIELDS_THERMAL } from './physics-a2-notes-fields-thermal';
import { PHYSICS_9702_A2_NOTES_EM_MODERN_ASTRO } from './physics-a2-notes-em-modern-astro';

/**
 * Combined A2 Level Physics (9702) revision notes keyed by syllabus topic ID ('9702-12'..'9702-25').
 * Source: Cambridge International AS & A Level Physics (9702) 2025–2027 Syllabus (Version 2).
 * Strictly A2 Level only — zero AS topics (1–11) included or overwritten.
 */
export const PHYSICS_9702_A2_NOTES: Record<string, SyllabusSubtopicNote[]> = {
  ...PHYSICS_9702_A2_NOTES_FIELDS_THERMAL,
  ...PHYSICS_9702_A2_NOTES_EM_MODERN_ASTRO,
};
