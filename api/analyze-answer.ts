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
    const topicId = body.topicId;
    const paperCode = body.paperCode;
    const questionText = typeof body.questionText === 'string' ? body.questionText : '';
    const markSchemeText = typeof body.markSchemeText === 'string' ? body.markSchemeText : '';
    const studentAnswer = typeof body.studentAnswer === 'string' ? body.studentAnswer : '';
    const marksAvailable = body.marksAvailable;
    const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64 : '';
    const imageMimeType = typeof body.imageMimeType === 'string' ? body.imageMimeType : '';
    const examinerTraps = Array.isArray(body.examinerTraps)
      ? body.examinerTraps.map(String).slice(0, 6)
      : [];
    const requiredKeywords = Array.isArray(body.requiredKeywords)
      ? body.requiredKeywords.map(String).slice(0, 10)
      : [];

    if ((!questionText.trim() && !imageBase64) || (!studentAnswer.trim() && !imageBase64)) {
      return res.status(400).json({
        error:
          'Please provide either question text or attach a photo containing the question, and either a typed answer or a photo of your working.',
        code: 'VALIDATION_ERROR',
      });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error:
          'Live AI grading is unavailable because GEMINI_API_KEY is not configured in the server environment.',
        code: 'MISSING_KEY',
      });
    }

    const maxMarks = Math.max(1, Math.min(30, Number(marksAvailable) || 4));
    const promptText = [
      `Subject: CAIE ${String(subjectCode || '9701')}`,
      paperCode ? `Paper reference: ${String(paperCode)}` : '',
      topicId ? `Syllabus topic ID: ${String(topicId)}` : '',
      `Total marks available: ${maxMarks}`,
      '',
      questionText.trim()
        ? `Question:\n${questionText}`
        : 'Question: [The question is contained in the attached image. Please extract the question text and mark allocation from the image, and reconstruct the official Cambridge mark scheme.]',
      '',
      requiredKeywords.length
        ? `Mandatory Syllabus Keywords:\n- ${requiredKeywords.join('\n- ')}`
        : '',
      examinerTraps.length
        ? `Known Examiner Report Traps to Audit Strictly:\n- ${examinerTraps.join('\n- ')}`
        : '',
      subjectCode === '9708' && maxMarks === 8
        ? 'CAIE 9708 Paper 2 Section B allocation: 6 KAA + 2 Eval.'
        : subjectCode === '9708' && maxMarks === 12
          ? 'CAIE 9708 Paper 2 Section B allocation: 8 KAA + 4 Eval.'
          : '',
      markSchemeText
        ? `Official Mark Scheme Snippet:\n${markSchemeText}`
        : 'No mark scheme snippet provided. Apply strict Cambridge International AS & A Level examiner marking criteria (or derive it from the question in the image).',
      '',
      studentAnswer.trim()
        ? `Student Typed Answer:\n${studentAnswer}`
        : 'Student submitted handwritten working in the attached image. Transcribe and grade it carefully.',
    ]
      .filter(Boolean)
      .join('\n');

    const inputBlocks: Array<
      | { type: 'text'; text: string }
      | { type: 'image'; mime_type: string; data: string }
    > = [];

    if (imageBase64) {
      const cleanData = imageBase64.includes(',')
        ? imageBase64.split(',')[1]
        : imageBase64;
      const mime = imageMimeType.startsWith('image/') ? imageMimeType : 'image/jpeg';
      inputBlocks.push({
        type: 'image',
        mime_type: mime,
        data: cleanData,
      });
    }

    inputBlocks.push({ type: 'text', text: promptText });

    const interaction = await ai.interactions.create({
      model: MODEL_NAME,
      system_instruction:
        'You are a strict principal examiner for Cambridge International AS & A Level (CAIE 9701 Chemistry, 9702 Physics, 9709 Mathematics, 9708 Economics). Award exact M (Method), A (Accuracy), and B (Independent) marks. CRITICAL RULES: 1. NEVER describe background objects, desks, lighting, paper texture, or physical photo surroundings. If there is a subject mismatch or blurry photo, note it in one brief sentence and grade the math/science directly. 2. Format all math, calculus, and chemistry using clean Unicode subscripts and superscripts (e.g. cos³θ, S∞, H₂O, x², ΔH°, Kₚ) — NEVER use raw ASCII code like a*cos^3(theta) or S_infinity. Be concise, accurate, and rigorous. Return JSON strictly matching the schema.',
      input: inputBlocks,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            marksAwarded: { type: 'integer' },
            marksAvailable: { type: 'integer' },
            detectedTopicId: { type: 'string' },
            examinerSummary: { type: 'string' },
            markBreakdown: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  code: { type: 'string' },
                  awarded: { type: 'boolean' },
                  reason: { type: 'string' },
                },
                required: ['code', 'awarded', 'reason'],
              },
            },
            keywordAudit: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  term: { type: 'string' },
                  status: { type: 'string', enum: ['accepted', 'missing'] },
                  note: { type: 'string' },
                },
                required: ['term', 'status', 'note'],
              },
            },
            rejectionReason: { type: 'string' },
            modelAnswer: { type: 'string' },
          },
          required: [
            'marksAwarded',
            'marksAvailable',
            'detectedTopicId',
            'examinerSummary',
            'markBreakdown',
            'keywordAudit',
            'rejectionReason',
            'modelAnswer',
          ],
        },
      },
    });

    const rawJson = interaction.output_text?.trim();
    if (!rawJson) {
      return res.status(502).json({
        error: 'The AI examiner returned an empty response. Please try again.',
        code: 'EMPTY_RESPONSE',
      });
    }

    const parsed = JSON.parse(rawJson);
    return res.status(200).json({
      analysis: {
        ...parsed,
        detectedTopicId: parsed.detectedTopicId || String(topicId || `${subjectCode || '9701'}-1`),
        isSample: false,
      },
    });
  } catch (err) {
    return handleApiError(res, err);
  }
}
