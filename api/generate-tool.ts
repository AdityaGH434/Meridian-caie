import {
  MODEL_NAME,
  getGeminiClient,
  handleApiError,
  parseBody,
  type ServerlessRequest,
  type ServerlessResponse,
} from './_lib/gemini.ts';

export default async function handler(
  req: ServerlessRequest,
  res: ServerlessResponse
) {
  if (req.method && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = parseBody(req);
    const subjectCode = body.subjectCode;
    const toolIdea = typeof body.toolIdea === 'string' ? body.toolIdea : '';

    if (toolIdea.trim().length < 6) {
      return res.status(400).json({
        error: 'Please describe the study tool you want to create (at least a short sentence).',
        code: 'VALIDATION_ERROR',
      });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'Custom AI tool generation requires GEMINI_API_KEY in the server environment.',
        code: 'MISSING_KEY',
      });
    }

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      system_instruction:
        'You design concise, high-utility micro-tools for Cambridge International AS & A Level students. Given a student request, produce a clean tool specification with a sharp title, short 1-2 sentence description, helpful inputPlaceholder, samplePrompt, and a strict CAIE examiner systemPrompt.',
      input: `Subject: ${String(subjectCode || 'ALL')}\nStudent tool idea: ${toolIdea.trim()}`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            description: { type: 'string' },
            inputPlaceholder: { type: 'string' },
            samplePrompt: { type: 'string' },
            systemPrompt: { type: 'string' },
          },
          required: ['title', 'description', 'inputPlaceholder', 'samplePrompt', 'systemPrompt'],
        },
      },
    });

    const rawJson = interaction.output_text?.trim();
    if (!rawJson) {
      return res.status(502).json({
        error: 'AI returned an empty tool specification.',
        code: 'EMPTY_RESPONSE',
      });
    }

    const spec = JSON.parse(rawJson);
    return res.status(200).json({ tool: spec });
  } catch (err) {
    return handleApiError(res, err);
  }
}
