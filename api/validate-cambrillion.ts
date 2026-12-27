import {
  getGeminiClient,
  handleApiError,
  parseBody,
  type ServerlessRequest,
  type ServerlessResponse,
} from './_lib/gemini.ts';

interface GeminiCambrillionVerdict {
  valid: boolean;
  canonical: string;
  recallPct: number;
  score: number;
  note: string;
}

interface CachedServerVerdict {
  valid: boolean;
  canonical: string;
  recallPct: number;
  score: number;
  note: string;
}

const VALIDATOR_MODEL = 'gemini-3.5-flash-lite';
const SERVER_CACHE_MAX = 1500;
const serverVerdictCache = new Map<string, CachedServerVerdict>();

function normalizeCacheToken(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildCacheKey(subjectCode: string, promptText: string, answer: string): string {
  return `${subjectCode.trim()}::${normalizeCacheToken(promptText)}::${normalizeCacheToken(answer)}`;
}

function snapScore(score: number, recallPct: number): number {
  const fromPct = (pct: number): number => {
    if (pct < 2) return 100;
    if (pct < 5) return 90;
    if (pct < 10) return 80;
    if (pct < 18) return 70;
    if (pct < 28) return 60;
    if (pct < 38) return 50;
    if (pct < 50) return 40;
    if (pct < 65) return 30;
    if (pct < 80) return 20;
    return 10;
  };
  if (Number.isFinite(recallPct) && recallPct > 0) {
    return fromPct(Math.max(0.1, Math.min(100, recallPct)));
  }
  const rounded = Math.round(score / 10) * 10;
  return Math.max(10, Math.min(100, rounded));
}

export default async function handler(
  req: ServerlessRequest,
  res: ServerlessResponse
) {
  if (req.method && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = parseBody(req);
  const subjectCode = String(body.subjectCode ?? '').trim();
  const promptText = String(body.promptText ?? '').trim();
  const answer = String(body.answer ?? '').trim();

  if (!subjectCode || !promptText || !answer) {
    return res.status(400).json({ error: 'Missing required fields: subjectCode, promptText, answer' });
  }
  if (answer.length > 100) {
    return res.status(400).json({ error: 'Answer is too long. Enter a concise syllabus term.' });
  }

  // Deterministic server-side cache check so the same unlisted answer always yields the same score
  const cacheKey = buildCacheKey(subjectCode, promptText, answer);
  const cached = serverVerdictCache.get(cacheKey);
  if (cached) {
    return res.status(200).json({ verdict: cached, cached: true });
  }

  const client = getGeminiClient();
  if (!client) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured; using built-in syllabus dictionary only.',
      code: 'AI_NOT_CONFIGURED',
    });
  }

  const systemInstruction = `You are a strict Cambridge International AS Level (${subjectCode}) chief examiner adjudicating Cambrillion, an original Meridian CAIE rarity game where rarer valid syllabus answers earn higher scores (10–100).
1. Verify strictly whether the student's answer is genuinely valid AND satisfies the exact prompt on the CAIE ${subjectCode} AS syllabus.
2. SPELLING RULE: Accept minor harmless spelling slips (e.g. "amonia" -> "ammonia", "hyrdogen" -> "hydrogen", British/US variants like "sulphur"/"sulfur"). STRICTLY REJECT any spelling difference that changes scientific, chemical, or mathematical meaning (e.g. ethane vs ethene vs ethyne, nitrate vs nitrite, sulfate vs sulfite, alkane vs alkene, amine vs amide, anode vs cathode, fission vs fusion, reflection vs refraction, proton vs photon, deflation vs disinflation).
3. If INVALID, off-syllabus, vague, fictional, wrong-subject, gibberish, or a meaning-changing wrong term, return valid: false, recallPct: 100, score: 0.
4. If VALID, realistically estimate what percentage (0.1 to 99.0) of AS ${subjectCode} students would think of it in 25 seconds for THIS specific prompt.
5. Map that percentage strictly to the 10–100 Meridian rarity scale (be conservative and consistent):
   - 10–30: common textbook answers (>38% recall)
   - 40–60: solid mid-tier syllabus concepts (18–38% recall)
   - 70–80: specific deeper AS syllabus pulls (5–18% recall)
   - 90: rare syllabus detail (2–5% recall)
   - 100: exceptionally rare yet strictly valid AS pull (<2% recall)
Return JSON only matching the schema.`;

  try {
    const interaction = await client.interactions.create({
      model: VALIDATOR_MODEL,
      store: false,
      system_instruction: systemInstruction,
      generation_config: {
        temperature: 0,
        seed: 42,
      },
      input: `Syllabus: CAIE ${subjectCode} AS Level\nPrompt: ${promptText}\nStudent answer: "${answer}"\n\nReturn JSON only.`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            valid: { type: 'boolean' },
            canonical: { type: 'string' },
            recallPct: { type: 'number' },
            score: { type: 'number' },
            note: { type: 'string' },
          },
          required: ['valid', 'canonical', 'recallPct', 'score', 'note'],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      return res.status(502).json({
        error: 'The AI examiner returned an empty response.',
        code: 'EMPTY_RESPONSE',
      });
    }

    const parsed = JSON.parse(rawText) as GeminiCambrillionVerdict;
    const valid = Boolean(parsed.valid);
    const recallPct = Math.max(0.1, Math.min(100, Number(parsed.recallPct) || 50));
    const score = valid ? snapScore(Number(parsed.score), recallPct) : 0;

    const verdict: CachedServerVerdict = {
      valid,
      canonical: String(parsed.canonical || answer).slice(0, 80),
      recallPct,
      score,
      note: String(parsed.note || '').slice(0, 200),
    };

    if (serverVerdictCache.size >= SERVER_CACHE_MAX) {
      const firstKey = serverVerdictCache.keys().next().value;
      if (firstKey) serverVerdictCache.delete(firstKey);
    }
    serverVerdictCache.set(cacheKey, verdict);

    return res.status(200).json({ verdict, cached: false });
  } catch (err) {
    return handleApiError(res, err);
  }
}
