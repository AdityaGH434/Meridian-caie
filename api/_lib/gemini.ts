import { GoogleGenAI } from '@google/genai';

export const MODEL_NAME = 'gemini-helium';

export interface ServerlessRequest {
  method?: string;
  body?: unknown;
}

export interface ServerlessResponse {
  status(code: number): ServerlessResponse;
  json(data: unknown): ServerlessResponse | void;
  setHeader?(name: string, value: string): void;
}

export function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

export function parseBody(req: ServerlessRequest): Record<string, unknown> {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  if (typeof req.body === 'object') {
    return req.body as Record<string, unknown>;
  }
  return {};
}

export function handleApiError(res: ServerlessResponse, err: unknown) {
  const message =
    err instanceof Error ? err.message : 'Unexpected server error calling AI service.';
  const lower = message.toLowerCase();

  if (
    lower.includes('api_key_invalid') ||
    lower.includes('permission_denied') ||
    lower.includes('403')
  ) {
    return res.status(403).json({
      error:
        'The server Gemini API key was rejected. Check the key configured in your environment variables or Settings > Secrets.',
      code: 'AUTH_ERROR',
    });
  }
  if (
    lower.includes('resource_exhausted') ||
    lower.includes('429') ||
    lower.includes('quota')
  ) {
    return res.status(429).json({
      error: 'AI quota limit reached. Please wait a moment and try again.',
      code: 'QUOTA_EXCEEDED',
    });
  }
  return res.status(502).json({
    error: `AI request failed: ${message}`,
    code: 'UPSTREAM_ERROR',
  });
}
