import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import healthHandler from './api/health.ts';
import analyzeAnswerHandler from './api/analyze-answer.ts';
import generateToolHandler from './api/generate-tool.ts';
import runToolHandler from './api/run-tool.ts';
import validateKrillionHandler from './api/validate-krillion.ts';
import validateCambrillionHandler from './api/validate-cambrillion.ts';
import cambrillionQuestionHandler from './api/cambrillion-question.ts';
import generatePracticeQuestionHandler from './api/generate-practice-question.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '12mb' }));

  // Delegate directly to Vercel-compatible serverless handlers in /api/*
  app.get('/api/health', (req, res) => healthHandler(req, res));
  app.post('/api/analyze-answer', (req, res) => analyzeAnswerHandler(req, res));
  app.post('/api/generate-tool', (req, res) => generateToolHandler(req, res));
  app.post('/api/run-tool', (req, res) => runToolHandler(req, res));
  app.post('/api/validate-krillion', (req, res) => validateKrillionHandler(req, res));
  app.post('/api/validate-cambrillion', (req, res) => validateCambrillionHandler(req, res));
  app.post('/api/cambrillion-question', (req, res) => cambrillionQuestionHandler(req, res));
  app.post('/api/generate-practice-question', (req, res) =>
    generatePracticeQuestionHandler(req, res)
  );
  app.post('/api/generate-question', (req, res) =>
    generatePracticeQuestionHandler(req, res)
  );

  // Mount Vite Middleware in Dev / Static Dist in Prod
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Meridian CAIE server running on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start Meridian CAIE server:', err);
  process.exit(1);
});
