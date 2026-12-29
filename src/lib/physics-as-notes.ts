import type { SyllabusSubtopicNote } from '../types/caie';
import { PHYSICS_9702_AS_NOTES_MECHANICS } from './physics-as-notes-mechanics';
import { PHYSICS_9702_AS_NOTES_WAVES_ELEC_PARTICLE } from './physics-as-notes-waves-elec-particle';

/**
 * Combined AS Level Physics (9702) revision notes keyed by syllabus topic ID ('9702-1'..'9702-11').
 * Source: Cambridge International AS & A Level Physics (9702) 2025–2027 Syllabus (Version 2).
 * Strictly AS Level only — zero A2 topics (12–25) included.
 */
export const PHYSICS_9702_AS_NOTES: Record<string, SyllabusSubtopicNote[]> = {
  ...PHYSICS_9702_AS_NOTES_MECHANICS,
  ...PHYSICS_9702_AS_NOTES_WAVES_ELEC_PARTICLE,
};
