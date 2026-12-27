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
    const rawSubject = typeof body.subjectCode === 'string' ? body.subjectCode.trim() : '';
    const subjectCode = ['9701', '9702', '9708', '9709'].includes(rawSubject) ? rawSubject : '';
    const topicId = typeof body.topicId === 'string' ? body.topicId.trim() : '';
    const paperCode = typeof body.paperCode === 'string' ? body.paperCode.trim() : '';
    const questionText = typeof body.questionText === 'string' ? body.questionText : '';
    const markSchemeText = typeof body.markSchemeText === 'string' ? body.markSchemeText : '';
    const studentAnswer = typeof body.studentAnswer === 'string' ? body.studentAnswer : '';
    const rawMarks = Number(body.marksAvailable);
    const hasExplicitMarks = Number.isFinite(rawMarks) && rawMarks >= 1 && rawMarks <= 30;
    const explicitMarks = hasExplicitMarks ? Math.round(rawMarks) : null;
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

    const promptText = [
      subjectCode
        ? `Subject hint (override if image/text clearly belongs to another CAIE subject): CAIE ${subjectCode}`
        : 'Subject: Auto-detect from the uploaded image or question text (one of CAIE 9701 Chemistry, 9702 Physics, 9708 Economics, or 9709 Mathematics).',
      paperCode ? `Paper reference: ${paperCode}` : '',
      topicId ? `Syllabus topic hint: ${topicId}` : 'Syllabus chapter: Auto-detect the closest official CAIE syllabus chapter number and title.',
      explicitMarks != null
        ? `Total marks available: ${explicitMarks}`
        : 'Total marks available: Auto-detect from any [Total: N] or bracketed [k] marks shown in the image/question text (or infer the standard CAIE mark total if omitted).',
      '',
      questionText.trim()
        ? `Question:\n${questionText}`
        : 'Question: [The question is contained in the attached image. Extract the question text and mark allocation directly from the image, and reconstruct the official Cambridge mark scheme.]',
      '',
      requiredKeywords.length
        ? `Mandatory Syllabus Keywords:\n- ${requiredKeywords.join('\n- ')}`
        : '',
      examinerTraps.length
        ? `Known Examiner Report Traps to Audit Strictly:\n- ${examinerTraps.join('\n- ')}`
        : '',
      'If the detected subject is 9708 Economics Paper 2 Section B: use 6 KAA + 2 Eval for 8 marks, or 8 KAA + 4 Eval for 12 marks.',
      markSchemeText
        ? `Official Mark Scheme Snippet:\n${markSchemeText}`
        : 'No mark scheme snippet provided. Apply strict Cambridge International AS & A Level examiner marking criteria derived from the question.',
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
        'You are a strict principal examiner for Cambridge International AS & A Level (CAIE 9701 Chemistry, 9702 Physics, 9709 Mathematics, 9708 Economics). Automatically identify the subject code (9701, 9702, 9708, or 9709), exact syllabus chapter (e.g. detectedChapter: "13 Introduction to AS Level organic chemistry", detectedTopicId: "9701-13"), and total marks available directly from the question text or image. Award exact M (Method), A (Accuracy), and B (Independent) marks. CRITICAL RULES: 1. NEVER describe background objects, desks, lighting, paper texture, or physical photo surroundings. If there is a blurry photo or minor mismatch, note it in one brief sentence and grade the math/science/economics directly. 2. Format all math, calculus, and chemistry using clean Unicode subscripts and superscripts (e.g. cos³θ, S∞, H₂O, x², ΔH°, Kₚ) — NEVER use raw ASCII code like a*cos^3(theta) or S_infinity. Be concise, accurate, and rigorous. Return JSON strictly matching the schema.',
      input: inputBlocks,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            detectedSubjectCode: {
              type: 'string',
              enum: ['9701', '9702', '9708', '9709'],
            },
            detectedTopicId: { type: 'string' },
            detectedChapter: { type: 'string' },
            marksAwarded: { type: 'integer' },
            marksAvailable: { type: 'integer' },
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
            'detectedSubjectCode',
            'detectedTopicId',
            'detectedChapter',
            'marksAwarded',
            'marksAvailable',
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
    const validSubject = ['9701', '9702', '9708', '9709'].includes(parsed.detectedSubjectCode)
      ? parsed.detectedSubjectCode
      : subjectCode || undefined;

    return res.status(200).json({
      analysis: {
        ...parsed,
        detectedSubjectCode: validSubject,
        detectedTopicId: parsed.detectedTopicId || topicId || '',
        detectedChapter: typeof parsed.detectedChapter === 'string' ? parsed.detectedChapter.trim() : '',
        marksAvailable:
          Number.isFinite(Number(parsed.marksAvailable)) && Number(parsed.marksAvailable) > 0
            ? Number(parsed.marksAvailable)
            : explicitMarks ?? 0,
        isSample: false,
      },
    });
  } catch (err) {
    return handleApiError(res, err);
  }
}
