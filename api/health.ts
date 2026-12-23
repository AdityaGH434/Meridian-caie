import {
  getGeminiClient,
  type ServerlessRequest,
  type ServerlessResponse,
} from './_lib/gemini.ts';

export default function handler(req: ServerlessRequest, res: ServerlessResponse) {
  if (req.method && req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  return res.status(200).json({
    ok: true,
    aiConfigured: Boolean(getGeminiClient()),
  });
}
