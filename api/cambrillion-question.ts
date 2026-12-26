import {
  MODEL_NAME,
  getGeminiClient,
  handleApiError,
  parseBody,
  type ServerlessRequest,
  type ServerlessResponse,
} from './_lib/gemini.ts';

interface GeneratedEntry {
  answer: string;
  aliases?: string[];
  score: number;
  note: string;
}

interface GeneratedPromptPayload {
  category: string;
  prompt: string;
  entries: GeneratedEntry[];
}

const VALID_SUBJECTS = new Set(['9701', '9702', '9708', '9709']);

function snapTier(score: number): 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100 {
  const rounded = Math.round(score / 10) * 10;
  return Math.max(10, Math.min(100, rounded)) as 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 100;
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
      error: 'GEMINI_API_KEY is not configured; falling back to curated prompt bank.',
      code: 'AI_NOT_CONFIGURED',
    });
  }

  const body = parseBody(req);
  const rawSubject = String(body.subjectCode ?? '9701').trim();
  const subjectCode = VALID_SUBJECTS.has(rawSubject) ? rawSubject : '9701';
  const topicHint = String(body.topicHint ?? '').trim().slice(0, 80);
  const seenPrompts = Array.isArray(body.seenPrompts)
    ? body.seenPrompts.map((s) => String(s).slice(0, 100)).slice(-12)
    : [];

  const subjectNames: Record<string, string> = {
    '9701': 'Cambridge International AS & A Level Chemistry (9701)',
    '9702': 'Cambridge International AS & A Level Physics (9702)',
    '9708': 'Cambridge International AS & A Level Economics (9708)',
    '9709': 'Cambridge International AS & A Level Mathematics (9709)',
  };

  const avoidBlock =
    seenPrompts.length > 0
      ? `\nAvoid repeating or closely paraphrasing these recent prompts:\n- ${seenPrompts.join('\n- ')}`
      : '';

  const systemInstruction = `You are a Cambridge International AS & A Level chief examiner crafting one brand-new, open-ended rare-answer game prompt for **Cambrillion** (exact Krillion mechanics).
Subject: ${subjectNames[subjectCode]}.
${topicHint ? `Focus sub-topic: ${topicHint}.` : 'Pick an authentic AS or A2 chapter not covered recently.'}${avoidBlock}

Rules:
1. Write ONE crisp, engaging open-ended prompt ("Name a...") with many valid short answers on the official CAIE ${subjectCode} syllabus.
2. Provide 18 to 24 strictly verified valid answers spanning the full calibrated rarity scale:
   - At least 3 obvious textbook answers scored 10 or 20.
   - Mid-tier mechanisms/equations/conditions scored 30, 40, 50, 60, 70, 80.
   - At least 2 Examiner Report gems scored 90.
   - At least 2 hyper-specific syllabus footnotes scored 100.
3. Keep each answer concise (1–4 words) and include helpful lowercase aliases where natural.
4. Keep each note to one punchy examiner sentence under 100 characters.
5. Return strict JSON only matching the schema.`;

  try {
    const interaction = await client.interactions.create({
      model: MODEL_NAME,
      store: false,
      system_instruction: systemInstruction,
      input: `Generate 1 fresh Cambrillion prompt for CAIE ${subjectCode} with calibrated rarity entries.`,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            category: { type: 'string' },
            prompt: { type: 'string' },
            entries: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  answer: { type: 'string' },
                  aliases: {
                    type: 'array',
                    items: { type: 'string' },
                  },
                  score: { type: 'number' },
                  note: { type: 'string' },
                },
                required: ['answer', 'score', 'note'],
              },
            },
          },
          required: ['category', 'prompt', 'entries'],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      return res.status(502).json({
        error: 'The AI generator returned an empty prompt.',
        code: 'EMPTY_RESPONSE',
      });
    }

    const parsed = JSON.parse(rawText) as GeneratedPromptPayload;
    const entries = (Array.isArray(parsed.entries) ? parsed.entries : [])
      .filter((e) => e && typeof e.answer === 'string' && e.answer.trim().length > 0)
      .slice(0, 32)
      .map((e) => ({
        answer: e.answer.trim().slice(0, 60),
        aliases: Array.isArray(e.aliases)
          ? e.aliases.map((a) => String(a).trim().toLowerCase()).filter(Boolean).slice(0, 5)
          : [],
        score: snapTier(Number(e.score) || 50),
        note: String(e.note || 'Verified CAIE syllabus entry.').trim().slice(0, 140),
      }));

    if (!parsed.prompt?.trim() || entries.length < 8) {
      return res.status(502).json({
        error: 'Generated prompt did not meet rarity depth criteria.',
        code: 'INVALID_PROMPT_PAYLOAD',
      });
    }

    // Ensure at least one common (<=20) and one 100-pt pull exist
    if (!entries.some((e) => e.score <= 20)) {
      entries[0].score = 10;
    }
    if (!entries.some((e) => e.score === 100)) {
      entries[entries.length - 1].score = 100;
    }

    return res.status(200).json({
      prompt: {
        id: `ai-${subjectCode}-${Date.now()}`,
        subject: subjectCode,
        category: String(parsed.category || 'Syllabus Synthesis').trim().slice(0, 48),
        prompt: parsed.prompt.trim().slice(0, 180),
        entries,
      },
    });
  } catch (err) {
    return handleApiError(res, err);
  }
}
