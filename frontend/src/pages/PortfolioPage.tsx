import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  FlaskConical,
  FolderCheck,
  GraduationCap,
  LineChart,
  Lock,
  Map,
  Medal,
  Plus,
  Printer,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import BrandLogo from '../components/BrandLogo';
import { computeTalentBadges, type TalentBadge } from '../utils/talentBadges';

const MENTOR_PASSPORT_IMG = '/src/assets/images/mentor_passport_fun_1796735060653.jpg';

function renderBadgeIcon(badgeId: string, earned: boolean) {
  const colorClass = earned ? 'text-white' : 'text-[var(--text-muted)]';
  switch (badgeId) {
    case 'discovery-pioneer':
      return <Compass className={`w-5 h-5 ${colorClass}`} />;
    case 'career-explorer':
      return <Briefcase className={`w-5 h-5 ${colorClass}`} />;
    case 'mission-starter':
      return <FlaskConical className={`w-5 h-5 ${colorClass}`} />;
    case 'multi-field-explorer':
      return <Medal className={`w-5 h-5 ${colorClass}`} />;
    case 'academic-strategist':
      return <LineChart className={`w-5 h-5 ${colorClass}`} />;
    case 'growth-builder':
      return <BookOpen className={`w-5 h-5 ${colorClass}`} />;
    case 'future-architect':
      return <Map className={`w-5 h-5 ${colorClass}`} />;
    case 'opportunity-seeker':
      return <GraduationCap className={`w-5 h-5 ${colorClass}`} />;
    case 'passport-contributor':
      return <FolderCheck className={`w-5 h-5 ${colorClass}`} />;
    case 'teacher-endorsed':
      return <ShieldCheck className={`w-5 h-5 ${colorClass}`} />;
    default:
      return <Award className={`w-5 h-5 ${colorClass}`} />;
  }
}

export default function PortfolioPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'projects';

  const {
    profile,
    assessments,
    savedCareers,
    results,
    quizAttempts,
    improvementPlans,
    missionAttempts,
    roadmaps,
    savedOpportunities,
    portfolioProjects,
    addPortfolioProject,
    deletePortfolioProject,
  } = useApp();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [skillsInput, setSkillsInput] = useState('');
  const [projectDate, setProjectDate] = useState(new Date().toISOString().slice(0, 10));
  const [evidenceType, setEvidenceType] = useState<'project' | 'certificate' | 'volunteer'>('project');
  const [attachmentName, setAttachmentName] = useState('');
  const [saving, setSaving] = useState(false);

  const [badgeFilter, setBadgeFilter] = useState<'all' | 'earned' | 'in_progress'>('all');
  const [selectedBadge, setSelectedBadge] = useState<TalentBadge | null>(null);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);

  const badges = useMemo(
    () =>
      computeTalentBadges({
        profile,
        assessments,
        savedCareers,
        results,
        quizAttempts,
        improvementPlans,
        missionAttempts,
        roadmaps,
        savedOpportunities,
        portfolioProjects,
      }),
    [
      profile,
      assessments,
      savedCareers,
      results,
      quizAttempts,
      improvementPlans,
      missionAttempts,
      roadmaps,
      savedOpportunities,
      portfolioProjects,
    ]
  );

  const earnedBadges = useMemo(() => badges.filter((b) => b.earned), [badges]);

  const filteredBadges = useMemo(() => {
    if (badgeFilter === 'earned') return badges.filter((b) => b.earned);
    if (badgeFilter === 'in_progress') return badges.filter((b) => !b.earned);
    return badges;
  }, [badges, badgeFilter]);

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    setSaving(true);
    try {
      const skills = skillsInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 8);
      await addPortfolioProject({
        title: title.trim(),
        description: description.trim(),
        skillsDemonstrated: skills.length > 0 ? skills : ['Initiative'],
        projectDate,
        attachmentName: attachmentName || 'evidence-noted',
        evidenceType,
      });
      setTitle('');
      setDescription('');
      setSkillsInput('');
      setAttachmentName('');
    } finally {
      setSaving(false);
    }
  };

  const selfReportedSkills = profile?.strengths || [];
  const evidenceSkills = Array.from(
    new Set([
      ...portfolioProjects.flatMap((p) => p.skillsDemonstrated),
      ...missionAttempts.flatMap((m) => m.skillsExplored),
    ])
  );
  const teacherVerifiedSkills = Array.from(
    new Set(
      portfolioProjects.filter((p) => p.verifiedByTeacher).flatMap((p) => p.skillsDemonstrated)
    )
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 no-print">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            <Award className="w-6 h-6 text-[var(--brand-primary)]" />
            My Talent Passport
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Private-by-default portfolio of your projects, milestone badges, skills, and volunteer
            impact ·{' '}
            <span className="font-mono font-semibold text-[var(--brand-ink)] tabular-nums">
              {earnedBadges.length}/{badges.length}
            </span>{' '}
            Badges Earned
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-[var(--surface-pill)] rounded-2xl overflow-x-auto max-w-full">
            {[
              { id: 'projects', label: 'My Projects' },
              { id: 'badges', label: `Badges (${earnedBadges.length})` },
              { id: 'skills', label: 'My Skills (3 Tiers)' },
              { id: 'achievements', label: 'Printable Preview' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSearchParams({ tab: t.id })}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  tab === t.id
                    ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--brand-primary)] text-xs font-semibold text-[var(--text-secondary)] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Export PDF
          </button>
        </div>
      </div>

      {/* Friendly Talent Passport Visual Banner */}
      <div className="no-print bg-gradient-to-r from-purple-50/90 via-white to-rose-50/70 dark:from-[#241236] dark:via-[#210D11] dark:to-[#2C1016] border border-purple-200 dark:border-purple-800/40 rounded-3xl overflow-hidden grid md:grid-cols-12 items-center shadow-xs">
        <div className="md:col-span-7 p-6">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-purple-600 text-white text-[11px] font-bold mb-2">
            Talent Passport &amp; Badges
          </span>
          <h2 className="text-xl font-extrabold text-[var(--text-primary)] mb-1.5">
            Showcase what you build, explore, and achieve
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            Every mission, school project, community act, and unlocked badge adds evidence to your
            personal South African Talent Passport.
          </p>
        </div>
        <div className="md:col-span-5 bg-purple-100/40 dark:bg-black/20 min-h-[155px] flex items-center justify-center">
          {!bannerImgFailed ? (
            <img
              src={MENTOR_PASSPORT_IMG}
              alt="Smiling South African student holding a Talent Passport stamped with badges beside a friendly AI compass"
              referrerPolicy="no-referrer"
              onError={() => setBannerImgFailed(true)}
              className="w-full h-full object-cover max-h-48"
            />
          ) : (
            <Award className="w-10 h-10 text-purple-500 animate-float-slow" />
          )}
        </div>
      </div>

      {tab === 'projects' && (
        <div className="grid lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleAddProject}
            className="lg:col-span-5 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-4 self-start no-print"
          >
            <h2 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-[var(--brand-primary)]" />
              Add Portfolio Evidence
            </h2>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Eskom Science Expo Water Filter"
                className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                  Type
                </label>
                <select
                  value={evidenceType}
                  onChange={(e) =>
                    setEvidenceType(e.target.value as 'project' | 'certificate' | 'volunteer')
                  }
                  className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                >
                  <option value="project">Project</option>
                  <option value="certificate">Certificate</option>
                  <option value="volunteer">Volunteer Work</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={projectDate}
                  onChange={(e) => setProjectDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                Skills Demonstrated (comma separated)
              </label>
              <input
                type="text"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
                placeholder="e.g., Research, Teamwork, Public Speaking"
                className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                Description &amp; Impact *
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain what you built, organised, or learned..."
                className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                Supporting File Reference (kept private)
              </label>
              <input
                type="file"
                onChange={(e) => setAttachmentName(e.target.files?.[0]?.name || '')}
                className="w-full text-xs text-[var(--text-secondary)]"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-xs font-semibold cursor-pointer"
            >
              {saving ? 'Saving...' : 'Add to Talent Passport'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            {portfolioProjects.length === 0 ? (
              <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-8 text-center text-xs text-[var(--text-secondary)]">
                Your Talent Passport is private by default. Add your first school project,
                certificate, volunteer activity, or complete a Career Mission to build evidence.
              </div>
            ) : (
              portfolioProjects.map((item) => (
                <div
                  key={item.id}
                  className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-2.5 infi-card-lift"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold text-[var(--brand-ink)] capitalize">
                        {item.evidenceType} · {item.projectDate}
                      </div>
                      <h3 className="text-base font-bold text-[var(--text-primary)]">{item.title}</h3>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`text-[11px] font-semibold inline-flex items-center gap-1 ${
                          item.verifiedByTeacher ? 'text-[#16A34A]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {item.verifiedByTeacher ? (
                          <>
                            <ShieldCheck className="w-3.5 h-3.5" /> Teacher Verified
                          </>
                        ) : (
                          'Evidence Recorded'
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => deletePortfolioProject(item.id)}
                        className="p-1.5 rounded-xl text-[var(--text-muted)] hover:text-[var(--brand-primary)] no-print cursor-pointer"
                        aria-label="Delete project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                  <div className="text-[11px] text-[var(--text-muted)] pt-1">
                    <strong className="text-[var(--text-primary)]">Skills:</strong>{' '}
                    {item.skillsDemonstrated.join(' · ')}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {tab === 'badges' && (
        <div className="space-y-5">
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-[var(--brand-ink)]">
                InfiPaths Journey Milestones
              </div>
              <h2 className="text-lg font-bold text-[var(--text-primary)] mt-0.5">
                {earnedBadges.length} of {badges.length} Talent Passport Badges Earned
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Badges celebrate steady personal growth across discovery, missions, academics, and
                future planning.
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[var(--surface-pill)] rounded-2xl self-start sm:self-auto">
              {[
                { id: 'all', label: `All (${badges.length})` },
                { id: 'earned', label: `Earned (${earnedBadges.length})` },
                { id: 'in_progress', label: `In Progress (${badges.length - earnedBadges.length})` },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setBadgeFilter(f.id as 'all' | 'earned' | 'in_progress')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                    badgeFilter === f.id
                      ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredBadges.length === 0 ? (
            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-8 text-center text-xs text-[var(--text-secondary)]">
              No badges in this filter yet. Switch to All Badges to see your next milestone.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBadges.map((badge) => {
                const pct = Math.round((badge.current / badge.target) * 100);
                const crestFill = !badge.earned
                  ? 'bg-[var(--surface-subtle)] border border-[var(--border-subtle)]'
                  : badge.tierColor === 'emerald'
                  ? 'bg-[#16A34A]'
                  : badge.tierColor === 'burgundy'
                  ? 'bg-[var(--brand-deep)]'
                  : 'bg-[var(--brand-primary)]';

                return (
                  <div
                    key={badge.id}
                    className={`group rounded-3xl border p-5 flex flex-col justify-between infi-card-lift animate-pop-in ${
                      badge.earned
                        ? 'bg-gradient-to-br from-[var(--surface-card)] to-[var(--surface-tint)]/70 border-[var(--border-tint)] shadow-sm'
                        : 'bg-[var(--surface-subtle)] border-[var(--border-subtle)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 group-hover-wiggle transition-transform ${crestFill}`}
                          >
                            {renderBadgeIcon(badge.id, badge.earned)}
                          </div>
                          <div>
                            <div className="text-[11px] font-medium text-[var(--text-muted)]">
                              {badge.stage}
                            </div>
                            <h3 className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                              {badge.title}
                            </h3>
                          </div>
                        </div>

                        <span
                          className={`text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 ${
                            badge.earned ? 'text-[#16A34A]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {badge.earned ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" /> Earned
                            </>
                          ) : (
                            <>
                              <Lock className="w-3.5 h-3.5" /> Locked
                            </>
                          )}
                        </span>
                      </div>

                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-4">
                        {badge.description}
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-3 border-t border-[var(--border-subtle)]">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[var(--text-muted)]">{badge.progressLabel}</span>
                        <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                          {pct}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[var(--surface-pill)] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            badge.earned
                              ? badge.tierColor === 'emerald'
                                ? 'bg-[#16A34A] infi-shimmer-bar'
                                : 'bg-[var(--brand-primary)] infi-shimmer-bar'
                              : 'bg-[var(--text-muted)]/40'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <button
                          type="button"
                          onClick={() => setSelectedBadge(badge)}
                          className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          View details
                        </button>
                        {!badge.earned && (
                          <button
                            type="button"
                            onClick={() => navigate(badge.actionTo)}
                            className="group/btn inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-primary)] hover:text-[var(--brand-ink)] cursor-pointer"
                          >
                            {badge.actionLabel}
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'skills' && (
        <div className="grid md:grid-cols-3 gap-5 animate-pop-in">
          <div className="bg-gradient-to-b from-amber-50/90 to-white dark:from-[#2B1D0E] dark:to-[#210D11] border border-amber-200 dark:border-amber-800/40 rounded-3xl p-5 space-y-3 infi-card-lift">
            <span className="inline-flex px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-bold">
              Tier 1 · Self-Selected
            </span>
            <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
              1. Self-Reported Strengths
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Strengths you selected during onboarding or Discover Me.
            </p>
            <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
              {selfReportedSkills.length > 0 ? (
                selfReportedSkills.map((s) => <li key={s}>• {s}</li>)
              ) : (
                <li className="text-[var(--text-muted)]">None selected yet</li>
              )}
            </ul>
          </div>

          <div className="bg-gradient-to-b from-sky-50/90 to-white dark:from-[#0F2036] dark:to-[#210D11] border border-sky-200 dark:border-sky-800/40 rounded-3xl p-5 space-y-3 infi-card-lift">
            <span className="inline-flex px-2.5 py-0.5 rounded-full bg-sky-600 text-white text-[11px] font-bold">
              Tier 2 · Portfolio Backed
            </span>
            <h2 className="text-sm font-extrabold text-sky-700 dark:text-sky-300">
              2. Demonstrated via Project &amp; Mission Evidence
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Skills backed by completed Career Missions or uploaded portfolio work.
            </p>
            <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
              {evidenceSkills.length > 0 ? (
                evidenceSkills.map((s) => (
                  <li key={s} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 dark:text-sky-300" />
                    <span>{s}</span>
                  </li>
                ))
              ) : (
                <li className="text-[var(--text-muted)]">Complete a mission or add a project</li>
              )}
            </ul>
          </div>

          <div className="bg-gradient-to-b from-emerald-50/90 to-white dark:from-[#0C281E] dark:to-[#210D11] border border-emerald-200 dark:border-emerald-800/40 rounded-3xl p-5 space-y-3 infi-card-lift">
            <span className="inline-flex px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold">
              Tier 3 · Educator Endorsed
            </span>
            <h2 className="text-sm font-extrabold text-[#16A34A]">
              3. Verified by an Authorised Teacher
            </h2>
            <p className="text-xs text-[var(--text-muted)]">
              Skills endorsed by an educator at your school.
            </p>
            <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
              {teacherVerifiedSkills.length > 0 ? (
                teacherVerifiedSkills.map((s) => (
                  <li key={s} className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
                    <span>{s}</span>
                  </li>
                ))
              ) : (
                <li className="text-[var(--text-muted)]">No teacher-verified skills yet</li>
              )}
            </ul>
          </div>
        </div>
      )}

      {tab === 'achievements' && (
        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-8 space-y-6 max-w-3xl mx-auto">
          <div className="border-b border-[var(--border-subtle)] pb-4 flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <BrandLogo size="sm" showGradeBadge={false} />
                <span className="text-xs font-bold text-[var(--brand-ink)] tracking-wide">
                  · TALENT PASSPORT
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-[var(--text-primary)] mt-2">
                {profile?.firstName} {profile?.lastName}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {profile?.grade ? `Grade ${profile.grade}` : 'Learner'} · {profile?.schoolName} ·{' '}
                {profile?.province}
              </p>
            </div>
            <div className="text-right text-xs text-[var(--text-muted)]">
              <div>Private Learner Portfolio</div>
              <div>{new Date().toLocaleDateString('en-ZA')}</div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[var(--text-primary)] mb-2">
              Earned Milestone Badges ({earnedBadges.length}/{badges.length})
            </h3>
            {earnedBadges.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-2.5">
                {earnedBadges.map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center gap-2.5 p-2.5 rounded-2xl bg-[var(--surface-tint)] border border-[var(--border-tint)] text-xs"
                  >
                    <div className="w-7 h-7 rounded-xl bg-[var(--brand-primary)] flex items-center justify-center shrink-0">
                      {renderBadgeIcon(b.id, true)}
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-[var(--text-primary)] truncate">{b.title}</div>
                      <div className="text-[11px] text-[var(--text-secondary)] truncate">
                        {b.stage}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">
                Complete discovery, Career Missions, or roadmaps to earn Talent Passport badges.
              </p>
            )}
          </div>

          <div>
            <h3 className="text-sm font-bold text-[var(--text-primary)] mb-2">
              Demonstrated &amp; Verified Skills
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              {evidenceSkills.length > 0
                ? evidenceSkills.join(' · ')
                : 'No demonstrated project skills recorded yet.'}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[var(--text-primary)] mb-2">
              Projects, Missions &amp; Achievements ({portfolioProjects.length})
            </h3>
            <div className="space-y-3">
              {portfolioProjects.map((p) => (
                <div key={p.id} className="border-b border-[var(--border-subtle)] pb-2.5 text-xs">
                  <div className="font-bold text-[var(--text-primary)]">
                    {p.title}{' '}
                    <span className="font-normal text-[var(--text-muted)]">
                      ({p.evidenceType} · {p.projectDate}
                      {p.verifiedByTeacher ? ' · Teacher Verified' : ''})
                    </span>
                  </div>
                  <p className="text-[var(--text-secondary)] mt-0.5">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Badge Detail Modal */}
      {selectedBadge && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 no-print">
          <div className="bg-[var(--surface-card)] rounded-3xl max-w-md w-full p-6 border border-[var(--border-subtle)] shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                    selectedBadge.earned
                      ? selectedBadge.tierColor === 'emerald'
                        ? 'bg-[#16A34A]'
                        : 'bg-[var(--brand-primary)]'
                      : 'bg-[var(--surface-subtle)] border border-[var(--border-subtle)]'
                  }`}
                >
                  {renderBadgeIcon(selectedBadge.id, selectedBadge.earned)}
                </div>
                <div>
                  <div className="text-xs font-medium text-[var(--text-muted)]">
                    {selectedBadge.stage}
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    {selectedBadge.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBadge(null)}
                className="p-1.5 rounded-xl text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                aria-label="Close badge details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {selectedBadge.description}
            </p>

            <div className="p-3.5 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-xs space-y-1">
              <div className="font-semibold text-[var(--text-primary)]">How to earn this badge</div>
              <p className="text-[var(--text-secondary)]">{selectedBadge.criteria}</p>
              <div className="pt-1 font-mono font-semibold text-[var(--brand-ink)] tabular-nums">
                Status: {selectedBadge.progressLabel}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              {!selectedBadge.earned && (
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedBadge.actionTo;
                    setSelectedBadge(null);
                    navigate(target);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-xs font-semibold cursor-pointer"
                >
                  {selectedBadge.actionLabel}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedBadge(null)}
                className="px-4 py-2 rounded-2xl border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:bg-[var(--surface-subtle)] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
