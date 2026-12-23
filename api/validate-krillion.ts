import {
  MODEL_NAME,
  getGeminiClient,
  handleApiError,
  parseBody,
  type ServerlessRequest,
  type ServerlessResponse,
} from './_lib/gemini.ts';

interface GeminiKrillionVerdict {
  valid: boolean;
  canonical: string;
  rarityPct: number;
  note: string;
}

export default async function handler(
  req: ServerlessRequest,
  res: ServerlessResponse
) {
  if (req.method !== 'POST') {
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

  if (answer.length > 120) {
    return res.status(400).json({ error: 'Answer is too long. Enter a concise syllabus term.' });
  }

  const systemInstruction = `You are a strict Cambridge International AS & A Level (${subjectCode}) chief examiner adjudicating Cambrillion, a daily CAIE rarity game where lower percentage wins.
Judge whether the student's answer is genuinely valid AND explicitly on the CAIE ${subjectCode} syllabus for the given prompt.
If valid, estimate the realistic percentage (0.1 to 75.0) of A-Level ${subjectCode} students who would recall it in 10 seconds under exam pressure (lower = rarer = better).
Examples: textbook classics like KMnO4 / Newton / subsidy / chain rule = 35-55%. Specific solid syllabus items = 8-20%. Obscure but strictly syllabus-valid ions/particles/laws/identities = 0.2-4.5%.
Reject off-syllabus, fictional, wrong-subject, vague, or misspelled gibberish answers with valid: false and rarityPct: 100.
Respond with JSON only matching this exact schema:
{"valid": boolean, "canonical": string, "rarityPct": number, "note": string}`;

  const userMessage = `Syllabus: CAIE ${subjectCode}
Prompt: ${promptText}
Student answer: "${answer}"

Return JSON only.`;

  try {
    const interaction = await client.interactions.create({
      model: MODEL_NAME,
      store: false,
      system_instruction: systemInstruction,
      input: userMessage,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            valid: { type: 'boolean' },
            canonical: { type: 'string' },
            rarityPct: { type: 'number' },
            note: { type: 'string' },
          },
          required: ['valid', 'canonical', 'rarityPct', 'note'],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      return res.status(502).json({
        error: 'The AI examiner returned an empty response. Please try again.',
        code: 'EMPTY_RESPONSE',
      });
    }
    const parsed = JSON.parse(rawText) as GeminiKrillionVerdict;

    const valid = Boolean(parsed.valid);
    const rarityPct = valid
      ? Math.max(0.1, Math.min(75, Math.round(Number(parsed.rarityPct) * 10) / 10))
      : 100;

    return res.status(200).json({
      verdict: {
        valid,
        canonical: String(parsed.canonical || answer).slice(0, 80),
        rarityPct,
        note: String(parsed.note || '').slice(0, 220),
      },
    });
  } catch (err) {
    return handleApiError(res, err);
  }
}
