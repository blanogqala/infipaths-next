import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  FileUp,
  LineChart as LineChartIcon,
  Plus,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';
import {
  SA_SUBJECTS_FET,
  SA_SUBJECTS_GET,
  SUBJECT_DIAGNOSTICS,
} from '../data/saCurriculumAndCareers';

const ACADEMIC_IMG = '/src/assets/images/academic_intelligence_fun_1796735061899.jpg';

interface DraftExtractedMark {
  subject: string;
  markObtained: number;
  maxMark: number;
}

export default function AcademicsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedTab = searchParams.get('tab') || 'overview';
  const tab = ['overview', 'upload', 'gaps', 'trends', 'plans'].includes(requestedTab) ? requestedTab : 'overview';
  const {
    profile,
    results,
    improvementPlans,
    quizAttempts,
    addAcademicResult,
    deleteAcademicResult,
    saveImprovementPlan,
    togglePlanTask,
    saveQuizAttempt,
  } = useApp();
  const { activeMoodMeta, colorMode } = useTheme();

  // Manual Entry State
  const [grade, setGrade] = useState<number>(profile?.grade || 11);
  const [year, setYear] = useState<number>(2026);
  const [term, setTerm] = useState<number>(1);
  const [subject, setSubject] = useState<string>('Mathematics');
  const [markObtained, setMarkObtained] = useState<string>('');
  const [maxMark, setMaxMark] = useState<string>('100');
  const [notes, setNotes] = useState<string>('');
  const [savingMark, setSavingMark] = useState(false);
  const [markFeedback, setMarkFeedback] = useState('');
  const [markIsError, setMarkIsError] = useState(false);

  // File Upload & Draft Extraction State
  const [extracting, setExtracting] = useState(false);
  const [extractNotice, setExtractNotice] = useState('');
  const [extractIsError, setExtractIsError] = useState(false);
  const [draftMarks, setDraftMarks] = useState<DraftExtractedMark[]>([]);

  // Gap Detection Threshold
  const [attentionThreshold, setAttentionThreshold] = useState<number>(55);

  // Diagnostic Quiz State
  const [quizSubject, setQuizSubject] = useState<string>('Mathematics');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResult, setQuizResult] = useState<{
    score: number;
    total: number;
    weakTopics: string[];
  } | null>(null);

  // New Improvement Plan State
  const [planSubject, setPlanSubject] = useState<string>('Mathematics');
  const [planObjective, setPlanObjective] = useState<string>('');
  const [planSessions, setPlanSessions] = useState<number>(3);
  const [planTargetDate, setPlanTargetDate] = useState<string>('2026-11-15');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const availableSubjects = grade <= 9 ? SA_SUBJECTS_GET : SA_SUBJECTS_FET;

  const subjectStats = useMemo(() => {
    const grouped: Record<string, typeof results> = {};
    for (const r of results) {
      if (!grouped[r.subject]) grouped[r.subject] = [];
      grouped[r.subject].push(r);
    }
    return Object.entries(grouped).map(([sub, list]) => {
      const sorted = [...list].sort((a, b) => a.year - b.year || a.term - b.term);
      const latest = sorted[sorted.length - 1];
      const prev = sorted.length >= 2 ? sorted[sorted.length - 2] : null;
      const avg = Math.round(sorted.reduce((s, x) => s + x.percentage, 0) / sorted.length);
      const delta = prev ? latest.percentage - prev.percentage : 0;
      return { subject: sub, sorted, latest, prev, avg, delta };
    });
  }, [results]);

  const overallAverage = useMemo(() => {
    if (results.length === 0) return null;
    return Math.round(results.reduce((s, r) => s + r.percentage, 0) / results.length);
  }, [results]);

  const markBasedIndicators = useMemo(() => {
    return subjectStats.filter(
      (s) => s.latest.percentage < attentionThreshold || s.delta <= -5
    );
  }, [subjectStats, attentionThreshold]);

  const improvingSubjects = useMemo(
    () => subjectStats.filter((s) => s.delta >= 4),
    [subjectStats]
  );

  const termChartData = useMemo(() => {
    const map: Record<string, Record<string, string | number>> = {};
    const sorted = [...results].sort((a, b) => a.year - b.year || a.term - b.term);
    for (const r of sorted) {
      const label = `${r.year} T${r.term}`;
      if (!map[label]) map[label] = { period: label };
      map[label][r.subject] = r.percentage;
    }
    return Object.values(map);
  }, [results]);

  const subjectNamesInResults = useMemo(
    () => Array.from(new Set(results.map((r) => r.subject))),
    [results]
  );

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const obtained = Number(markObtained);
    const max = Number(maxMark) || 100;
    if (Number.isNaN(obtained) || obtained < 0 || max <= 0 || obtained > max) {
      setMarkIsError(true);
      setMarkFeedback('Please enter a valid mark obtained between 0 and the maximum mark.');
      return;
    }
    setSavingMark(true);
    setMarkFeedback('');
    setMarkIsError(false);
    try {
      const pct = Math.round((obtained / max) * 100);
      await addAcademicResult({
        grade,
        year,
        term,
        subject,
        markObtained: obtained,
        maxMark: max,
        percentage: pct,
        source: 'manual',
        notes: notes.trim(),
      });
      setMarkObtained('');
      setNotes('');
      setMarkFeedback(`Saved ${subject} Term ${term} (${pct}%).`);
    } finally {
      setSavingMark(false);
    }
  };

  const handleReportUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setExtractNotice('');
    setExtractIsError(false);
    setDraftMarks([]);

    const allowed = ['application/pdf', 'image/jpeg', 'image/png'];
    if (!allowed.includes(file.type)) {
      setExtractIsError(true);
      setExtractNotice('Please select a PDF, JPG, or PNG report file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setExtractIsError(true);
      setExtractNotice('File exceeds 5 MB limit. Please upload a smaller scan or enter marks manually.');
      return;
    }

    setExtracting(true);
    try {
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const str = String(reader.result || '');
          const idx = str.indexOf(',');
          resolve(idx >= 0 ? str.slice(idx + 1) : str);
        };
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
      });

      const resp = await fetch('/api/academic/extract-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mimeType: file.type, base64Data }),
      });

      const data = await resp.json();
      if (data.extracted && Array.isArray(data.draftMarks) && data.draftMarks.length > 0) {
        if (data.grade) setGrade(data.grade);
        if (data.year) setYear(data.year);
        if (data.term) setTerm(data.term);
        setDraftMarks(data.draftMarks);
        setExtractNotice('Draft marks extracted below. Please review and confirm each mark before saving.');
      } else {
        setExtractIsError(true);
        setExtractNotice(
          data.reason ||
            'Automatic extraction is unavailable right now. Please enter your marks manually below.'
        );
      }
    } catch {
      setExtractIsError(true);
      setExtractNotice('Could not process that file. Please enter your marks manually below.');
    } finally {
      setExtracting(false);
    }
  };

  const handleConfirmDraftMarks = async () => {
    setSavingMark(true);
    try {
      for (const d of draftMarks) {
        const pct = Math.min(100, Math.max(0, Math.round((d.markObtained / (d.maxMark || 100)) * 100)));
        await addAcademicResult({
          grade,
          year,
          term,
          subject: d.subject,
          markObtained: d.markObtained,
          maxMark: d.maxMark || 100,
          percentage: pct,
          source: 'report_extract',
          notes: 'Confirmed from uploaded report draft',
        });
      }
      setDraftMarks([]);
      setExtractIsError(false);
      setExtractNotice('Confirmed draft marks saved to your Academic Overview.');
      setSearchParams({ tab: 'overview' });
    } finally {
      setSavingMark(false);
    }
  };

  const handleSubmitQuiz = async () => {
    const questions = SUBJECT_DIAGNOSTICS[quizSubject] || [];
    if (questions.length === 0) return;
    let score = 0;
    const weakTopics: string[] = [];
    questions.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) {
        score += 1;
      } else {
        weakTopics.push(q.topic);
      }
    });
    setQuizResult({ score, total: questions.length, weakTopics });
    await saveQuizAttempt({
      subject: quizSubject,
      score,
      total: questions.length,
      weakTopics,
    });
  };

  const handleCreatePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!planObjective.trim()) return;
    await saveImprovementPlan({
      subject: planSubject,
      reason: `Personal focus plan for ${planSubject}`,
      objective: planObjective.trim(),
      weeklySessions: planSessions,
      revisionActivities: [
        `Work through 5 worked examples in ${planSubject}`,
        'Review past test errors and write summary notes',
      ],
      resources: ['DBE Mind the Gap Study Guide', 'Teacher consultation / peer study group'],
      targetDate: planTargetDate,
      tasks: [
        { id: `pt-${Date.now()}-1`, title: `Complete ${planSubject} diagnostic quiz`, completed: false },
        { id: `pt-${Date.now()}-2`, title: 'Finish first weekly revision block', completed: false },
        { id: `pt-${Date.now()}-3`, title: 'Check progress with a practice paper', completed: false },
      ],
    });
    setPlanObjective('');
  };

  const CHART_COLORS = [
    activeMoodMeta.primary,
    colorMode === 'dark' ? activeMoodMeta.rose : activeMoodMeta.deep,
    '#0284C7',
    '#F59E0B',
    '#16A34A',
    activeMoodMeta.coral,
  ];
  const axisStroke = colorMode === 'dark' ? '#CBD5E1' : '#64748B';
  const gridStroke = colorMode === 'dark' ? 'rgba(252,165,165,0.12)' : '#E2E8F0';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            <LineChartIcon className="w-6 h-6 text-[var(--brand-primary)]" />
            Academic Intelligence
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Optional mark tracking, early learning gap detection, term trends, and encouraging
            weekly study plans.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[var(--surface-pill)] rounded-2xl self-start">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'upload', label: 'Add / Upload Marks' },
            { id: 'plans', label: 'Improvement & Learning Gaps' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSearchParams({ tab: t.id })}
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

      {/* Friendly Academic Intelligence Visual Banner */}
      {tab === 'overview' && (
        <div className="bg-gradient-to-r from-rose-50 via-white to-amber-50/70 dark:from-[#2C1016] dark:via-[#210D11] dark:to-[#281A10] border border-rose-200 dark:border-rose-800/40 rounded-3xl overflow-hidden grid md:grid-cols-12 items-center shadow-xs">
          <div className="md:col-span-7 p-6">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[11px] font-bold mb-2">
              Academic Intelligence &amp; Detection
            </span>
            <h2 className="text-xl font-extrabold text-[var(--text-primary)] mb-1.5">
              Spot trends early and celebrate every step forward
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              Track term marks optionally, take quick CAPS diagnostic checks, and turn tricky
              topics into clear weekly study wins.
            </p>
          </div>
          <div className="md:col-span-5 bg-amber-50/60 dark:bg-black/20 min-h-[155px] flex items-center justify-center">
            {!heroImgFailed ? (
              <img
                src={ACADEMIC_IMG}
                alt="South African learner celebrating rising academic charts and study milestones"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover max-h-48"
              />
            ) : (
              <LineChartIcon className="w-10 h-10 text-[var(--brand-primary)] animate-float-slow" />
            )}
          </div>
        </div>
      )}

      {/* Empty State when no marks exist */}
      {results.length === 0 && tab === 'overview' && (
        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto">
          <BookOpen className="w-10 h-10 text-[var(--brand-primary)] mx-auto mb-3 animate-float-slow" />
          <h2 className="text-xl font-bold text-[var(--text-primary)] mb-2">
            Your academic journey starts here.
          </h2>
          <p className="text-sm text-[var(--text-secondary)] mb-6 leading-relaxed">
            Entering school marks is completely optional. Whenever you want to spot study gaps or
            track progress across terms, you can upload a report for review or enter marks
            manually.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setSearchParams({ tab: 'upload' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-sm font-semibold cursor-pointer"
            >
              <FileUp className="w-4 h-4" />
              Upload My Results
            </button>
            <button
              type="button"
              onClick={() => setSearchParams({ tab: 'upload' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-strong)] hover:border-[var(--brand-primary)] text-[var(--text-primary)] text-sm font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Enter Marks Manually
            </button>
          </div>
        </div>
      )}

      {/* Academic Overview */}
      {results.length > 0 && tab === 'overview' && (
        <div className="space-y-6 animate-pop-in">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="group bg-gradient-to-br from-rose-50 via-white to-red-50/70 dark:from-[#2C1016] dark:to-[#210D11] border border-rose-200 dark:border-rose-800/40 rounded-3xl p-5 infi-card-lift">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-rose-700 dark:text-rose-300">
                  Overall Average
                </div>
                <Sparkles className="w-4 h-4 text-rose-500 group-hover-wiggle" />
              </div>
              <div className="text-3xl font-extrabold text-[var(--text-primary)] mt-1.5 font-mono tabular-nums">
                {overallAverage}%
              </div>
              <div className="text-xs text-[var(--text-secondary)] mt-1">
                Across {subjectStats.length} tracked subjects
              </div>
            </div>
            <div className="group bg-gradient-to-br from-emerald-50 via-white to-teal-50/70 dark:from-[#0F261B] dark:to-[#0E2221] border border-emerald-200 dark:border-emerald-800/40 rounded-3xl p-5 infi-card-lift">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  Subjects Improving
                </div>
                <TrendingUp className="w-4 h-4 text-emerald-500 group-hover-wiggle" />
              </div>
              <div className="text-3xl font-extrabold text-[#16A34A] mt-1.5 font-mono tabular-nums">
                {improvingSubjects.length}
              </div>
              <div className="text-xs text-[var(--text-secondary)] mt-1 truncate">
                {improvingSubjects.length > 0
                  ? improvingSubjects.map((s) => s.subject).join(', ')
                  : 'Add multi-term marks to track gains'}
              </div>
            </div>
            <div className="group bg-gradient-to-br from-amber-50 via-white to-orange-50/70 dark:from-[#281A10] dark:to-[#28120C] border border-amber-200 dark:border-amber-800/40 rounded-3xl p-5 infi-card-lift">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-amber-700 dark:text-amber-300">
                  Focus Opportunities
                </div>
                <Target className="w-4 h-4 text-amber-500 group-hover-wiggle" />
              </div>
              <div className="text-3xl font-extrabold text-[#F59E0B] mt-1.5 font-mono tabular-nums">
                {markBasedIndicators.length}
              </div>
              <div className="text-xs text-[var(--text-secondary)] mt-1 truncate">
                {markBasedIndicators.length > 0
                  ? markBasedIndicators.map((s) => s.subject).join(', ')
                  : 'All tracked subjects steady'}
              </div>
            </div>
          </div>

          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl overflow-hidden">
            <div className="p-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">Subject Breakdown</h2>
              <button
                type="button"
                onClick={() => setSearchParams({ tab: 'upload' })}
                className="text-xs font-semibold text-[var(--brand-primary)] hover:underline cursor-pointer"
              >
                + Add Mark
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[var(--surface-subtle)] border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                  <tr>
                    <th className="p-3.5 font-semibold">Subject</th>
                    <th className="p-3.5 font-semibold">Latest Term</th>
                    <th className="p-3.5 font-semibold text-right">Latest Mark</th>
                    <th className="p-3.5 font-semibold text-right">Subject Avg</th>
                    <th className="p-3.5 font-semibold">Momentum</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {subjectStats.map((s) => (
                    <tr key={s.subject} className="hover:bg-[var(--surface-subtle)]">
                      <td className="p-3.5 font-semibold text-[var(--text-primary)]">{s.subject}</td>
                      <td className="p-3.5 text-[var(--text-secondary)]">
                        Gr {s.latest.grade} · {s.latest.year} Term {s.latest.term}
                      </td>
                      <td className="p-3.5 text-right font-mono font-bold text-[var(--text-primary)] tabular-nums">
                        {s.latest.percentage}%
                      </td>
                      <td className="p-3.5 text-right font-mono text-[var(--text-secondary)] tabular-nums">
                        {s.avg}%
                      </td>
                      <td className="p-3.5">
                        {s.prev ? (
                          <span
                            className={`font-semibold ${
                              s.delta >= 0 ? 'text-[#16A34A]' : 'text-[#F59E0B]'
                            }`}
                          >
                            {s.delta >= 0 ? `+${s.delta}% gain` : `${s.delta}% change — review topics`}
                          </span>
                        ) : (
                          <span className="text-[var(--text-muted)]">Baseline entry</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Upload & Manual Entry Tab */}
      {tab === 'upload' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-3">
              <h2 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
                <FileUp className="w-4 h-4 text-[var(--brand-primary)]" />
                Optional Report Upload (PDF, JPG, PNG)
              </h2>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Reports stay private and are never shared publicly. If AI document extraction is
                configured, draft marks appear for your review before saving.
              </p>
              <label className="block border-2 border-dashed border-[var(--border-strong)] hover:border-[var(--brand-primary)] rounded-2xl p-5 text-center cursor-pointer transition-colors">
                <input
                  type="file"
                  accept=".pdf,image/jpeg,image/png"
                  onChange={handleReportUpload}
                  className="hidden"
                />
                <span className="text-xs font-semibold text-[var(--brand-primary)]">
                  {extracting ? 'Reading document...' : 'Choose Report File (Max 5 MB)'}
                </span>
              </label>

              {extractNotice && (
                <div
                  className={`p-3 rounded-2xl text-xs flex items-start gap-2 ${
                    extractIsError
                      ? 'bg-amber-500/10 border border-amber-500/40 text-[#B45309] dark:text-[#FBBF24]'
                      : 'bg-[#16A34A]/10 border border-[#16A34A]/30 text-[#16A34A]'
                  }`}
                >
                  {extractIsError && <AlertCircle className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />}
                  <span>{extractNotice}</span>
                </div>
              )}

              {draftMarks.length > 0 && (
                <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    Review & Confirm Extracted Draft Marks
                  </div>
                  {draftMarks.map((d, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                      <input
                        type="text"
                        value={d.subject}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftMarks((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, subject: val } : item))
                          );
                        }}
                        className="col-span-7 px-2.5 py-1.5 rounded-xl border infi-input text-xs"
                      />
                      <input
                        type="number"
                        value={d.markObtained}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setDraftMarks((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, markObtained: val } : item
                            )
                          );
                        }}
                        className="col-span-5 px-2.5 py-1.5 rounded-xl border infi-input text-xs font-mono"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    disabled={savingMark}
                    onClick={handleConfirmDraftMarks}
                    className="w-full py-2 rounded-2xl bg-[#16A34A] text-white text-xs font-semibold cursor-pointer"
                  >
                    Confirm & Save {draftMarks.length} Marks
                  </button>
                </div>
              )}
            </div>

            <form
              onSubmit={handleManualSubmit}
              className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-4"
            >
              <h2 className="text-base font-bold text-[var(--text-primary)]">Manual Mark Entry</h2>
              {markFeedback && (
                <div
                  className={`p-3 rounded-2xl text-xs flex items-center gap-2 ${
                    markIsError
                      ? 'bg-amber-500/10 border border-amber-500/40 text-[#B45309] dark:text-[#FBBF24]'
                      : 'bg-[#16A34A]/10 border border-[#16A34A]/30 text-[#16A34A]'
                  }`}
                >
                  {markIsError && <AlertCircle className="w-4 h-4 text-[#F59E0B] shrink-0" />}
                  <span>{markFeedback}</span>
                </div>
              )}
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Grade
                  </label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(Number(e.target.value))}
                    className="w-full px-2.5 py-2 rounded-2xl border infi-input text-xs"
                  >
                    {[8, 9, 10, 11, 12].map((g) => (
                      <option key={g} value={g}>
                        Gr {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Year
                  </label>
                  <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full px-2.5 py-2 rounded-2xl border infi-input text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Term
                  </label>
                  <select
                    value={term}
                    onChange={(e) => setTerm(Number(e.target.value))}
                    className="w-full px-2.5 py-2 rounded-2xl border infi-input text-xs"
                  >
                    {[1, 2, 3, 4].map((t) => (
                      <option key={t} value={t}>
                        Term {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                  Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                >
                  {availableSubjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Mark Obtained *
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={markObtained}
                    onChange={(e) => setMarkObtained(e.target.value)}
                    placeholder="e.g., 64"
                    className="w-full px-3 py-2 rounded-2xl border infi-input text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                    Maximum Mark
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={maxMark}
                    onChange={(e) => setMaxMark(e.target.value)}
                    className="w-full px-3 py-2 rounded-2xl border infi-input text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                  Note (Optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Geometry & trigonometry test"
                  className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                />
              </div>

              <button
                type="submit"
                disabled={savingMark}
                className="w-full py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
              >
                {savingMark ? 'Saving...' : 'Save Mark'}
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5">
            <h2 className="text-base font-bold text-[var(--text-primary)] mb-3">
              Recorded Marks ({results.length})
            </h2>
            {results.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">No marks recorded yet.</p>
            ) : (
              <div className="divide-y divide-[var(--border-subtle)]">
                {results.map((r) => (
                  <div key={r.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">
                        {r.subject} · Gr {r.grade} · {r.year} Term {r.term}
                      </div>
                      {r.notes && <div className="text-[var(--text-muted)] mt-0.5">{r.notes}</div>}
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono font-bold text-[var(--text-primary)] tabular-nums">
                        {r.markObtained}/{r.maxMark} ({r.percentage}%)
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteAcademicResult(r.id)}
                        className="p-1.5 rounded-xl text-[var(--text-muted)] hover:text-[var(--brand-primary)] hover:bg-[var(--surface-tint)] cursor-pointer"
                        aria-label="Delete mark"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Learning Gap Detection & Diagnostic Quizzes */}
      {(tab === 'plans' || tab === 'gaps') && (
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-4">
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                1. Mark-Based Early Signals
              </h2>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                A low or dipping mark is only an early indicator—not a final judgement and not a
                confirmed topic gap. Adjust your focus threshold below:
              </p>
              <div>
                <div className="flex justify-between text-xs font-semibold text-[var(--text-primary)] mb-1">
                  <span>Attention Threshold</span>
                  <span className="font-mono text-[var(--brand-primary)]">
                    {attentionThreshold}%
                  </span>
                </div>
                <input
                  type="range"
                  min={40}
                  max={75}
                  step={5}
                  value={attentionThreshold}
                  onChange={(e) => setAttentionThreshold(Number(e.target.value))}
                  className="w-full accent-[var(--brand-primary)]"
                />
              </div>

              {results.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)]">
                  Add term marks to see mark-based indicators, or jump straight to a diagnostic quiz
                  on the right.
                </p>
              ) : markBasedIndicators.length === 0 ? (
                <div className="p-3 rounded-2xl bg-[#16A34A]/10 border border-[#16A34A]/30 text-xs text-[#16A34A]">
                  None of your tracked subjects are below {attentionThreshold}% or declining steeply.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {markBasedIndicators.map((s) => (
                    <div
                      key={s.subject}
                      className="p-3.5 rounded-2xl bg-[var(--surface-tint)] border border-[var(--border-tint)] text-xs"
                    >
                      <div className="flex items-center justify-between font-bold text-[var(--brand-ink)]">
                        <span>{s.subject}</span>
                        <span className="font-mono tabular-nums">{s.latest.percentage}%</span>
                      </div>
                      <p className="text-[var(--text-secondary)] mt-1">
                        {s.delta <= -5
                          ? `Mark-based signal: dipped by ${Math.abs(s.delta)}% since previous term.`
                          : `Mark-based signal: currently under your ${attentionThreshold}% focus target.`}
                      </p>
                      {SUBJECT_DIAGNOSTICS[s.subject] && (
                        <button
                          type="button"
                          onClick={() => {
                            setQuizSubject(s.subject);
                            setQuizAnswers({});
                            setQuizResult(null);
                          }}
                          className="mt-2 font-semibold text-[var(--brand-primary)] hover:underline cursor-pointer"
                        >
                          Pinpoint topic gaps with {s.subject} quiz →
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {quizAttempts.length > 0 && (
              <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-2.5">
                <h3 className="text-sm font-bold text-[var(--text-primary)]">
                  Confirmed Topic Gap Checks
                </h3>
                {quizAttempts.slice(0, 4).map((qa) => (
                  <div
                    key={qa.id}
                    className="text-xs border-b border-[var(--border-subtle)] pb-2 last:border-0"
                  >
                    <div className="font-semibold text-[var(--text-primary)]">
                      {qa.subject} · {qa.score}/{qa.total} correct
                    </div>
                    <div className="text-[var(--text-secondary)] mt-0.5">
                      {qa.weakTopics.length > 0
                        ? `Topics to revise: ${qa.weakTopics.join(', ')}`
                        : 'All diagnostic topics answered correctly.'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-7 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[var(--text-primary)]">
                  2. Subject Diagnostic Quiz (Confirmed Topic Gaps)
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Short check to pinpoint exact CAPS concepts worth revising.
                </p>
              </div>
              <select
                value={quizSubject}
                onChange={(e) => {
                  setQuizSubject(e.target.value);
                  setQuizAnswers({});
                  setQuizResult(null);
                }}
                className="px-3 py-2 rounded-2xl border infi-input text-xs font-semibold"
              >
                {Object.keys(SUBJECT_DIAGNOSTICS).map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-4">
              {(SUBJECT_DIAGNOSTICS[quizSubject] || []).map((q, idx) => (
                <div
                  key={q.id}
                  className="p-4 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] space-y-2.5"
                >
                  <div className="text-[11px] font-semibold text-[var(--brand-ink)]">{q.topic}</div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {idx + 1}. {q.question}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const picked = quizAnswers[q.id] === optIdx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`px-3.5 py-2.5 rounded-2xl border text-left text-xs font-semibold cursor-pointer active:scale-95 transition-all ${
                            picked
                              ? 'bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-coral)] border-transparent text-white shadow-xs scale-[1.01]'
                              : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--brand-primary)] hover:-translate-y-0.5'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizResult && (
                    <div className="text-xs text-[var(--text-secondary)] pt-1 animate-pop-in">
                      <strong className="text-[var(--text-primary)]">Explanation:</strong>{' '}
                      {q.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {quizResult && (
              <div className="animate-pop-in p-4 rounded-2xl bg-gradient-to-r from-[var(--surface-tint)] to-emerald-50/70 dark:to-emerald-950/20 border border-[var(--border-tint)] space-y-2">
                <div className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[var(--brand-primary)] animate-float" />
                  Diagnostic Result: {quizResult.score}/{quizResult.total}
                </div>
                <p className="text-xs text-[var(--text-secondary)]">
                  {quizResult.weakTopics.length > 0
                    ? `Confirmed topics to prioritise next: ${quizResult.weakTopics.join(', ')}.`
                    : 'Great grasp of these core concepts!'}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={handleSubmitQuiz}
              className="px-5 py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-xs font-semibold cursor-pointer active:scale-95 transition-transform"
            >
              Check Diagnostic Answers
            </button>
          </div>
        </div>
      )}

      {/* Term Trends (Recharts) */}
      {(tab === 'overview' || tab === 'trends') && (
        <div className="space-y-6">
          {results.length < 2 ? (
            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-8 text-center">
              <AlertCircle className="w-8 h-8 text-[#F59E0B] mx-auto mb-2" />
              <h2 className="text-base font-bold text-[var(--text-primary)] mb-1">
                Not enough term records for trends yet
              </h2>
              <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto">
                Add marks from at least two terms or subjects to unlock Term 1–4 progress charts and
                plain-language summaries.
              </p>
            </div>
          ) : (
            <>
              <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-2">
                <h2 className="text-base font-bold text-[var(--text-primary)]">
                  Plain-Language Progress Summary
                </h2>
                <div className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                  {subjectStats
                    .filter((s) => s.sorted.length >= 2)
                    .map((s) => {
                      const first = s.sorted[0];
                      const last = s.sorted[s.sorted.length - 1];
                      const diff = last.percentage - first.percentage;
                      return (
                        <p key={s.subject}>
                          • Your <strong className="text-[var(--text-primary)]">{s.subject}</strong>{' '}
                          mark{' '}
                          {diff >= 0
                            ? `increased from ${first.percentage}%`
                            : `shifted from ${first.percentage}%`}{' '}
                          in Term {first.term} ({first.year}) to{' '}
                          <strong className="text-[var(--text-primary)]">{last.percentage}%</strong>{' '}
                          in Term {last.term} ({last.year}).
                        </p>
                      );
                    })}
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5">
                  <h3 className="text-sm font-bold text-[var(--text-primary)] mb-4">
                    Term-by-Term Progress (%)
                  </h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={termChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                        <XAxis dataKey="period" tick={{ fontSize: 11, fill: axisStroke }} />
                        <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: axisStroke }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: colorMode === 'dark' ? '#210D11' : '#FFFFFF',
                            borderColor: colorMode === 'dark' ? '#FCA5A544' : '#E2E8F0',
                            borderRadius: '12px',
                            fontSize: '12px',
                          }}
                        />
                        <Legend wrapperStyle={{ fontSize: '11px' }} />
                        {subjectNamesInResults.slice(0, 6).map((sub, i) => (
                          <Line
                            key={sub}
                            type="monotone"
                            dataKey={sub}
                            stroke={CHART_COLORS[i % CHART_COLORS.length]}
                            strokeWidth={2}
                            dot={{ r: 4 }}
                            connectNulls
                          />
                        ))}
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5">
                  <h3 className="text-sm font-bold text-[var(--text-primary)] mb-4">
                    Latest Subject Comparison (%)
                  </h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={subjectStats.map((s) => ({
                          subject: s.subject.split(' ').slice(0, 2).join(' '),
                          percentage: s.latest.percentage,
                        }))}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                        <XAxis dataKey="subject" tick={{ fontSize: 11, fill: axisStroke }} />
                        <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: axisStroke }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: colorMode === 'dark' ? '#210D11' : '#FFFFFF',
                            borderColor: colorMode === 'dark' ? '#FCA5A544' : '#E2E8F0',
                            borderRadius: '12px',
                            fontSize: '12px',
                          }}
                        />
                        <Bar
                          dataKey="percentage"
                          fill={activeMoodMeta.primary}
                          radius={[6, 6, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Personalised Improvement Plans */}
      {tab === 'plans' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleCreatePlan}
            className="lg:col-span-5 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-4 self-start"
          >
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Create Subject Improvement Plan
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Build a manageable weekly study plan. Consistent habits improve readiness—no plan
              guarantees specific exam marks.
            </p>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                Subject
              </label>
              <select
                value={planSubject}
                onChange={(e) => setPlanSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
              >
                {availableSubjects.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                Personal Objective *
              </label>
              <input
                type="text"
                required
                value={planObjective}
                onChange={(e) => setPlanObjective(e.target.value)}
                placeholder="e.g., Master linear graphs and factorisation before Term 4"
                className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                  Weekly Sessions
                </label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={planSessions}
                  onChange={(e) => setPlanSessions(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-2xl border infi-input text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                  Target Date
                </label>
                <input
                  type="date"
                  value={planTargetDate}
                  onChange={(e) => setPlanTargetDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-xs font-semibold cursor-pointer"
            >
              Create Editable Plan
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            {improvementPlans.length === 0 ? (
              <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-8 text-center text-xs text-[var(--text-secondary)]">
                No improvement plans yet. Create one on the left for any subject you want to strengthen.
              </div>
            ) : (
              improvementPlans.map((plan, idx) => {
                const done = plan.tasks.filter((t) => t.completed).length;
                const planPct =
                  plan.tasks.length > 0 ? Math.round((done / plan.tasks.length) * 100) : 0;
                return (
                  <div
                    key={plan.id}
                    style={{ animationDelay: `${idx * 55}ms` }}
                    className="animate-pop-in bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--brand-primary)] rounded-3xl p-5 space-y-3 infi-card-lift"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[var(--surface-tint)] text-[11px] font-bold text-[var(--brand-ink)] mb-1">
                          {plan.subject} · {plan.weeklySessions} sessions/week · Target {plan.targetDate}
                        </div>
                        <h3 className="text-base font-bold text-[var(--text-primary)] mt-0.5">
                          {plan.objective}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5">{plan.reason}</p>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-bold tabular-nums">
                        {done}/{plan.tasks.length}
                      </span>
                    </div>

                    <div className="h-2 rounded-full bg-[var(--surface-subtle)] overflow-hidden">
                      <div
                        className="h-full infi-shimmer-bar rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(planPct, 5)}%` }}
                      />
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
                      {plan.tasks.map((task) => (
                        <label
                          key={task.id}
                          className="flex items-center gap-2.5 text-xs text-[var(--text-secondary)] cursor-pointer py-1.5 px-2 rounded-xl hover:bg-[var(--surface-subtle)] transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => togglePlanTask(plan.id, task.id)}
                            className="accent-[var(--brand-primary)] w-4 h-4 cursor-pointer"
                          />
                          <span className={task.completed ? 'line-through text-[var(--text-muted)]' : ''}>
                            {task.title}
                          </span>
                          {task.completed && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] animate-pop-in" />
                          )}
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
