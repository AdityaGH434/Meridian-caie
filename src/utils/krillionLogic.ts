import type { SubjectCode } from '../types/caie';
import type {
  KrillionAnswerEntry,
  KrillionPrompt,
  KrillionRoundOutcome,
  KrillionTier,
} from '../types/krillion';

export const KRILLION_PENALTY_POINTS = 100;

export function normalizeKrillionText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/²/g, '2')
    .replace(/³/g, '3')
    .replace(/⁴/g, '4')
    .replace(/⁺/g, '+')
    .replace(/⁻/g, '-')
    .replace(/′/g, "'")
    .replace(/’/g, "'")
    .replace(/–|—/g, '-')
    .replace(/[^a-z0-9+\-*/=^()'[\]\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripLoosePunct(str: string): string {
  return str.replace(/[\s\-()[\]]+/g, '').toLowerCase();
}

export function matchLocalKrillionAnswer(
  rawInput: string,
  pool: KrillionAnswerEntry[],
  allowedCategories?: string[]
): KrillionAnswerEntry | null {
  const cleaned = normalizeKrillionText(rawInput);
  if (cleaned.length < 1) return null;
  const compact = stripLoosePunct(cleaned);

  const candidates = allowedCategories?.length
    ? pool.filter((entry) => allowedCategories.includes(entry.category))
    : pool;

  // Pass 1: exact canonical or alias match (normalised or compact formula match)
  for (const entry of candidates) {
    const terms = [entry.canonical, ...(entry.aliases ?? [])];
    for (const term of terms) {
      const normTerm = normalizeKrillionText(term);
      if (cleaned === normTerm || (compact.length >= 2 && compact === stripLoosePunct(normTerm))) {
        return entry;
      }
    }
  }

  // Pass 2: safe multi-character containment match (avoids matching tiny 1-char symbols like 'n' or 's')
  if (cleaned.length >= 4) {
    let bestMatch: KrillionAnswerEntry | null = null;
    let bestLen = 0;

    for (const entry of candidates) {
      const terms = [entry.canonical, ...(entry.aliases ?? [])];
      for (const term of terms) {
        const normTerm = normalizeKrillionText(term);
        if (normTerm.length < 4) continue;
        // Require whole-phrase match to avoid false positives like "not a newton" -> reject negatives
        if (/^(not|no|fake|wrong)\b/.test(cleaned)) continue;
        if (cleaned.includes(normTerm) && normTerm.length > bestLen) {
          bestMatch = entry;
          bestLen = normTerm.length;
        }
      }
    }
    if (bestMatch) return bestMatch;
  }

  return null;
}

export function classifyRarityTier(
  rarityPct: number,
  valid: boolean
): { tier: KrillionTier; label: string; badge: string } {
  if (!valid) {
    return { tier: 'rejected', label: 'Examiner Rejected', badge: '🟥' };
  }
  if (rarityPct < 2) {
    return { tier: 'krillion', label: 'CAMBRILLION HIT!', badge: '💎' };
  }
  if (rarityPct < 5) {
    return { tier: 'ultra', label: 'ULTRA RARE!', badge: '💎' };
  }
  if (rarityPct < 15) {
    return { tier: 'rare', label: 'RARE PICK', badge: '🟩' };
  }
  if (rarityPct < 35) {
    return { tier: 'common', label: 'COMMON', badge: '🟨' };
  }
  return { tier: 'textbook', label: 'TEXTBOOK OBVIOUS', badge: '🟧' };
}

export function getDailySeedDate(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function pickDailyKrillionPrompts(
  allPrompts: KrillionPrompt[],
  activeSubject: SubjectCode,
  includeAllSubjects: boolean,
  seedStr: string = getDailySeedDate()
): KrillionPrompt[] {
  if (!includeAllSubjects) {
    const subjectPrompts = allPrompts.filter((p) => p.subject === activeSubject);
    return subjectPrompts.slice(0, 3);
  }
  // Pick 3 distinct subjects deterministically for the daily mixed seed
  const subjects: SubjectCode[] = ['9701', '9702', '9708', '9709'];
  const offset = hashSeed(seedStr) % subjects.length;
  const picked: KrillionPrompt[] = [];
  for (let i = 0; i < 3; i++) {
    const code = subjects[(offset + i) % subjects.length];
    const first = allPrompts.find((p) => p.subject === code);
    if (first) picked.push(first);
  }
  return picked;
}

export function getUltraRareSuggestions(
  pool: KrillionAnswerEntry[],
  allowedCategories?: string[],
  count: number = 3
): KrillionAnswerEntry[] {
  const candidates = allowedCategories?.length
    ? pool.filter((entry) => allowedCategories.includes(entry.category))
    : pool;
  return [...candidates]
    .sort((a, b) => a.rarityPct - b.rarityPct || a.canonical.localeCompare(b.canonical))
    .slice(0, count);
}

export function computeKrillionTotal(rounds: KrillionRoundOutcome[]): number {
  const sum = rounds.reduce((acc, r) => acc + r.rarityPct, 0);
  return Math.round(sum * 10) / 10;
}

export function formatRarityPct(val: number): string {
  const rounded = Math.round(val * 10) / 10;
  return Number.isInteger(rounded) ? `${rounded}%` : `${rounded.toFixed(1)}%`;
}

export function buildKrillionShareText(params: {
  scopeLabel: string;
  dateLabel: string;
  rounds: KrillionRoundOutcome[];
  totalScore: number;
}): string {
  const line = params.rounds
    .map((r) => `${r.badge} ${formatRarityPct(r.rarityPct)}`)
    .join(' | ');
  return [
    `Cambrillion — Daily CAIE Rarity Challenge (${params.scopeLabel} · ${params.dateLabel})`,
    `${line} — Total: ${formatRarityPct(params.totalScore)}`,
    `Lower % wins · #Cambrillion`,
  ].join('\n');
}
