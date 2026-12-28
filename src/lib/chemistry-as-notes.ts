import type { SyllabusSubtopicNote } from '../types/caie';
import { CHEMISTRY_9701_AS_NOTES_PHYS_INORG } from './chemistry-as-notes-phys-inorg';
import { CHEMISTRY_9701_AS_NOTES_ORG_ANALYSIS } from './chemistry-as-notes-org-analysis';

/**
 * Combined AS Level Chemistry (9701) revision notes keyed by syllabus topic ID ('9701-1'..'9701-22').
 * Source: Cambridge International AS & A Level Chemistry (9701) 2025–2027 Syllabus (Version 2).
 */
export const CHEMISTRY_9701_AS_NOTES: Record<string, SyllabusSubtopicNote[]> = {
  ...CHEMISTRY_9701_AS_NOTES_PHYS_INORG,
  ...CHEMISTRY_9701_AS_NOTES_ORG_ANALYSIS,
};
