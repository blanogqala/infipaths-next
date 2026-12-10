import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateMentorReply, extractAcademicReportMarks, MentorMessageItem } from './server/services/geminiService.ts';
import { CAREERS_LIBRARY, OPPORTUNITIES_DIRECTORY, evaluateDiscoveryMatches } from './src/data/saCurriculumAndCareers.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    frameguard: false,
  })
);

app.use(express.json({ limit: '8mb' }));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 180,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please wait a moment and try again.' },
});

app.use('/api', apiLimiter);

// Health & capabilities check (never exposes secrets)
app.get('/api/health', (_req, res) => {
  const aiConfigured = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim() !== 'MY_GEMINI_API_KEY');
  res.json({ ok: true, aiConfigured });
});

// Public Career Explorer endpoints
app.get('/api/careers', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category : '';
  const search = typeof req.query.q === 'string' ? req.query.q.toLowerCase().trim() : '';

  const filtered = CAREERS_LIBRARY.filter((career) => {
    const catMatch = !category || category === 'All' || career.category === category;
    const textMatch =
      !search ||
      career.title.toLowerCase().includes(search) ||
      career.shortSummary.toLowerCase().includes(search) ||
      career.category.toLowerCase().includes(search) ||
      career.recommendedSubjects.some((s) => s.toLowerCase().includes(search));
    return catMatch && textMatch;
  });

  res.json({ careers: filtered });
});

app.get('/api/careers/compare', (req, res) => {
  const idsParam = typeof req.query.ids === 'string' ? req.query.ids : '';
  const ids = idsParam
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3);
  const careers = CAREERS_LIBRARY.filter((c) => ids.includes(c.id));
  res.json({ careers });
});

app.get('/api/careers/:id', (req, res) => {
  const career = CAREERS_LIBRARY.find((c) => c.id === req.params.id);
  if (!career) {
    return res.status(404).json({ error: 'Career profile not found.' });
  }
  return res.json({ career });
});

// Discovery rules-based evaluation endpoint
app.post('/api/discovery/evaluate', (req, res) => {
  const body = req.body ?? {};
  const interests = Array.isArray(body.interests) ? body.interests.filter((x: unknown) => typeof x === 'string').slice(0, 20) : [];
  const strengths = Array.isArray(body.strengths) ? body.strengths.filter((x: unknown) => typeof x === 'string').slice(0, 20) : [];
  const favouriteSubjects = Array.isArray(body.favouriteSubjects)
    ? body.favouriteSubjects.filter((x: unknown) => typeof x === 'string').slice(0, 12)
    : [];
  const problemSolvingPref = Math.min(5, Math.max(1, Number(body.problemSolvingPref) || 3));
  const creativePracticalPref = Math.min(5, Math.max(1, Number(body.creativePracticalPref) || 3));
  const peopleSystemsPref = Math.min(5, Math.max(1, Number(body.peopleSystemsPref) || 3));
  const workEnvironment = typeof body.workEnvironment === 'string' ? body.workEnvironment.slice(0, 80) : '';
  const ambitions = typeof body.ambitions === 'string' ? body.ambitions.slice(0, 500) : '';

  const result = evaluateDiscoveryMatches({
    interests,
    strengths,
    favouriteSubjects,
    problemSolvingPref,
    creativePracticalPref,
    peopleSystemsPref,
    workEnvironment,
    ambitions,
  });

  res.json(result);
});

// Public Opportunity Directory
app.get('/api/opportunities', (req, res) => {
  const grade = Number(req.query.grade) || 0;
  const province = typeof req.query.province === 'string' ? req.query.province : '';
  const oppType = typeof req.query.type === 'string' ? req.query.type : '';
  const category = typeof req.query.category === 'string' ? req.query.category : '';
  const search = typeof req.query.q === 'string' ? req.query.q.toLowerCase().trim() : '';

  const filtered = OPPORTUNITIES_DIRECTORY.filter((opp) => {
    const gradeMatch = !grade || opp.targetGrades.includes(grade);
    const provMatch = !province || province === 'All' || opp.province === 'National' || opp.province === province;
    const typeMatch = !oppType || oppType === 'All' || opp.oppType === oppType;
    const catMatch = !category || category === 'All' || opp.careerCategories.includes(category as never);
    const searchMatch =
      !search ||
      opp.title.toLowerCase().includes(search) ||
      opp.provider.toLowerCase().includes(search) ||
      opp.qualificationFocus.toLowerCase().includes(search);
    return gradeMatch && provMatch && typeMatch && catMatch && searchMatch;
  });

  res.json({ opportunities: filtered });
});

// AI Future Mentor Chat (live Gemini when GEMINI_API_KEY configured; honest structured guidance otherwise)
app.post('/api/mentor/chat', async (req, res) => {
  try {
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!rawMessage || rawMessage.length > 1500) {
      return res.status(400).json({ error: 'Please enter a question between 1 and 1500 characters.' });
    }

    const rawHistory = Array.isArray(req.body?.history) ? req.body.history : [];
    const history: MentorMessageItem[] = rawHistory
      .filter(
        (m: unknown): m is MentorMessageItem =>
          Boolean(m) &&
          typeof (m as MentorMessageItem).text === 'string' &&
          ((m as MentorMessageItem).role === 'user' || (m as MentorMessageItem).role === 'assistant')
      )
      .slice(-10)
      .map((m: MentorMessageItem) => ({
        role: m.role,
        text: m.text.slice(0, 1500),
      }));

    const learnerContext = req.body?.learnerContext && typeof req.body.learnerContext === 'object' ? req.body.learnerContext : undefined;

    const result = await generateMentorReply({
      message: rawMessage,
      history,
      learnerContext,
      allowAi: true,
    });

    return res.json(result);
  } catch (err: unknown) {
    console.error('Mentor chat error:', err);
    const status = typeof (err as { status?: number })?.status === 'number' ? (err as { status: number }).status : 502;
    const message =
      status === 403 || status === 400
        ? 'The Gemini API key could not be validated. Please check Settings > Secrets and try again.'
        : 'Unable to reach the AI Mentor service right now. Please try again shortly.';
    return res.status(status >= 400 && status < 600 ? status : 502).json({
      error: message,
    });
  }
});

// Multimodal Academic Report Extraction (strict in-memory MIME & size check; never writes public files)
const ALLOWED_REPORT_MIMES = new Set(['image/jpeg', 'image/png', 'application/pdf']);
const MAX_BASE64_BYTES = 7 * 1024 * 1024; // ~5MB binary

app.post('/api/academic/extract-report', async (req, res) => {
  try {
    const mimeType = typeof req.body?.mimeType === 'string' ? req.body.mimeType.trim() : '';
    const base64Data = typeof req.body?.base64Data === 'string' ? req.body.base64Data.trim() : '';

    if (!ALLOWED_REPORT_MIMES.has(mimeType)) {
      return res.status(400).json({ error: 'Only PDF, JPG, and PNG report files are supported.' });
    }
    if (!base64Data || base64Data.length > MAX_BASE64_BYTES) {
      return res.status(400).json({ error: 'Report file is empty or exceeds the 5 MB limit.' });
    }

    const extraction = await extractAcademicReportMarks({ base64Data, mimeType });
    return res.json(extraction);
  } catch (err) {
    console.error('Report extraction error:', err);
    return res.status(500).json({
      extracted: false,
      mode: 'unavailable',
      reason: 'Could not extract marks from this document. Please enter your marks manually below.',
      draftMarks: [],
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`InfiPaths server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
