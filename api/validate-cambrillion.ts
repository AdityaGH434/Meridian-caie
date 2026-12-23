import {
  MODEL_NAME,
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

  const client = getGeminiClient();
  if (!client) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured; using built-in syllabus dictionary only.',
      code: 'AI_NOT_CONFIGURED',
    });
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

  const systemInstruction = `You are a strict Cambridge International AS & A Level (${subjectCode}) chief examiner adjudicating Cambrillion (exact Krillion mechanics).
1. Verify strictly whether the student's answer is genuinely valid AND satisfies the exact prompt on the CAIE ${subjectCode} syllabus.
2. If INVALID, off-syllabus, vague, fictional, wrong-subject, or gibberish, return valid: false, recallPct: 100, score: 0.
3. If VALID, realistically estimate what percentage (0.1 to 99.0) of A-Level ${subjectCode} students would think of it in 25 seconds for THIS specific prompt.
4. Map that percentage strictly to the 10-100 rarity tier scale (NEVER default to 100 just because it might be unusual!):
   - 10-20: obvious first-thought revision guide examples (>65% recall)
   - 30-40: solid textbook concepts (38-65% recall)
   - 50-60: specific mechanisms/conditions/lesser-known laws (18-38% recall)
   - 70-80: deep A2 synthesis / top 5-18% recall
   - 90: examiner report territory (2-5% recall)
   - 100: hyper-specific syllabus footnote (<2% recall)
Return JSON only matching the schema.`;

  try {
    const interaction = await client.interactions.create({
      model: MODEL_NAME,
      store: false,
      system_instruction: systemInstruction,
      input: `Syllabus: CAIE ${subjectCode}\nPrompt: ${promptText}\nStudent answer: "${answer}"\n\nReturn JSON only.`,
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

    return res.status(200).json({
      verdict: {
        valid,
        canonical: String(parsed.canonical || answer).slice(0, 80),
        recallPct,
        score,
        note: String(parsed.note || '').slice(0, 200),
      },
    });
  } catch (err) {
    return handleApiError(res, err);
  }
}
