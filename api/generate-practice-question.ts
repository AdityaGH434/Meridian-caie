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
    const subjectCode = typeof body.subjectCode === 'string' ? body.subjectCode.trim() : '';
    const topicCode = typeof body.topicCode === 'string' ? body.topicCode.trim() : '';
    const topicTitle = typeof body.topicTitle === 'string' ? body.topicTitle.trim() : '';
    const level = typeof body.level === 'string' ? body.level.trim() : 'AS';
    const paperComponents = Array.isArray(body.paperComponents)
      ? body.paperComponents.map(String)
      : [];
    const keySubtopics = Array.isArray(body.keySubtopics)
      ? body.keySubtopics.map(String)
      : [];
    const examinerTraps = Array.isArray(body.examinerTraps)
      ? body.examinerTraps.map(String)
      : [];
    const requiredKeywords = Array.isArray(body.requiredKeywords)
      ? body.requiredKeywords.map(String)
      : [];

    if (!subjectCode || !topicCode || !topicTitle) {
      return res.status(400).json({
        error: 'Missing required syllabus topic details (subjectCode, topicCode, topicTitle).',
        code: 'VALIDATION_ERROR',
      });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error:
          'Live AI practice question generation requires GEMINI_API_KEY in the server environment.',
        code: 'MISSING_KEY',
      });
    }

    const econRubricNote =
      subjectCode === '9708'
        ? level === 'AS'
          ? 'Use authentic CAIE 9708 Paper 2 Section B essay allocation (either 8 marks = 6 KAA + 2 Eval, or 12 marks = 8 KAA + 4 Eval) and require ceteris paribus, short-run vs long-run, and elasticity caveats.'
          : 'Use authentic CAIE 9708 Paper 4 essay evaluation criteria with explicit theoretical diagrams/assumptions and balanced AO3 judgment.'
        : 'Award strict M (Method), A (Accuracy), and B (Independent) marks aligned with real Cambridge mark schemes.';

    const prompt = [
      `Generate ONE realistic, exam-grade Cambridge International AS & A Level question strictly on this syllabus chapter:`,
      `Subject: CAIE ${subjectCode}`,
      `Syllabus Chapter: ${topicCode} ${topicTitle} (${level} Level)`,
      paperComponents.length ? `Paper Components: ${paperComponents.join(', ')}` : '',
      keySubtopics.length ? `Key Sub-topics:\n- ${keySubtopics.join('\n- ')}` : '',
      requiredKeywords.length
        ? `Mandatory Examiner Keywords to test:\n- ${requiredKeywords.join('\n- ')}`
        : '',
      examinerTraps.length
        ? `Common Examiner Report Traps to intentionally test:\n- ${examinerTraps.join('\n- ')}`
        : '',
      '',
      econRubricNote,
      'Keep the question concise, self-contained (no missing diagrams required), and mathematically/chemically accurate.',
    ]
      .filter(Boolean)
      .join('\n');

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      system_instruction:
        'You are a Principal Examiner writing original past-paper questions for Cambridge International AS & A Level (9701 Chemistry, 9702 Physics, 9708 Economics, 9709 Mathematics). Every question must mirror official CAIE command words, mark allocations, and examiner report traps. Return JSON only matching the schema.',
      input: prompt,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            paperRef: { type: 'string' },
            marksAvailable: { type: 'integer' },
            questionText: { type: 'string' },
            markSchemeText: { type: 'string' },
            examinerTrapFocus: { type: 'string' },
            commandWord: { type: 'string' },
          },
          required: [
            'paperRef',
            'marksAvailable',
            'questionText',
            'markSchemeText',
            'examinerTrapFocus',
            'commandWord',
          ],
        },
      },
    });

    const rawJson = interaction.output_text?.trim();
    if (!rawJson) {
      return res.status(502).json({
        error: 'The AI examiner returned an empty practice question. Please try again.',
        code: 'EMPTY_RESPONSE',
      });
    }

    const parsed = JSON.parse(rawJson);
    return res.status(200).json({
      question: {
        paperRef: String(parsed.paperRef || `CAIE ${subjectCode} · Topic ${topicCode}`),
        marksAvailable: Math.max(1, Math.min(20, Number(parsed.marksAvailable) || 4)),
        questionText: String(parsed.questionText || ''),
        markSchemeText: String(parsed.markSchemeText || ''),
        examinerTrapFocus: String(parsed.examinerTrapFocus || ''),
        commandWord: String(parsed.commandWord || 'Explain'),
      },
    });
  } catch (err) {
    return handleApiError(res, err);
  }
}
