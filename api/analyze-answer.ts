import {
  getGeminiClient,
  handleApiError,
  parseBody,
  type ServerlessRequest,
  type ServerlessResponse,
} from './_lib/gemini.ts';

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

// Compressed 1280px JPEG images are typically 80–400 KB; cap decoded payload strictly at 4 MB per image
const MAX_IMAGE_DECODED_BYTES = 4 * 1024 * 1024;
const BASE64_PATTERN = /^[A-Za-z0-9+/]+={0,2}$/;

interface ValidatedImage {
  mimeType: string;
  base64Data: string;
}

function validateAndParseImage(
  rawInput: unknown,
  declaredMime: unknown,
  fieldLabel: string
): { image: ValidatedImage | null; error?: string; status?: number } {
  if (rawInput == null || rawInput === '') {
    return { image: null };
  }
  if (typeof rawInput !== 'string') {
    return { image: null, error: `${fieldLabel} must be a valid image string.`, status: 400 };
  }

  let dataPart = rawInput.trim();
  let detectedMime = typeof declaredMime === 'string' ? declaredMime.trim().toLowerCase() : '';

  if (dataPart.startsWith('data:')) {
    const match = /^data:([^;,]+);base64,([\s\S]*)$/i.exec(dataPart);
    if (!match) {
      return {
        image: null,
        error: `${fieldLabel} has an invalid data URL format.`,
        status: 400,
      };
    }
    const urlMime = match[1].trim().toLowerCase();
    if (!ALLOWED_IMAGE_MIME_TYPES.has(urlMime)) {
      return {
        image: null,
        error: `${fieldLabel} must be a JPEG, PNG, WEBP, or GIF image.`,
        status: 400,
      };
    }
    if (detectedMime && detectedMime !== urlMime) {
      return {
        image: null,
        error: `${fieldLabel} MIME type does not match its image data.`,
        status: 400,
      };
    }
    detectedMime = urlMime;
    dataPart = match[2];
  } else if (!detectedMime) {
    detectedMime = 'image/jpeg';
  }

  if (!ALLOWED_IMAGE_MIME_TYPES.has(detectedMime)) {
    return {
      image: null,
      error: `${fieldLabel} must be a JPEG, PNG, WEBP, or GIF image.`,
      status: 400,
    };
  }

  const normalized = dataPart.replace(/\s+/g, '');
  if (!normalized || !BASE64_PATTERN.test(normalized)) {
    return {
      image: null,
      error: `${fieldLabel} contains invalid base64 image data.`,
      status: 400,
    };
  }

  const paddingBytes = normalized.endsWith('==') ? 2 : normalized.endsWith('=') ? 1 : 0;
  const decodedBytes = Math.floor((normalized.length * 3) / 4) - paddingBytes;
  if (decodedBytes <= 0 || decodedBytes > MAX_IMAGE_DECODED_BYTES) {
    return {
      image: null,
      error: `${fieldLabel} exceeds the 4 MB compressed upload limit.`,
      status: 413,
    };
  }

  return {
    image: {
      mimeType: detectedMime,
      base64Data: normalized,
    },
  };
}

function parseMarkSchemeImageField(raw: unknown): {
  image: ValidatedImage | null;
  error?: string;
  status?: number;
} {
  if (raw == null) return { image: null };
  if (typeof raw !== 'object' || Array.isArray(raw)) {
    return {
      image: null,
      error: 'Mark-scheme image payload must be an object with image data.',
      status: 400,
    };
  }
  const obj = raw as Record<string, unknown>;
  const rawData = obj.base64 ?? obj.dataUrl;
  const declaredMime = obj.mimeType;
  return validateAndParseImage(rawData, declaredMime, 'Mark-scheme image');
}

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
    const examinerTraps = Array.isArray(body.examinerTraps)
      ? body.examinerTraps.map(String).slice(0, 6)
      : [];
    const requiredKeywords = Array.isArray(body.requiredKeywords)
      ? body.requiredKeywords.map(String).slice(0, 10)
      : [];

    const studentImgResult = validateAndParseImage(
      body.imageBase64,
      body.imageMimeType,
      'Student image'
    );
    if (studentImgResult.error) {
      return res.status(studentImgResult.status ?? 400).json({
        error: studentImgResult.error,
        code: 'INVALID_IMAGE',
      });
    }

    const msImgResult = parseMarkSchemeImageField(body.markSchemeImage);
    if (msImgResult.error) {
      return res.status(msImgResult.status ?? 400).json({
        error: msImgResult.error,
        code: 'INVALID_MS_IMAGE',
      });
    }

    const studentImage = studentImgResult.image;
    const markSchemeImage = msImgResult.image;

    if ((!questionText.trim() && !studentImage) || (!studentAnswer.trim() && !studentImage)) {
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

    const hasMsText = Boolean(markSchemeText.trim());
    const msInstruction =
      markSchemeImage && hasMsText
        ? `AUTHORITATIVE MARK SCHEME (BOTH provided — treat BOTH as authoritative):\n1. An official/custom mark scheme image is attached above.\n2. Official Mark Scheme Text Snippet:\n${markSchemeText}\nIMPORTANT: Cross-check the mark scheme image and the custom mark scheme text. If they contradict each other on any marking point, answer value, or condition, explicitly flag the contradiction in examinerSummary and the affected markBreakdown item rather than silently dropping either one.`
        : markSchemeImage
          ? 'AUTHORITATIVE MARK SCHEME: An official/custom mark scheme image is attached above. Treat every visible M / A / B criterion, accepted wording, and value in the mark scheme image as authoritative when grading.'
          : hasMsText
            ? `Official Mark Scheme Snippet (authoritative):\n${markSchemeText}`
            : 'No mark scheme snippet provided. Apply strict Cambridge International AS & A Level examiner marking criteria derived from the question.';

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
        : 'Question: [The question is contained in the attached student image. Extract the question text and mark allocation directly from the student image, and grade against the mark scheme.]',
      '',
      requiredKeywords.length
        ? `Mandatory Syllabus Keywords:\n- ${requiredKeywords.join('\n- ')}`
        : '',
      examinerTraps.length
        ? `Known Examiner Report Traps to Audit Strictly:\n- ${examinerTraps.join('\n- ')}`
        : '',
      'If the detected subject is 9708 Economics Paper 2 Section B: use 6 KAA + 2 Eval for 8 marks, or 8 KAA + 4 Eval for 12 marks.',
      msInstruction,
      '',
      studentAnswer.trim()
        ? `Student Typed Answer:\n${studentAnswer}`
        : 'Student submitted handwritten working in the attached student image. Transcribe and grade it carefully.',
    ]
      .filter(Boolean)
      .join('\n');

    const inputBlocks: Array<
      | { type: 'text'; text: string }
      | { type: 'image'; mime_type: string; data: string }
    > = [];

    let imgIdx = 0;
    if (studentImage) {
      imgIdx += 1;
      inputBlocks.push({
        type: 'text',
        text: `[IMAGE ${imgIdx}: STUDENT QUESTION AND/OR HANDWRITTEN WORKING]`,
      });
      inputBlocks.push({
        type: 'image',
        mime_type: studentImage.mimeType,
        data: studentImage.base64Data,
      });
    }

    if (markSchemeImage) {
      imgIdx += 1;
      inputBlocks.push({
        type: 'text',
        text: `[IMAGE ${imgIdx}: AUTHORITATIVE MARK SCHEME SCREENSHOT/PHOTO — DO NOT GRADE AS STUDENT WORKING]`,
      });
      inputBlocks.push({
        type: 'image',
        mime_type: markSchemeImage.mimeType,
        data: markSchemeImage.base64Data,
      });
    }

    inputBlocks.push({ type: 'text', text: promptText });

    const interaction = await ai.interactions.create({
      model: 'gemini-3.5-flash-lite',
      system_instruction:
        'You are a strict principal examiner for Cambridge International AS & A Level (CAIE 9701 Chemistry, 9702 Physics, 9709 Mathematics, 9708 Economics). Speak DIRECTLY to the student using "You" and "Your working" (never third-person "The candidate" or leaked reasoning/thought narration). When a custom mark-scheme image and/or custom mark-scheme text is provided, treat BOTH as authoritative; never confuse the mark-scheme image with the student\'s working, and explicitly flag any contradiction between the mark-scheme image and custom mark-scheme text rather than silently ignoring one. If the attached student image or input is blank, unreadable, or missing working, return: "No readable question or working detected — upload or capture a clear photo of the question and your working". Automatically identify the subject code (9701, 9702, 9708, or 9709), exact syllabus chapter (e.g. detectedChapter: "13 Introduction to AS Level organic chemistry", detectedTopicId: "9701-13"), and total marks available directly from the question text or image. Award exact M (Method), A (Accuracy), and B (Independent) marks. CRITICAL RULES: 1. NEVER describe background objects, desks, lighting, paper texture, or physical photo surroundings. 2. Format all math, calculus, and chemistry using clean Unicode subscripts and superscripts (e.g. cos³θ, S∞, H₂O, x², ΔH°, Kₚ). Be concise, accurate, and rigorous. Return JSON strictly matching the schema.',
      input: inputBlocks,
      store: false,
      generation_config: {
        temperature: 0.2,
      },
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
