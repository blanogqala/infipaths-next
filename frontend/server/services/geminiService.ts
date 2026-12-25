import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  CAREERS_LIBRARY,
  CAREER_MISSIONS,
  OPPORTUNITIES_DIRECTORY,
} from '../../src/data/saCurriculumAndCareers.ts';

const PRIMARY_MODEL = 'gemini-4-hydrogen';
const BACKUP_MODEL = 'gemini-3.1-flash-lite';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getErrorStatus(err: unknown): number | undefined {
  if (!err || typeof err !== 'object') return undefined;
  const e = err as { status?: number; code?: number; message?: string };
  if (typeof e.status === 'number') return e.status;
  if (typeof e.code === 'number') return e.code;
  if (typeof e.message === 'string') {
    if (e.message.includes('"code":503') || e.message.includes('UNAVAILABLE')) return 503;
    if (e.message.includes('"code":429') || e.message.includes('RESOURCE_EXHAUSTED')) return 429;
    if (e.message.includes('"code":403') || e.message.includes('PERMISSION_DENIED')) return 403;
    if (e.message.includes('"code":400') || e.message.includes('API_KEY_INVALID')) return 400;
    if (e.message.includes('"code":404') || e.message.includes('NOT_FOUND')) return 404;
  }
  return undefined;
}

function isTransientError(err: unknown): boolean {
  const status = getErrorStatus(err);
  return status === 429 || status === 500 || status === 502 || status === 503 || status === 504;
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface MentorContextPayload {
  firstName?: string;
  grade?: number | null;
  province?: string;
  subjects?: string[];
  interests?: string[];
  careerInterests?: string[];
  roadmapGoal?: string;
  averageMark?: number | null;
  subjectsNeedingAttention?: string[];
}

export interface MentorMessageItem {
  role: 'user' | 'assistant';
  text: string;
}

function buildSmartCurriculumReply(message: string, ctx?: MentorContextPayload): string {
  const q = message.toLowerCase();
  const words = q.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter((w) => w.length >= 3);
  const name = ctx?.firstName ? ctx.firstName : 'there';
  const gradeLabel = ctx?.grade ? `Grade ${ctx.grade}` : 'high school';
  const isGetPhase = Boolean(ctx?.grade && ctx.grade <= 9);

  // 1. Check for matching career profiles in CAREERS_LIBRARY
  const scoredCareers = CAREERS_LIBRARY.map((c) => {
    const haystack = `${c.title} ${c.category} ${c.shortSummary} ${c.whatTheyDo} ${c.recommendedSubjects.join(' ')} ${c.relatedCareers.join(' ')}`.toLowerCase();
    let score = 0;
    if (q.includes(c.title.toLowerCase())) score += 10;
    for (const w of words) {
      if (haystack.includes(w)) score += 1;
    }
    return { career: c, score };
  })
    .filter((item) => item.score >= 2)
    .sort((a, b) => b.score - a.score);

  if (
    scoredCareers.length > 0 &&
    !q.includes('difference between') &&
    !q.includes('bursary') &&
    !q.includes('nsfas')
  ) {
    const top = scoredCareers[0].career;
    const second = scoredCareers[1]?.career;
    const matchingMission = CAREER_MISSIONS.find(
      (m) =>
        m.category === top.category ||
        m.relatedCareerIds.includes(top.id) ||
        words.some((w) => m.title.toLowerCase().includes(w))
    );

    const dayExample = top.dailyResponsibilities[0] || top.whatTheyDo;
    const primaryRoutes = top.qualificationPathways.slice(0, 2);
    const planBRoutes =
      top.qualificationPathways.length > 2
        ? top.qualificationPathways.slice(2)
        : [`TVET college, Higher Certificate, or SETA learnership pathway linked to ${top.category}`];

    return `Great question, ${name}! Here is how **${top.title}** (${top.category}) works in South Africa for a ${gradeLabel} learner:

1. **What they actually do**: ${top.shortSummary} Day-to-day example: ${dayExample}
2. **Recommended School Subjects**: ${top.recommendedSubjects.join(', ')}. ${isGetPhase ? 'Since you are choosing Grade 10 FET subjects soon, keep Mathematics if you want university BSc/BCom/BEng doors open, alongside your key elective.' : ''}
3. **Qualification & Plan B Pathways**:
   - **Primary routes**: ${primaryRoutes.join(' · ')}
   - **Plan B / Alternative routes**: ${planBRoutes.join(' · ')}
4. **Practical Next Steps**:
   - Open **Career Explorer** to compare **${top.title}**${second ? ` alongside **${second.title}**` : ''} and save it to your shortlist.${matchingMission ? `\n   - Try the **${matchingMission.title}** challenge in the **Career Mission Lab** to test real tasks in this field.` : ''}
   - Check official university or TVET prospectuses directly for current APS and subject percentage requirements.`;
  }

  // 2. Grade 8/9 FET Subject Selection & Maths vs Maths Lit
  if (
    q.includes('subject') ||
    q.includes('grade 9') ||
    q.includes('grade 10') ||
    q.includes('fet') ||
    q.includes('maths lit') ||
    q.includes('mathematical literacy')
  ) {
    return `Hi ${name} — choosing your Grade 10 FET subjects is an important milestone, and it helps to plan calmly:

1. **Mathematics vs Mathematical Literacy**:
   - **Mathematics** keeps Science, Engineering, IT/Computer Science, Medicine, Architecture, Accounting, and Economics degrees open.
   - **Mathematical Literacy** builds practical everyday maths and pairs well with careers in Hospitality, Tourism, Design, Media, Education (select phases), Social Work, and many TVET NC(V) programmes.
2. **Choosing your 3 electives**: Combine subjects that reinforce your curiosity—for example **Physical Sciences + IT/CAT** for tech & engineering, **Life Sciences + Physical Sciences** for healthcare, or **Accounting + Business Studies** for commerce.
3. **Practical Next Steps**:
   - Open **Discover Me** to review your Strong Matches and **Unexpected Possibilities**.
   - Use **My Future Roadmap** to test Grade 10 subject combinations and check your school's exact subject timetable with your Life Orientation teacher.`;
  }

  // 3. University vs TVET vs Learnership & Bursaries / NSFAS
  if (
    q.includes('bursary') ||
    q.includes('nsfas') ||
    q.includes('funding') ||
    q.includes('tvet') ||
    q.includes('university') ||
    q.includes('learnership') ||
    q.includes('aps') ||
    q.includes('difference between')
  ) {
    const matchingOpps = OPPORTUNITIES_DIRECTORY.filter((opp) => {
      const text = `${opp.title} ${opp.oppType} ${opp.qualificationFocus} ${opp.provider}`.toLowerCase();
      return words.some((w) => text.includes(w));
    }).slice(0, 3);

    const oppSection =
      matchingOpps.length > 0
        ? `\n3. **Examples to Research in Opportunities For Me**:\n${matchingOpps
            .map((o) => `   - **${o.title}** (${o.oppType} · ${o.provider}) — Focus: ${o.qualificationFocus}`)
            .join('\n')}`
        : '';

    return `Great question, ${name}. Knowing all four post-school pathways in South Africa gives you both a Plan A and a strong Plan B:

1. **How the pathways compare**:
   - **Public Universities & Universities of Technology**: Offer Higher Certificates, 3-year National Diplomas, BEngTech, and Bachelor's degrees (requires NSC pass + institutional APS & subject rules).
   - **Public TVET Colleges**: Practical, career-focused **NC(V) Levels 2–4** (open from Grade 9/10+) and **N1–N6** courses that can lead to Red Seal artisan trades or university articulation.
   - **Learnerships & Apprenticeships**: Structured workplace training + theory (often through SETAs) where you earn a stipend while gaining an NQF qualification.
2. **Preparing early for funding (NSFAS & Bursaries)**:
   - Keep certified copies of your ID, proof of school enrolment, and term reports organised.
   - Build real evidence in your **Talent Passport** (projects, Career Missions, volunteering)—strong motivation letters make a difference.${oppSection}

Always verify current closing dates, APS scores, and funding criteria directly on official university, TVET, or NSFAS portals.`;
  }

  // 4. Marks, Studying, Learning Gaps, Plan B for lower marks
  if (
    q.includes('mark') ||
    q.includes('math') ||
    q.includes('science') ||
    q.includes('accounting') ||
    q.includes('improve') ||
    q.includes('study') ||
    q.includes('fail') ||
    q.includes('low') ||
    q.includes('struggl') ||
    q.includes('plan b') ||
    q.includes('gap')
  ) {
    const attention =
      ctx?.subjectsNeedingAttention && ctx.subjectsNeedingAttention.length > 0
        ? `—starting with **${ctx.subjectsNeedingAttention.join(', ')}**`
        : '';
    return `You are never defined by one mark, ${name}. Steady improvement comes from identifying *which specific topic* needs attention${attention}, rather than studying everything vaguely:

1. **Pinpoint the exact topic gap**: Use short 5-question checks in **Academic Intelligence → Learning Gaps** to separate concept gaps (like algebraic fractions, stoichiometry, or trial balance adjustments) from exam-time pacing.
2. **Use a realistic 3×35 minute weekly rhythm**: Three focused 35-minute sessions per week—15 min reviewing a worked example, 15 min solving 3–5 past-paper questions without notes, and 5 min checking the memo—builds confidence far better than cramming.
3. **Keep a resilient Plan B open**: Even if a degree's APS is tight right now, **Extended Curriculum Programmes (ECPs)**, **Higher Certificates**, **TVET N-courses**, and **SETA learnerships** offer real stepping stones into the same industries.
4. **Practical Next Steps**:
   - Take a topic check under **Academic Intelligence → Learning Gaps**.
   - Create or tick off your weekly targets in **Improvement Plans**.`;
  }

  // 5. Portfolio / Talent Passport / Missions / Badges
  if (
    q.includes('badge') ||
    q.includes('portfolio') ||
    q.includes('passport') ||
    q.includes('mission') ||
    q.includes('skill') ||
    q.includes('cv')
  ) {
    return `Building proof of your skills early in ${gradeLabel} sets you apart, ${name}!

1. **Combine 3 tiers of evidence in your Talent Passport**:
   - **Self-reported strengths** from Discover Me.
   - **Demonstrated evidence** from completed **Career Mission Lab** challenges, school projects, certificates, and community volunteering.
   - **Educator-verified items** endorsed by an authorised teacher at your school.
2. **Earn Milestone Badges**: Every step—completing Discover Me, saving careers, finishing Career Missions in 2+ industries, building a Plan B roadmap, and logging projects—unlocks badges on your printable Talent Passport.
3. **Next Step**: Open **My Talent Passport → Badges** to see your closest milestone and jump straight to the next activity.`;
  }

  // 6. Tailored general mentor answer referencing learner's actual question & context
  const contextNote = ctx?.roadmapGoal
    ? `Since your current roadmap explores **${ctx.roadmapGoal}**, we can link this directly to your subject habits and Plan B options.`
    : ctx?.careerInterests && ctx.careerInterests.length > 0
    ? `Connecting this to your interest in **${ctx.careerInterests.slice(0, 2).join(' and ')}** can make your next steps much clearer.`
    : '';

  return `Thanks for asking, ${name} — let's break down *"${message.trim()}"* into clear next steps for ${gradeLabel}:

1. **Clarify your direction**: ${contextNote || 'Start from what energises you—whether solving technical problems, working with people, designing, or running practical projects.'}
2. **Check the subject & pathway fit**: Use **Career Explorer** to inspect what daily work looks like, which Grade 10–12 CAPS subjects help most, and what Plan B routes (TVET colleges, Higher Certificates, or learnerships) exist alongside university degrees.
3. **Turn curiosity into action this week**:
   - Try a 15-minute hands-on challenge in **Career Mission Lab** to see if you enjoy the real tasks.
   - Add one concrete milestone to **My Future Roadmap**, or ask me a follow-up with a specific career or subject name (for example *"Software Developer"*, *"Nursing"*, *"Accounting"*, or *"Grade 10 subjects"*).`;
}

export async function generateMentorReply(params: {
  message: string;
  history: MentorMessageItem[];
  learnerContext?: MentorContextPayload;
  allowAi: boolean;
}): Promise<{ mode: 'ai' | 'demo' | 'fallback'; notice?: string; reply: string }> {
  const ai = params.allowAi ? getGeminiClient() : null;

  if (!ai) {
    return {
      mode: 'demo',
      notice:
        'Live Gemini AI key is not configured on this server—showing structured InfiPaths curriculum guidance.',
      reply: buildSmartCurriculumReply(params.message, params.learnerContext),
    };
  }

  const ctxLines: string[] = [];
  if (params.learnerContext) {
    const c = params.learnerContext;
    if (c.firstName) ctxLines.push(`Learner first name: ${c.firstName}`);
    if (c.grade) ctxLines.push(`Current grade: Grade ${c.grade} (South Africa CAPS)`);
    if (c.province) ctxLines.push(`Province: ${c.province}`);
    if (c.subjects?.length) ctxLines.push(`Current subjects: ${c.subjects.join(', ')}`);
    if (c.interests?.length) ctxLines.push(`Personal interests: ${c.interests.join(', ')}`);
    if (c.careerInterests?.length) ctxLines.push(`Career interests: ${c.careerInterests.join(', ')}`);
    if (c.roadmapGoal) ctxLines.push(`Current roadmap goal: ${c.roadmapGoal}`);
    if (typeof c.averageMark === 'number') ctxLines.push(`Latest self-reported overall average: ${c.averageMark}%`);
    if (c.subjectsNeedingAttention?.length) {
      ctxLines.push(`Subjects currently needing attention: ${c.subjectsNeedingAttention.join(', ')}`);
    }
  }

  const systemInstruction = [
    'You are the InfiPaths AI Future Mentor for Grade 8–12 learners in South Africa.',
    'Your tone is warm, encouraging, grounded, respectful, and realistic—like a knowledgeable older mentor.',
    'Answer the learner’s specific question directly and clearly.',
    'STRICT GUARDRAILS:',
    '1. NEVER invent or fabricate official university APS cutoffs, bursary closing dates, salary statistics, or live URLs. If exact requirements vary by institution or year, state that honestly and tell the learner to verify the latest official prospectus or portal (e.g., NSFAS, university admissions pages, DHET/TVET campuses).',
    '2. NEVER tell a learner a career is impossible because of their current marks. Always frame challenges constructively and offer realistic Plan B pathways (e.g., TVET colleges, Extended Curriculum Programmes, bridging courses, learnerships, related roles).',
    '3. NEVER make high-stakes decisions for the learner; explain your reasoning clearly and offer 2–3 practical next steps they can choose from.',
    '4. For Grade 8 and 9 learners, explain Grade 10 FET subject choices clearly (especially Mathematics vs Mathematical Literacy).',
    '5. Keep responses concise (around 150–280 words), structured with numbered points or short bullets, and easy to read on mobile.',
    ctxLines.length > 0 ? `\nPermitted Learner Context:\n${ctxLines.join('\n')}` : '\nNo personal learner context shared.',
  ].join('\n');

  const conversationContents = [
    ...params.history.slice(-8).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }],
    })),
    {
      role: 'user',
      parts: [{ text: params.message }],
    },
  ];

  // Exponential backoff across primary model (with ThinkingLevel.LOW for snappy chat) and active backup model
  const attempts: Array<{ model: string; delayMs: number; useLowThinking: boolean }> = [
    { model: PRIMARY_MODEL, delayMs: 0, useLowThinking: true },
    { model: PRIMARY_MODEL, delayMs: 450, useLowThinking: true },
    { model: BACKUP_MODEL, delayMs: 900, useLowThinking: false },
  ];

  let lastErr: unknown;
  for (const attempt of attempts) {
    if (attempt.delayMs > 0) {
      await sleep(attempt.delayMs);
    }
    try {
      const response = await ai.models.generateContent({
        model: attempt.model,
        contents: conversationContents,
        config: {
          systemInstruction,
          ...(attempt.useLowThinking
            ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
            : {}),
        },
      });

      const replyText = response.text?.trim();
      if (replyText) {
        return { mode: 'ai', reply: replyText };
      }
      lastErr = new Error('Empty response received from AI mentor service.');
    } catch (err) {
      lastErr = err;
      // Non-transient config/auth errors should fail immediately and surface clearly
      if (!isTransientError(err)) {
        throw err;
      }
    }
  }

  // Upstream experienced transient 503/429 high demand across retries — disclose openly and provide structured curriculum answer
  const status = getErrorStatus(lastErr) ?? 503;
  return {
    mode: 'fallback',
    notice: `Live Gemini AI is temporarily busy (HTTP ${status} high demand). Showing structured InfiPaths curriculum guidance for your question — you can tap Retry Live AI anytime.`,
    reply: buildSmartCurriculumReply(params.message, params.learnerContext),
  };
}

export interface ExtractedSubjectDraft {
  subject: string;
  markObtained: number;
  maxMark: number;
}

export interface ReportExtractionResult {
  extracted: boolean;
  mode: 'ai' | 'unavailable';
  reason?: string;
  grade?: number | null;
  year?: number | null;
  term?: number | null;
  draftMarks: ExtractedSubjectDraft[];
}

export async function extractAcademicReportMarks(params: {
  base64Data: string;
  mimeType: string;
}): Promise<ReportExtractionResult> {
  const ai = getGeminiClient();
  if (!ai) {
    return {
      extracted: false,
      mode: 'unavailable',
      reason:
        'Automatic report extraction is not active in this environment because no server AI key is configured. Please enter your marks manually below.',
      draftMarks: [],
    };
  }

  const response = await ai.models.generateContent({
    model: PRIMARY_MODEL,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: params.mimeType,
            data: params.base64Data,
          },
        },
        {
          text: 'Extract South African school report subjects and marks from this document into JSON. Only extract marks clearly visible in the document; never guess or invent missing numbers. Default maxMark to 100 if percentage is shown.',
        },
      ],
    },
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          grade: { type: Type.INTEGER, description: 'School grade 8-12 if visible, otherwise 0' },
          year: { type: Type.INTEGER, description: 'Academic year if visible, otherwise 0' },
          term: { type: Type.INTEGER, description: 'Term 1-4 if visible, otherwise 0' },
          subjects: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                subject: { type: Type.STRING },
                markObtained: { type: Type.NUMBER },
                maxMark: { type: Type.NUMBER },
              },
              required: ['subject', 'markObtained', 'maxMark'],
            },
          },
        },
        required: ['subjects'],
      },
    },
  });

  const rawText = (response.text ?? '{}').trim();
  const parsed = JSON.parse(rawText) as {
    grade?: number;
    year?: number;
    term?: number;
    subjects?: Array<{ subject?: string; markObtained?: number; maxMark?: number }>;
  };

  const validDrafts: ExtractedSubjectDraft[] = (parsed.subjects ?? [])
    .filter(
      (item) =>
        typeof item.subject === 'string' &&
        item.subject.trim().length > 0 &&
        typeof item.markObtained === 'number' &&
        typeof item.maxMark === 'number' &&
        item.maxMark > 0 &&
        item.markObtained >= 0
    )
    .slice(0, 14)
    .map((item) => ({
      subject: String(item.subject).trim().slice(0, 80),
      markObtained: Number(item.markObtained),
      maxMark: Number(item.maxMark),
    }));

  if (validDrafts.length === 0) {
    return {
      extracted: false,
      mode: 'ai',
      reason: 'No clear subject marks could be read from that file. You can enter your marks manually below.',
      draftMarks: [],
    };
  }

  return {
    extracted: true,
    mode: 'ai',
    grade: parsed.grade && parsed.grade >= 8 && parsed.grade <= 12 ? parsed.grade : null,
    year: parsed.year && parsed.year >= 2020 && parsed.year <= 2035 ? parsed.year : null,
    term: parsed.term && parsed.term >= 1 && parsed.term <= 4 ? parsed.term : null,
    draftMarks: validDrafts,
  };
}
