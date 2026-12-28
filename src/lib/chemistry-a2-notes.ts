import type { SyllabusSubtopicNote } from '../types/caie';
import { CHEMISTRY_9701_A2_NOTES_PHYS_INORG } from './chemistry-a2-notes-phys-inorg';
import { CHEMISTRY_9701_A2_NOTES_ORG_ANALYSIS } from './chemistry-a2-notes-org-analysis';

/**
 * Combined A2 Level revision notes for Cambridge International A Level Chemistry (9701),
 * strictly covering Topics 23–37 of the official 2025–2027 syllabus (Version 2).
 */
export const CHEMISTRY_9701_A2_NOTES: Record<string, SyllabusSubtopicNote[]> = {
  ...CHEMISTRY_9701_A2_NOTES_PHYS_INORG,
  ...CHEMISTRY_9701_A2_NOTES_ORG_ANALYSIS,
};
