import type { SubjectCode } from './caie';

export interface KrillionAnswerEntry {
  canonical: string;
  aliases?: string[];
  rarityPct: number; // Lower = rarer = better (0.1 to 75)
  category: string;
  note: string;
}

export interface KrillionPrompt {
  id: string;
  subject: SubjectCode;
  title: string;
  prompt: string;
  hint: string;
  poolTags: string[]; // Categories matched from subject's dictionary
}

export type KrillionTier =
  | 'krillion'
  | 'ultra'
  | 'rare'
  | 'common'
  | 'textbook'
  | 'rejected';

export interface KrillionRoundOutcome {
  roundNumber: number;
  promptId: string;
  promptTitle: string;
  subject: SubjectCode;
  rawInput: string;
  matchedCanonical: string | null;
  valid: boolean;
  rarityPct: number; // 100 when rejected
  tier: KrillionTier;
  tierLabel: string;
  badge: string;
  note: string;
  source: 'local' | 'ai' | 'rejected';
  suggestions: KrillionAnswerEntry[];
}
