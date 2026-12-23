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
    const systemPrompt = typeof body.systemPrompt === 'string' ? body.systemPrompt : '';
    const userInput = typeof body.userInput === 'string' ? body.userInput : '';
    const subjectCode = body.subjectCode;
    const toolTitle = body.toolTitle;

    if (!userInput.trim()) {
      return res.status(400).json({
        error: 'Please enter a question, formula, or topic to run this tool.',
        code: 'VALIDATION_ERROR',
      });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'Running AI micro-tools requires GEMINI_API_KEY in the server environment.',
        code: 'MISSING_KEY',
      });
    }

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      system_instruction: `${
        systemPrompt || 'You are a Cambridge International AS & A Level examiner.'
      }\nFormat cleanly with short numbered headings and crisp bullet points. No fluff. Keep total length concise and exam-focused.`,
      input: `Tool: ${String(toolTitle || 'CAIE Study Tool')}\nSubject: ${String(
        subjectCode || 'ALL'
      )}\n\nStudent Input:\n${userInput.trim()}`,
      store: false,
    });

    const output = interaction.output_text?.trim();
    if (!output) {
      return res.status(502).json({
        error: 'No output returned from the AI study tool.',
        code: 'EMPTY_RESPONSE',
      });
    }

    return res.status(200).json({ output });
  } catch (err) {
    return handleApiError(res, err);
  }
}
