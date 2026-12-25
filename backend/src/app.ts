import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import { healthRouter } from './modules/health/health.routes.js';

// Keep app construction separate from listening so tests can import the app.
export const app = express();

app.disable('x-powered-by');
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use('/api', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 120,
  standardHeaders: 'draft-8',
  legacyHeaders: false
}));

app.get('/', (_request, response) => {
  response.json({ name: 'InfiPaths API', version: '0.1.0', status: 'ready' });
});

app.use('/api/v1/health', healthRouter);

// Unknown routes return a stable, short error contract for the frontend.
app.use((_request, response) => {
  response.status(404).json({
    error: { code: 'NOT_FOUND', message: 'This service endpoint does not exist.' }
  });
});