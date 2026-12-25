import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  FlaskConical,
  ArrowRight,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import { CAREER_MISSIONS, CareerMission } from '../data/saCurriculumAndCareers';

const MISSION_IMG = '/src/assets/images/mission_lab_illustration_1796410214727.jpg';

const LIBRARY_DATASET = [
  { grade: 'Grade 8', science: 34, fiction: 52, coding: 18 },
  { grade: 'Grade 9', science: 41, fiction: 45, coding: 29 },
  { grade: 'Grade 10', science: 58, fiction: 31, coding: 42 },
  { grade: 'Grade 11', science: 64, fiction: 24, coding: 51 },
  { grade: 'Grade 12', science: 72, fiction: 19, coding: 39 },
];

export default function MissionsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'challenges';

  const { missionAttempts, saveMissionAttempt, addPortfolioProject } = useApp();
  const { activeMoodMeta, colorMode } = useTheme();
  const [activeMission, setActiveMission] = useState<CareerMission | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  // Mission 1: Software Dev state
  const [devTitle, setDevTitle] = useState('Friday Peer Coding Club');
  const [devSchedule, setDevSchedule] = useState('Fridays · 14:30 – 15:45 · Computer Lab B');
  const [devAccent, setDevAccent] = useState('#DC2626');
  const [devCta, setDevCta] = useState('RSVP Seat');

  // Mission 2: Data Scientist state
  const [dsGradeFilter, setDsGradeFilter] = useState('All');
  const [dsQ1, setDsQ1] = useState('');
  const [dsQ2, setDsQ2] = useState('');

  // Mission 3: Graphic Designer state
  const [gdBrand, setGdBrand] = useState('Mzanzi Green Youth');
  const [gdTagline, setGdTagline] = useState('Clean Parks, Brighter Futures');
  const [gdPalette, setGdPalette] = useState<'crimson' | 'emerald' | 'slate'>('crimson');
  const [gdFontStyle, setGdFontStyle] = useState<'bold' | 'editorial'>('bold');

  // Mission 4: Entrepreneur state
  const [entPitch, setEntPitch] = useState(
    'Healthy toasted wraps & fruit cups for learners staying for afternoon study.'
  );
  const [entStock, setEntStock] = useState(850);
  const [entMarketing, setEntMarketing] = useState(250);
  const [entPrice, setEntPrice] = useState(25);

  // Mission 5: Financial Analyst state
  const [faFood, setFaFood] = useState(1450);
  const [faTransport, setFaTransport] = useState(900);
  const [faData, setFaData] = useState(450);
  const [faLeisure, setFaLeisure] = useState(800);

  // Reflection state
  const [enjoyed, setEnjoyed] = useState('Yes, really enjoyed it');
  const [learned, setLearned] = useState('');
  const [difficult, setDifficult] = useState('');
  const [exploreFurther, setExploreFurther] = useState('Yes');
  const [saveToPortfolio, setSaveToPortfolio] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState('');

  const devChecksPassed =
    devTitle.trim().length >= 5 && devSchedule.trim().length >= 8 && devCta.trim().length >= 3;

  const dsFiltered =
    dsGradeFilter === 'All'
      ? LIBRARY_DATASET
      : LIBRARY_DATASET.filter((d) => d.grade === dsGradeFilter);
  const dsReady = dsQ1 === 'Grade 12' && dsQ2 === 'Grade 8';

  const entReserve = 1500 - entStock - entMarketing;
  const entReady = entReserve >= 150 && entPitch.trim().length >= 15 && entPrice >= 15;

  const faIncome = 4200;
  const faTotalSpend = faFood + faTransport + faData + faLeisure;
  const faSavings = faIncome - faTotalSpend;
  const faReady = faSavings >= 630;

  const getArtifactSummary = (m: CareerMission) => {
    switch (m.id) {
      case 'mission-software-dev':
        return `Built HTML/CSS noticeboard card "${devTitle}" with ${devAccent} theme and "${devCta}" action.`;
      case 'mission-data-scientist':
        return `Analysed Grade 8–12 library borrowing patterns (${dsReady ? '2/2 analytical checks correct' : 'explored dataset'}).`;
      case 'mission-graphic-designer':
        return `Designed "${gdBrand}" brand concept with tagline "${gdTagline}" in ${gdPalette} palette.`;
      case 'mission-entrepreneur':
        return `Pitched venture with R${entStock} stock, R${entMarketing} marketing, R${entReserve} reserve at R${entPrice}/unit.`;
      case 'mission-financial-analyst':
        return `Balanced R4,200 student budget achieving R${faSavings}/month savings (${Math.round((faSavings / faIncome) * 100)}%).`;
      default:
        return 'Completed career mission.';
    }
  };

  const handleCompleteMission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMission || !learned.trim()) return;
    setSubmitting(true);
    try {
      const artifact = getArtifactSummary(activeMission);
      await saveMissionAttempt({
        missionId: activeMission.id,
        missionTitle: activeMission.title,
        category: activeMission.category,
        skillsExplored: activeMission.skillsExplored,
        enjoyed,
        learned: learned.trim(),
        difficult: difficult.trim() || 'None noted',
        exploreFurther,
        artifactSummary: artifact,
      });
      if (saveToPortfolio) {
        await addPortfolioProject({
          title: `Mission: ${activeMission.title}`,
          description: `${artifact} Reflection: ${learned.trim()}`,
          skillsDemonstrated: activeMission.skillsExplored,
          projectDate: new Date().toISOString().slice(0, 10),
          attachmentName: 'mission-lab-evidence',
          evidenceType: 'mission',
        });
      }
      setSavedSuccess(
        `Saved "${activeMission.title}" to your Completed Missions${saveToPortfolio ? ' and Talent Passport' : ''}!`
      );
      setActiveMission(null);
      setLearned('');
      setDifficult('');
      setSearchParams({ tab: 'completed' });
    } finally {
      setSubmitting(false);
    }
  };

  const axisStroke = colorMode === 'dark' ? '#CBD5E1' : '#64748B';
  const gridStroke = colorMode === 'dark' ? 'rgba(252,165,165,0.12)' : '#E2E8F0';

  return (
    <div className="space-y-6">
      <button type="button" onClick={() => navigate("/app/missions")} className="inline-flex items-center gap-2 text-sm font-bold text-[var(--brand-ink)]"><ArrowLeft size={17} /> Back to Mission Labs</button>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            <FlaskConical className="w-6 h-6 text-[var(--brand-primary)]" />
            Career Mission Lab
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Experience what real careers feel like through 15-minute hands-on mini-challenges.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[var(--surface-pill)] rounded-2xl self-start">
          {[
            { id: 'challenges', label: 'Career Challenges (5)' },
            { id: 'completed', label: `Completed (${missionAttempts.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveMission(null);
                setSearchParams({ tab: t.id });
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer ${
                tab === t.id
                  ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {savedSuccess && (
        <div className="p-3.5 rounded-2xl bg-[#16A34A]/10 border border-[#16A34A]/30 text-[#16A34A] text-xs font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{savedSuccess}</span>
        </div>
      )}

      {/* Active Mission Workspace */}
      {activeMission && (
        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-6 space-y-6">
          <div className="border-b border-[var(--border-subtle)] pb-4">
            <button
              type="button"
              onClick={() => setActiveMission(null)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-primary)] hover:underline mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to all challenges
            </button>
            <div className="text-xs font-semibold text-[var(--text-muted)]">
              {activeMission.category} · {activeMission.difficulty} · {activeMission.estimatedMinutes} min
            </div>
            <h2 className="text-xl font-bold text-[var(--text-primary)] mt-0.5">
              {activeMission.title}
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-1">{activeMission.instructions}</p>
          </div>

          {/* 1. Software Developer Workspace */}
          {activeMission.id === 'mission-software-dev' && (
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  Component Editor (HTML/CSS Props)
                </h3>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Heading (&lt;h3&gt;)
                  </label>
                  <input
                    type="text"
                    value={devTitle}
                    onChange={(e) => setDevTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl border infi-input text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Schedule Text (&lt;p&gt;)
                  </label>
                  <input
                    type="text"
                    value={devSchedule}
                    onChange={(e) => setDevSchedule(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl border infi-input text-xs font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                      Accent Colour (CSS)
                    </label>
                    <select
                      value={devAccent}
                      onChange={(e) => setDevAccent(e.target.value)}
                      className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                    >
                      <option value="#DC2626">Crimson (#DC2626)</option>
                      <option value="#7F1D1D">Deep Burgundy (#7F1D1D)</option>
                      <option value="#0F172A">Slate Dark (#0F172A)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                      Button Label (&lt;button&gt;)
                    </label>
                    <input
                      type="text"
                      value={devCta}
                      onChange={(e) => setDevCta(e.target.value)}
                      className="w-full px-3 py-2 rounded-2xl border infi-input text-xs font-mono"
                    />
                  </div>
                </div>
                <div className="text-xs text-[var(--text-secondary)] pt-1">
                  Checks:{' '}
                  <strong className={devChecksPassed ? 'text-[#16A34A]' : 'text-[#F59E0B]'}>
                    {devChecksPassed
                      ? 'All 3 accessibility & content checks passed!'
                      : 'Ensure heading, schedule, and button label are filled.'}
                  </strong>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] flex items-center justify-center">
                <div className="w-full max-w-sm bg-[var(--surface-card)] rounded-2xl border border-[var(--border-subtle)] overflow-hidden shadow-sm">
                  <div className="h-2.5" style={{ backgroundColor: devAccent }} />
                  <div className="p-5 space-y-3">
                    <div className="text-[11px] font-mono text-[var(--text-muted)]">
                      SCHOOL NOTICEBOARD
                    </div>
                    <h4 className="text-base font-bold text-[var(--text-primary)]">
                      {devTitle || 'Club Title'}
                    </h4>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {devSchedule || 'Schedule details'}
                    </p>
                    <button
                      type="button"
                      className="px-4 py-2 rounded-xl text-white text-xs font-semibold"
                      style={{ backgroundColor: devAccent }}
                    >
                      {devCta || 'Join'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. Data Scientist Workspace */}
          {activeMission.id === 'mission-data-scientist' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  Monthly Library Book Checkouts by Grade
                </h3>
                <select
                  value={dsGradeFilter}
                  onChange={(e) => setDsGradeFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-2xl border infi-input text-xs"
                >
                  <option value="All">All Grades (8–12)</option>
                  {LIBRARY_DATASET.map((d) => (
                    <option key={d.grade} value={d.grade}>
                      {d.grade}
                    </option>
                  ))}
                </select>
              </div>
              <div className="h-60 bg-[var(--surface-subtle)] rounded-2xl p-3 border border-[var(--border-subtle)]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dsFiltered}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                    <XAxis dataKey="grade" tick={{ fontSize: 11, fill: axisStroke }} />
                    <YAxis tick={{ fontSize: 11, fill: axisStroke }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: colorMode === 'dark' ? '#210D11' : '#FFFFFF',
                        borderColor: colorMode === 'dark' ? '#FCA5A544' : '#E2E8F0',
                        borderRadius: '12px',
                        fontSize: '12px',
                      }}
                    />
                    <Bar
                      dataKey="science"
                      name="Science Guides"
                      fill={activeMoodMeta.primary}
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="fiction"
                      name="Fiction"
                      fill={colorMode === 'dark' ? '#FDA4AF' : '#0F172A'}
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar dataKey="coding" name="Coding & Tech" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Q1: Which grade borrows the most Science Guides?
                  </label>
                  <select
                    value={dsQ1}
                    onChange={(e) => setDsQ1(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                  >
                    <option value="">Select answer...</option>
                    {LIBRARY_DATASET.map((d) => (
                      <option key={d.grade} value={d.grade}>
                        {d.grade}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Q2: Which grade borrows the most Fiction books?
                  </label>
                  <select
                    value={dsQ2}
                    onChange={(e) => setDsQ2(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                  >
                    <option value="">Select answer...</option>
                    {LIBRARY_DATASET.map((d) => (
                      <option key={d.grade} value={d.grade}>
                        {d.grade}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="text-xs font-semibold">
                {dsReady ? (
                  <span className="text-[#16A34A]">Both analytical checks verified!</span>
                ) : (
                  <span className="text-[var(--text-muted)]">
                    Inspect the bars above and answer both questions.
                  </span>
                )}
              </div>
            </div>
          )}

          {/* 3. Graphic Designer Workspace */}
          {activeMission.id === 'mission-graphic-designer' && (
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Initiative Brand Name
                  </label>
                  <input
                    type="text"
                    value={gdBrand}
                    onChange={(e) => setGdBrand(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={gdTagline}
                    onChange={(e) => setGdTagline(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                      Colour Direction
                    </label>
                    <select
                      value={gdPalette}
                      onChange={(e) => setGdPalette(e.target.value as 'crimson' | 'emerald' | 'slate')}
                      className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                    >
                      <option value="crimson">Energetic Crimson</option>
                      <option value="emerald">Eco Emerald</option>
                      <option value="slate">Architectural Slate</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                      Typography Tone
                    </label>
                    <select
                      value={gdFontStyle}
                      onChange={(e) => setGdFontStyle(e.target.value as 'bold' | 'editorial')}
                      className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                    >
                      <option value="bold">Geometric Display</option>
                      <option value="editorial">Warm Editorial</option>
                    </select>
                  </div>
                </div>
              </div>

              <div
                className={`rounded-3xl p-8 flex flex-col justify-between min-h-[220px] text-white ${
                  gdPalette === 'crimson'
                    ? 'bg-[#7F1D1D]'
                    : gdPalette === 'emerald'
                    ? 'bg-emerald-900'
                    : 'bg-slate-900'
                }`}
              >
                <div className="text-[11px] uppercase tracking-widest opacity-75">
                  Community Brand Concept
                </div>
                <div>
                  <h4
                    className={`text-2xl ${
                      gdFontStyle === 'bold' ? 'font-extrabold tracking-tight' : 'font-serif italic'
                    }`}
                  >
                    {gdBrand}
                  </h4>
                  <p className="text-sm opacity-90 mt-2">{gdTagline}</p>
                </div>
                <div className="text-xs opacity-75">South African Youth Initiative</div>
              </div>
            </div>
          )}

          {/* 4. Entrepreneur Workspace */}
          {activeMission.id === 'mission-entrepreneur' && (
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    One-Sentence Customer Pitch
                  </label>
                  <textarea
                    rows={2}
                    value={entPitch}
                    onChange={(e) => setEntPitch(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Stock & Ingredients</span>
                    <span className="font-mono">R{entStock}</span>
                  </div>
                  <input
                    type="range"
                    min={400}
                    max={1300}
                    step={50}
                    value={entStock}
                    onChange={(e) => setEntStock(Number(e.target.value))}
                    className="w-full accent-[var(--brand-primary)]"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Posters & Launch Promo</span>
                    <span className="font-mono">R{entMarketing}</span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={500}
                    step={50}
                    value={entMarketing}
                    onChange={(e) => setEntMarketing(Number(e.target.value))}
                    className="w-full accent-[var(--brand-primary)]"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>Unit Selling Price</span>
                    <span className="font-mono">R{entPrice}</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={50}
                    step={5}
                    value={entPrice}
                    onChange={(e) => setEntPrice(Number(e.target.value))}
                    className="w-full accent-[var(--brand-primary)]"
                  />
                </div>
              </div>

              <div className="bg-[var(--surface-subtle)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-3 text-xs">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  R1,500 Startup Budget Summary
                </h3>
                <div className="flex justify-between">
                  <span>Stock + Marketing Spend</span>
                  <span className="font-mono font-semibold">R{entStock + entMarketing}</span>
                </div>
                <div className="flex justify-between">
                  <span>Emergency Cash Reserve (Goal ≥ R150)</span>
                  <span
                    className={`font-mono font-bold ${
                      entReserve >= 150 ? 'text-[#16A34A]' : 'text-[#F59E0B]'
                    }`}
                  >
                    R{entReserve}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[var(--border-subtle)] pt-2">
                  <span>Units needed to cover R{entStock + entMarketing} spend</span>
                  <span className="font-mono font-bold">
                    {Math.ceil((entStock + entMarketing) / entPrice)} units
                  </span>
                </div>
                <p
                  className={
                    entReady ? 'text-[#16A34A] font-semibold' : 'text-[#F59E0B] font-semibold'
                  }
                >
                  {entReady
                    ? 'Healthy startup cash reserve and viable pitch!'
                    : 'Keep at least R150 in reserve so unexpected costs do not stall Week 1.'}
                </p>
              </div>
            </div>
          )}

          {/* 5. Financial Analyst Workspace */}
          {activeMission.id === 'mission-financial-analyst' && (
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="space-y-3">
                {[
                  { label: 'Groceries & Meals', val: faFood, set: setFaFood, min: 900, max: 2000 },
                  {
                    label: 'Taxi / Bus Transport',
                    val: faTransport,
                    set: setFaTransport,
                    min: 500,
                    max: 1400,
                  },
                  {
                    label: 'Mobile Data & Study Print',
                    val: faData,
                    set: setFaData,
                    min: 200,
                    max: 800,
                  },
                  {
                    label: 'Entertainment & Takeaways',
                    val: faLeisure,
                    set: setFaLeisure,
                    min: 150,
                    max: 1200,
                  },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span>{row.label}</span>
                      <span className="font-mono">R{row.val}</span>
                    </div>
                    <input
                      type="range"
                      min={row.min}
                      max={row.max}
                      step={50}
                      value={row.val}
                      onChange={(e) => row.set(Number(e.target.value))}
                      className="w-full accent-[var(--brand-primary)]"
                    />
                  </div>
                ))}
              </div>

              <div className="bg-[var(--surface-subtle)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-3 text-xs">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  Monthly Allowance: R4,200
                </h3>
                <div className="flex justify-between">
                  <span>Total Monthly Expenses</span>
                  <span className="font-mono font-semibold">R{faTotalSpend}</span>
                </div>
                <div className="flex justify-between">
                  <span>Monthly Emergency Savings (Target ≥ R630)</span>
                  <span
                    className={`font-mono font-bold ${
                      faReady ? 'text-[#16A34A]' : 'text-[#F59E0B]'
                    }`}
                  >
                    R{faSavings} ({Math.round((faSavings / faIncome) * 100)}%)
                  </span>
                </div>
                <p
                  className={
                    faReady ? 'text-[#16A34A] font-semibold pt-2' : 'text-[#F59E0B] font-semibold pt-2'
                  }
                >
                  {faReady
                    ? 'Target reached! You preserved at least 15% emergency savings.'
                    : 'Trim discretionary spending until monthly savings reach at least R630.'}
                </p>
              </div>
            </div>
          )}

          {/* Reflection & Submission Form */}
          <form
            onSubmit={handleCompleteMission}
            className="pt-5 border-t border-[var(--border-subtle)] space-y-4"
          >
            <h3 className="text-sm font-bold text-[var(--text-primary)]">Mission Reflection</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                  Did you enjoy this activity?
                </label>
                <select
                  value={enjoyed}
                  onChange={(e) => setEnjoyed(e.target.value)}
                  className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                >
                  <option value="Yes, really enjoyed it">Yes, really enjoyed it</option>
                  <option value="It was interesting">It was interesting</option>
                  <option value="Not really my style">Not really my style (good to know!)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                  Would you like to explore this career further?
                </label>
                <select
                  value={exploreFurther}
                  onChange={(e) => setExploreFurther(e.target.value)}
                  className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                >
                  <option value="Yes">Yes, add to my radar</option>
                  <option value="Maybe">Maybe later</option>
                  <option value="No">No, cross it off my list</option>
                </select>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                  What did you learn? *
                </label>
                <input
                  type="text"
                  required
                  value={learned}
                  onChange={(e) => setLearned(e.target.value)}
                  placeholder="Share one takeaway from trying this..."
                  className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                  What did you find difficult?
                </label>
                <input
                  type="text"
                  value={difficult}
                  onChange={(e) => setDifficult(e.target.value)}
                  placeholder="Optional — what felt tricky?"
                  className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={saveToPortfolio}
                onChange={(e) => setSaveToPortfolio(e.target.checked)}
                className="accent-[var(--brand-primary)]"
              />
              <span>Also record this completed mission in my Talent Passport portfolio</span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Saving Mission...' : 'Complete Mission & Save Reflection'}
            </button>
          </form>
        </div>
      )}

      {/* Challenges List */}
      {!activeMission && tab === 'challenges' && (
        <div className="space-y-6 animate-pop-in">
          <div className="bg-gradient-to-r from-indigo-50 via-white to-rose-50 dark:from-[#1B1330] dark:via-[#210D11] dark:to-[#2D1018] border border-indigo-200/80 dark:border-indigo-800/40 rounded-3xl overflow-hidden grid md:grid-cols-12 items-stretch shadow-xs">
            <div className="md:col-span-7 p-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-indigo-600 text-white text-[11px] font-bold mb-2.5 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 animate-float" />
                Hands-On Career Exploration
              </div>
              <h2 className="text-xl font-extrabold text-[var(--text-primary)] mb-2">
                Test careers before choosing subjects or degrees
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Every completed mission captures real skills you explored and saves to your Talent
                Passport—helping you discover what energises you and what does not.
              </p>
            </div>
            <div className="md:col-span-5 bg-[var(--surface-tint)] min-h-[160px] flex items-center justify-center">
              {!imgFailed ? (
                <img
                  src={MISSION_IMG}
                  alt="Career Mission Lab creative and analytical workspace illustration"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover max-h-56"
                />
              ) : (
                <FlaskConical className="w-10 h-10 text-[var(--brand-primary)] animate-float-slow" />
              )}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CAREER_MISSIONS.map((m, idx) => {
              const completed = missionAttempts.some((a) => a.missionId === m.id);
              const badgeThemes = [
                'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
                'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
                'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
                'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
                'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/30',
                'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30',
              ];
              const badgeStyle = badgeThemes[idx % badgeThemes.length];
              return (
                <div
                  key={m.id}
                  style={{ animationDelay: `${idx * 50}ms` }}
                  className="group animate-pop-in bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--brand-primary)] rounded-3xl p-5 flex flex-col justify-between infi-card-lift"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)] mb-2.5 gap-2">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${badgeStyle}`}
                      >
                        <FlaskConical className="w-3 h-3 group-hover-wiggle" />
                        {m.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium">
                        <Clock className="w-3.5 h-3.5" /> {m.estimatedMinutes}m
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[var(--text-primary)] mb-1.5">
                      {m.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-3">
                      {m.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {m.skillsExplored.slice(0, 3).map((sk) => (
                        <span
                          key={sk}
                          className="px-2 py-0.5 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-[10px] font-medium text-[var(--text-secondary)]"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--text-secondary)]">
                      {completed ? (
                        <span className="text-[#16A34A] inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                        </span>
                      ) : (
                        m.difficulty
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveMission(m)}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-xs font-semibold cursor-pointer active:scale-95 transition-all"
                    >
                      {completed ? 'Replay' : 'Start Mission'}
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Completed Missions Tab */}
      {!activeMission && tab === 'completed' && (
        <div className="space-y-4 animate-pop-in">
          {missionAttempts.length === 0 ? (
            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-8 text-center">
              <FlaskConical className="w-9 h-9 text-indigo-500 mx-auto mb-2.5 animate-float-slow" />
              <p className="text-sm text-[var(--text-secondary)] mb-3">
                You have not completed any Career Missions yet.
              </p>
              <button
                type="button"
                onClick={() => setSearchParams({ tab: 'challenges' })}
                className="px-4 py-2 rounded-2xl bg-[var(--brand-primary)] text-white text-xs font-semibold cursor-pointer active:scale-95 transition-transform"
              >
                Try Your First Challenge
              </button>
            </div>
          ) : (
            missionAttempts.map((attempt, idx) => (
              <div
                key={attempt.id}
                style={{ animationDelay: `${idx * 55}ms` }}
                className="group animate-pop-in bg-[var(--surface-card)] border border-emerald-500/25 hover:border-emerald-500/60 rounded-3xl p-5 space-y-2.5 infi-card-lift"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold mb-1">
                      {attempt.category}
                    </div>
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {attempt.missionTitle}
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#16A34A]/15 text-xs font-bold text-[#16A34A] inline-flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 group-hover-wiggle" /> Completed
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{attempt.artifactSummary}</p>
                <div className="text-xs text-[var(--text-secondary)] pt-2 border-t border-[var(--border-subtle)] space-y-1">
                  <div>
                    <strong className="text-[var(--text-primary)]">Takeaway:</strong> {attempt.learned}
                  </div>
                  <div>
                    <strong className="text-[var(--text-primary)]">Enjoyment:</strong> {attempt.enjoyed} ·{' '}
                    <strong className="text-[var(--text-primary)]">Explore further:</strong>{' '}
                    {attempt.exploreFurther}
                  </div>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('/app/portfolio')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-primary)] hover:underline cursor-pointer"
                  >
                    View in Talent Passport →
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
