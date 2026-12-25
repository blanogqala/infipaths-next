import { Router } from 'express';
import { env } from '../../config/env.js';

export const healthRouter = Router();

// This endpoint reveals configuration status only, never secret values or learner data.
healthRouter.get('/', (_request, response) => {
  response.json({
    status: 'ok',
    service: 'infipaths-api',
    version: '0.1.0',
    capabilities: {
      databaseConfigured: Boolean(env.DATABASE_URL),
      aiConfigured: Boolean(env.GEMINI_API_KEY && env.GEMINI_MODEL)
    }
  });
});