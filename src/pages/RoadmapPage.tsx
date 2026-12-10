import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Compass, Map as MapIcon, Plus, ShieldCheck, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CAREERS_LIBRARY } from '../data/saCurriculumAndCareers';

const ROADMAP_IMG = '/src/assets/images/roadmap_future_illustration_1796410215201.jpg';

export default function RoadmapPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'goals';
  const prefillGoal = searchParams.get('goal') || '';
  const prefillCareerId = searchParams.get('careerId') || '';

  const { profile, roadmaps, saveRoadmap, toggleRoadmapTask } = useApp();
  const activeRoadmap = roadmaps[0];

  const [careerGoal, setCareerGoal] = useState(
    prefillGoal || activeRoadmap?.careerGoal || 'Become a Software Developer'
  );
  const [careerId, setCareerId] = useState(
    prefillCareerId || activeRoadmap?.careerId || 'software-developer'
  );
  const [grade, setGrade] = useState<number>(activeRoadmap?.grade || profile?.grade || 10);
  const [academicGoals, setAcademicGoals] = useState(
    activeRoadmap?.academicGoals || 'Build steady weekly revision habits across core subjects.'
  );
  const [fundingNotes, setFundingNotes] = useState(
    activeRoadmap?.fundingNotes || 'Research NSFAS and university/TVET bursary windows early.'
  );
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('2026-11-30');
  const [saving, setSaving] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (prefillGoal) {
      setCareerGoal(prefillGoal.startsWith('Become') ? prefillGoal : `Explore ${prefillGoal}`);
      if (prefillCareerId) setCareerId(prefillCareerId);
    }
  }, [prefillGoal, prefillCareerId]);

  const matchedCareer = CAREERS_LIBRARY.find((c) => c.id === careerId) || CAREERS_LIBRARY[0];

  const handleGenerateOrSaveRoadmap = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const isFetPrep = grade <= 9;
      const defaultTasks = activeRoadmap?.tasks?.length
        ? activeRoadmap.tasks
        : [
            ...(isFetPrep
              ? [
                  {
                    id: `rt-${Date.now()}-fet`,
                    title: `Select Grade 10 FET subjects aligned to ${matchedCareer.title}`,
                    targetDate: '2026-10-15',
                    phase: 'Grade 10 Subject Planning',
                    completed: false,
                  },
                ]
              : []),
            {
              id: `rt-${Date.now()}-1`,
              title: `Complete a Career Mission Lab challenge related to ${matchedCareer.category}`,
              targetDate: '2026-10-30',
              phase: 'Experience',
              completed: false,
            },
            {
              id: `rt-${Date.now()}-2`,
              title: 'Research 2 universities and 1 TVET / diploma pathway',
              targetDate: '2026-11-15',
              phase: 'Institutions',
              completed: false,
            },
          ];

      await saveRoadmap({
        ...(activeRoadmap?.id ? { id: activeRoadmap.id } : {}),
        careerGoal: careerGoal.trim(),
        careerId: matchedCareer.id,
        grade,
        academicGoals: academicGoals.trim(),
        subjectPlanning: matchedCareer.recommendedSubjects,
        skillsToDevelop: matchedCareer.usefulSkills,
        qualificationsToExplore: matchedCareer.qualificationPathways.slice(0, 3),
        institutionsToResearch: matchedCareer.possibleInstitutions.slice(0, 4),
        fundingNotes: fundingNotes.trim(),
        planBPathways: [
          `TVET College or University of Technology National Diploma in ${matchedCareer.category}`,
          'Extended Curriculum Programme (ECP) / Bridging Year for extra academic support',
          'Accredited SETA Learnership or Apprenticeship paired with a Talent Passport portfolio',
        ],
        tasks: defaultTasks,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRoadmap || !newTaskTitle.trim()) return;
    await saveRoadmap({
      ...activeRoadmap,
      tasks: [
        ...activeRoadmap.tasks,
        {
          id: `rt-${Date.now()}`,
          title: newTaskTitle.trim(),
          targetDate: newTaskDate,
          phase: grade <= 9 ? 'FET & Career Prep' : 'Action Step',
          completed: false,
        },
      ],
    });
    setNewTaskTitle('');
  };

  const tasks = activeRoadmap?.tasks || [];
  const completedCount = tasks.filter((t) => t.completed).length;
  const pct = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            <MapIcon className="w-6 h-6 text-[var(--brand-primary)]" />
            My Future Roadmap
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Personalised milestones for Grade {grade} with resilient Plan B pathways—every learner
            has multiple ways forward.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[var(--surface-pill)] rounded-2xl self-start">
          {[
            { id: 'goals', label: 'My Goals & Plan' },
            { id: 'progress', label: `Milestones (${pct}%)` },
            { id: 'planb', label: 'Alternative Pathways (Plan B)' },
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

      {/* Header Visual Banner */}
      <div className="bg-gradient-to-r from-teal-50 via-white to-amber-50/70 dark:from-[#0E2221] dark:via-[#210D11] dark:to-[#281A10] border border-teal-200/80 dark:border-teal-800/40 rounded-3xl overflow-hidden grid md:grid-cols-12 items-stretch shadow-xs">
        <div className="md:col-span-8 p-6 flex flex-col justify-center space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 dark:text-teal-300">
              <Sparkles className="w-3.5 h-3.5 animate-float" />
              {activeRoadmap ? activeRoadmap.careerGoal : 'Create Your Action Roadmap'}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-teal-600 text-white text-xs font-mono font-bold tabular-nums shadow-xs">
              {completedCount}/{tasks.length} steps ({pct}%)
            </span>
          </div>
          <div className="h-3 rounded-full bg-[var(--surface-subtle)] overflow-hidden p-0.5">
            <div
              className="h-full infi-shimmer-bar rounded-full transition-all duration-500"
              style={{ width: `${Math.max(pct, 6)}%` }}
            />
          </div>
          {grade <= 9 && (
            <p className="text-xs text-[var(--text-secondary)] bg-[var(--surface-tint)] border border-[var(--border-tint)] rounded-2xl p-3">
              <strong className="text-[var(--brand-ink)]">
                Grade {grade} FET Subject-Choice Milestone Active:
              </strong>{' '}
              Use your roadmap to prepare for Grade 10 subject selection (especially Mathematics vs
              Mathematical Literacy and key electives).
            </p>
          )}
        </div>
        <div className="md:col-span-4 bg-[var(--surface-subtle)] min-h-[140px] flex items-center justify-center">
          {!imgFailed ? (
            <img
              src={ROADMAP_IMG}
              alt="Stepping stones future roadmap illustration"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover max-h-48"
            />
          ) : (
            <Compass className="w-10 h-10 text-[var(--brand-primary)] animate-float-slow" />
          )}
        </div>
      </div>

      {tab === 'goals' && (
        <div className="grid lg:grid-cols-12 gap-6 animate-pop-in">
          <form
            onSubmit={handleGenerateOrSaveRoadmap}
            className="lg:col-span-5 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-4 self-start"
          >
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Configure Roadmap Goal
            </h2>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                Target Career Anchor
              </label>
              <select
                value={careerId}
                onChange={(e) => {
                  const chosen = CAREERS_LIBRARY.find((c) => c.id === e.target.value);
                  setCareerId(e.target.value);
                  if (chosen) setCareerGoal(`Become a ${chosen.title}`);
                }}
                className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
              >
                {CAREERS_LIBRARY.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title} ({c.category})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                Personal Goal Statement
              </label>
              <input
                type="text"
                value={careerGoal}
                onChange={(e) => setCareerGoal(e.target.value)}
                className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                Current Grade
              </label>
              <select
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
              >
                {[8, 9, 10, 11, 12].map((g) => (
                  <option key={g} value={g}>
                    Grade {g}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                Academic Goals
              </label>
              <textarea
                rows={2}
                value={academicGoals}
                onChange={(e) => setAcademicGoals(e.target.value)}
                className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                Funding Research Notes
              </label>
              <textarea
                rows={2}
                value={fundingNotes}
                onChange={(e) => setFundingNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-xs font-semibold cursor-pointer disabled:opacity-60 active:scale-95 transition-transform"
            >
              {saving
                ? 'Saving Roadmap...'
                : activeRoadmap
                ? 'Update My Roadmap'
                : 'Generate My Roadmap'}
            </button>
          </form>

          <div className="lg:col-span-7 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-6 space-y-5 text-xs">
            <h2 className="text-base font-bold text-[var(--text-primary)]">Roadmap Blueprint</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-sky-950/25 border border-sky-200 dark:border-sky-800/40 infi-card-lift">
                <div className="font-bold text-sky-700 dark:text-sky-300 mb-1.5">Subject Planning</div>
                <ul className="space-y-1 text-[var(--text-secondary)] list-disc pl-4">
                  {(activeRoadmap?.subjectPlanning || matchedCareer.recommendedSubjects).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/40 infi-card-lift">
                <div className="font-bold text-amber-700 dark:text-amber-300 mb-1.5">Skills to Develop</div>
                <ul className="space-y-1 text-[var(--text-secondary)] list-disc pl-4">
                  {(activeRoadmap?.skillsToDevelop || matchedCareer.usefulSkills).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-purple-50/70 dark:bg-purple-950/25 border border-purple-200 dark:border-purple-800/40 infi-card-lift">
                <div className="font-bold text-purple-700 dark:text-purple-300 mb-1.5">
                  Qualifications to Explore
                </div>
                <ul className="space-y-1 text-[var(--text-secondary)] list-disc pl-4">
                  {(activeRoadmap?.qualificationsToExplore || matchedCareer.qualificationPathways).map(
                    (q) => (
                      <li key={q}>{q}</li>
                    )
                  )}
                </ul>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-800/40 infi-card-lift">
                <div className="font-bold text-emerald-700 dark:text-emerald-300 mb-1.5">
                  Institutions to Research
                </div>
                <ul className="space-y-1 text-[var(--text-secondary)] list-disc pl-4">
                  {(activeRoadmap?.institutionsToResearch || matchedCareer.possibleInstitutions).map(
                    (i) => (
                      <li key={i}>{i}</li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'progress' && (
        <div className="animate-pop-in bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-6 space-y-5">
          <form onSubmit={handleAddTask} className="flex flex-wrap gap-2">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="Add a custom milestone task..."
              className="flex-1 min-w-[220px] px-3.5 py-2 rounded-2xl border infi-input text-xs"
            />
            <input
              type="date"
              value={newTaskDate}
              onChange={(e) => setNewTaskDate(e.target.value)}
              className="px-3 py-2 rounded-2xl border infi-input text-xs"
            />
            <button
              type="submit"
              disabled={!activeRoadmap}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[var(--brand-primary)] text-white text-xs font-semibold cursor-pointer disabled:opacity-50 active:scale-95 transition-transform"
            >
              <Plus className="w-3.5 h-3.5" /> Add Milestone
            </button>
          </form>

          {!activeRoadmap ? (
            <p className="text-xs text-[var(--text-muted)]">
              Save your roadmap goal first on the &ldquo;My Goals &amp; Plan&rdquo; tab to unlock
              editable milestone tracking.
            </p>
          ) : (
            <div className="space-y-2">
              {tasks.map((task) => (
                <label
                  key={task.id}
                  className={`p-3 rounded-2xl border flex items-center justify-between gap-3 text-xs cursor-pointer transition-all ${
                    task.completed
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-500/30'
                      : 'bg-[var(--surface-subtle)]/60 border-[var(--border-subtle)] hover:border-[var(--brand-primary)]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleRoadmapTask(activeRoadmap.id, task.id)}
                      className="accent-[var(--brand-primary)] w-4 h-4 cursor-pointer"
                    />
                    <div>
                      <div
                        className={`font-semibold transition-colors ${
                          task.completed
                            ? 'line-through text-[var(--text-muted)]'
                            : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {task.title}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {task.phase} · Target {task.targetDate}
                      </div>
                    </div>
                  </div>
                  {task.completed && (
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 animate-pop-in" />
                  )}
                </label>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'planb' && (
        <div className="animate-pop-in bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
            <ShieldCheck className="w-5 h-5 animate-float-slow" />
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Plan B: Alternative &amp; Resilient Pathways
            </h2>
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            Your future is never locked out by a single exam or mark. South Africa offers multiple
            stepping-stone routes toward meaningful work in {matchedCareer.category}:
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {(
              activeRoadmap?.planBPathways || [
                `TVET College NC(V) or NATED diploma connected to ${matchedCareer.category}`,
                'University Extended Curriculum Programme (ECP) or bridging certificate',
                'Accredited SETA Learnership / Apprenticeship paired with practical projects',
              ]
            ).map((pathText, idx) => {
              const planThemes = [
                {
                  card: 'bg-gradient-to-br from-teal-50 via-white to-emerald-50/70 dark:from-[#0E2422] dark:to-[#10281B] border-teal-200 dark:border-teal-800/40',
                  badge: 'bg-teal-600 text-white',
                },
                {
                  card: 'bg-gradient-to-br from-amber-50 via-white to-orange-50/70 dark:from-[#261B0E] dark:to-[#28130D] border-amber-200 dark:border-amber-800/40',
                  badge: 'bg-amber-600 text-white',
                },
                {
                  card: 'bg-gradient-to-br from-indigo-50 via-white to-violet-50/70 dark:from-[#1B1330] dark:to-[#221232] border-indigo-200 dark:border-indigo-800/40',
                  badge: 'bg-indigo-600 text-white',
                },
              ][idx % 3];
              return (
                <div
                  key={idx}
                  style={{ animationDelay: `${idx * 70}ms` }}
                  className={`group animate-pop-in p-5 rounded-3xl border text-xs text-[var(--text-secondary)] space-y-2.5 infi-card-lift ${planThemes.card}`}
                >
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${planThemes.badge}`}
                  >
                    <Compass className="w-3 h-3 group-hover-wiggle" />
                    Alternative Route 0{idx + 1}
                  </span>
                  <p className="leading-relaxed font-medium text-[var(--text-primary)]">{pathText}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
