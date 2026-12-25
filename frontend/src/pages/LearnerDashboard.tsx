import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Bookmark,
  Briefcase,
  Compass,
  FlaskConical,
  GraduationCap,
  LineChart,
  Map,
  MessageSquare,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { computeTalentBadges } from '../utils/talentBadges';

export default function LearnerDashboard() {
  const navigate = useNavigate();
  const {
    profile,
    results,
    quizAttempts,
    improvementPlans,
    assessments,
    missionAttempts,
    roadmaps,
    savedCareers,
    savedOpportunities,
    portfolioProjects,
    schoolResources,
  } = useApp();

  if (!profile) return null;

  const latestAvg =
    results.length > 0
      ? Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / results.length)
      : null;

  const activeRoadmap = roadmaps[0];
  const roadmapCompleted = activeRoadmap
    ? activeRoadmap.tasks.filter((t) => t.completed).length
    : 0;
  const roadmapTotal = activeRoadmap ? activeRoadmap.tasks.length : 0;
  const roadmapPct = roadmapTotal > 0 ? Math.round((roadmapCompleted / roadmapTotal) * 100) : 0;
  const earnedBadgesCount = computeTalentBadges({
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
  }).filter((b) => b.earned).length;

  let nextAction = {
    title: 'Complete your Personal Discovery profile',
    desc: 'Explore your interests and strengths to see Strong Matches and Unexpected Possibilities.',
    cta: 'Open Setup Wizard',
    to: '/onboarding',
  };
  if (assessments.length > 0 || profile.interests.length > 0) {
    if (missionAttempts.length === 0) {
      nextAction = {
        title: 'Try your first 15-minute Career Mission',
        desc: 'Experience coding, data analysis, design, or entrepreneurship hands-on.',
        cta: 'Open Mission Lab',
        to: '/app/missions',
      };
    } else if (!activeRoadmap) {
      nextAction = {
        title: 'Build your Personal Future Roadmap',
        desc: 'Map your Grade 8–12 milestones, subject plans, and resilient Plan B pathways.',
        cta: 'Create Roadmap',
        to: '/app/roadmap',
      };
    } else if (results.length === 0) {
      nextAction = {
        title: 'Optionally track your term marks',
        desc: 'Spot learning gaps early with short topic quizzes and weekly revision checklists.',
        cta: 'Open Academic Intelligence',
        to: '/app/academics',
      };
    } else {
      nextAction = {
        title: 'Check in with your AI Future Mentor',
        desc: 'Ask about your subjects, career choices, or study strategies for this term.',
        cta: 'Ask Future Mentor',
        to: '/app/mentor',
      };
    }
  }

  const coreCards = [
    {
      title: 'My Career Matches',
      metric:
        assessments[0]?.strongMatches?.length
          ? `${assessments[0].strongMatches.length} Strong Matches`
          : profile.careerInterests.length > 0
          ? `${profile.careerInterests.length} Interests Saved`
          : 'Start Discovery',
      desc: 'Explore interests, strengths, and rules-based career suggestions.',
      icon: Compass,
      to: '/app/careers?matches=1',
      cardTint:
        'bg-gradient-to-br from-amber-50/90 via-white to-orange-50/50 dark:from-[#2B1D0E] dark:via-[#210D11] dark:to-[#24160A] border-amber-200 dark:border-amber-800/40 hover:border-amber-400',
      iconBadge: 'bg-amber-500 text-white shadow-xs',
      pill: 'bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-200',
      ctaText: 'text-amber-700 dark:text-amber-300',
    },
    {
      title: 'Academic Intelligence',
      metric: latestAvg !== null ? `${latestAvg}% Avg (${results.length} marks)` : 'Optional Tracking',
      desc: 'Track term trends, spot topic gaps, and build study plans.',
      icon: LineChart,
      to: '/app/academics',
      cardTint:
        'bg-gradient-to-br from-rose-50/90 via-white to-pink-50/50 dark:from-[#2C1016] dark:via-[#210D11] dark:to-[#291019] border-rose-200 dark:border-rose-800/40 hover:border-rose-400',
      iconBadge: 'bg-rose-600 text-white shadow-xs',
      pill: 'bg-rose-100 text-rose-900 dark:bg-rose-900/50 dark:text-rose-200',
      ctaText: 'text-rose-700 dark:text-rose-300',
    },
    {
      title: 'Career Mission Lab',
      metric: `${missionAttempts.length} Completed`,
      desc: 'Practical 15-minute simulations across tech, data, design, and finance.',
      icon: FlaskConical,
      to: '/app/missions',
      cardTint:
        'bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/50 dark:from-[#0C281E] dark:via-[#210D11] dark:to-[#0A2018] border-emerald-200 dark:border-emerald-800/40 hover:border-emerald-400',
      iconBadge: 'bg-emerald-600 text-white shadow-xs',
      pill: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-200',
      ctaText: 'text-emerald-700 dark:text-emerald-300',
    },
    {
      title: 'My Future Roadmap',
      metric: activeRoadmap ? `${roadmapPct}% Complete` : 'Not Started',
      desc:
        profile.grade && profile.grade <= 9
          ? 'Grade 10 FET subject choices, milestones, and Plan B pathways.'
          : 'Action steps, institutions, funding prep, and Plan B options.',
      icon: Map,
      to: '/app/roadmap',
      cardTint:
        'bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/50 dark:from-[#171633] dark:via-[#210D11] dark:to-[#121D30] border-indigo-200 dark:border-indigo-800/40 hover:border-indigo-400',
      iconBadge: 'bg-indigo-600 text-white shadow-xs',
      pill: 'bg-indigo-100 text-indigo-900 dark:bg-indigo-900/50 dark:text-indigo-200',
      ctaText: 'text-indigo-700 dark:text-indigo-300',
    },
    {
      title: 'Opportunities For Me',
      metric: `${savedOpportunities.length} Bookmarked`,
      desc: 'Universities, TVET colleges, bursaries, and learnership guides.',
      icon: GraduationCap,
      to: '/app/opportunities',
      cardTint:
        'bg-gradient-to-br from-teal-50/90 via-white to-cyan-50/50 dark:from-[#0C2629] dark:via-[#210D11] dark:to-[#0A1F24] border-teal-200 dark:border-teal-800/40 hover:border-teal-400',
      iconBadge: 'bg-teal-600 text-white shadow-xs',
      pill: 'bg-teal-100 text-teal-900 dark:bg-teal-900/50 dark:text-teal-200',
      ctaText: 'text-teal-700 dark:text-teal-300',
    },
    {
      title: 'My Talent Passport',
      metric: `${earnedBadgesCount} Badges · ${portfolioProjects.length + missionAttempts.length} Items`,
      desc: 'Private portfolio of milestone badges, projects, skills, and volunteering.',
      icon: Award,
      to: '/app/portfolio',
      cardTint:
        'bg-gradient-to-br from-purple-50/90 via-white to-fuchsia-50/50 dark:from-[#231236] dark:via-[#210D11] dark:to-[#26112B] border-purple-200 dark:border-purple-800/40 hover:border-purple-400',
      iconBadge: 'bg-purple-600 text-white shadow-xs',
      pill: 'bg-purple-100 text-purple-900 dark:bg-purple-900/50 dark:text-purple-200',
      ctaText: 'text-purple-700 dark:text-purple-300',
    },
  ];

  const recentActivities: string[] = [
    ...missionAttempts.slice(0, 2).map((m) => `Completed mission: ${m.missionTitle}`),
    ...portfolioProjects.slice(0, 2).map((p) => `Added portfolio item: ${p.title}`),
    ...(activeRoadmap ? [`Active roadmap: ${activeRoadmap.careerGoal}`] : []),
  ];

  return (
    <div className="space-y-8">
      {/* Header Welcome */}
      <div className="rounded-3xl p-6 sm:p-7 bg-[var(--surface-card)] border border-[var(--border-subtle)] infi-hero-aura flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface-tint)] border border-[var(--border-tint)] text-[11px] font-bold text-[var(--brand-ink)] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[var(--brand-primary)] animate-float-slow" />
            {profile.grade ? `Grade ${profile.grade}` : 'High School'} · {profile.province} ·{' '}
            {profile.schoolName || 'INFIPATHS Learner'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Welcome back, {profile.firstName}!
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Your future starts with one step—pick a colourful mission or check your next goal.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/app/mentor')}
          className="group inline-flex items-center gap-2 px-5 py-3 rounded-full infi-mentor-bubble text-white text-sm font-bold transition-transform hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap self-start sm:self-auto cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 group-hover-wiggle" />
          Ask AI Future Mentor
        </button>
      </div>

      {/* Recommended Next Action Banner */}
      <div className="bg-gradient-to-r from-[var(--surface-tint)] via-[var(--surface-card)] to-amber-50/60 dark:to-[#291B10] border border-[var(--border-tint)] rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 infi-card-lift shadow-xs">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-ink)] mb-1">
            <Sparkles className="w-4 h-4 text-[var(--brand-primary)] animate-float" />
            Recommended Next Step
          </div>
          <h2 className="text-lg font-extrabold text-[var(--text-primary)]">{nextAction.title}</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">{nextAction.desc}</p>
        </div>
        <button
          type="button"
          onClick={() => navigate(nextAction.to)}
          className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[var(--brand-deep)] hover:bg-[var(--brand-dark)] text-white text-sm font-semibold transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
        >
          {nextAction.cta}
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      {/* 6 Colorful Animated Core Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {coreCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.title}
              type="button"
              onClick={() => navigate(card.to)}
              className={`border rounded-3xl p-5 text-left infi-card-lift flex flex-col justify-between cursor-pointer group shadow-xs ${card.cardTint}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center group-hover-wiggle transition-transform ${card.iconBadge}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-bold tabular-nums ${card.pill}`}
                  >
                    {card.metric}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[var(--text-primary)] transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                  {card.desc}
                </p>
              </div>
              <div className={`mt-4 text-xs font-bold inline-flex items-center gap-1 ${card.ctaText}`}>
                Open module
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Widgets Grid */}
      <div className="grid lg:grid-cols-3 gap-5">
        {results.length > 0 ? (
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-3 infi-card-lift">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[var(--brand-primary)]" />
                Academic Snapshot
              </h3>
              <button
                type="button"
                onClick={() => navigate('/app/academics')}
                className="text-xs font-semibold text-[var(--brand-primary)] hover:underline cursor-pointer"
              >
                View details
              </button>
            </div>
            <div className="text-3xl font-extrabold text-[var(--text-primary)] tabular-nums font-mono">
              {latestAvg}%
              <span className="text-xs font-sans font-normal text-[var(--text-muted)] ml-2">
                overall across {results.length} entries
              </span>
            </div>
            <div className="space-y-1.5 pt-2 border-t border-[var(--border-subtle)]">
              {results.slice(-3).map((r) => (
                <div key={r.id} className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-secondary)] truncate pr-2">
                    {r.subject} (T{r.term})
                  </span>
                  <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                    {r.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 flex flex-col justify-between infi-card-lift">
            <div>
              <h3 className="text-sm font-bold text-[var(--text-primary)] mb-1">
                Academic Tracking (Optional)
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Whenever you feel ready, add a term mark or take a quick diagnostic quiz to build a
                calm, realistic revision plan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/academics?tab=upload')}
              className="mt-4 self-start text-xs font-semibold text-[var(--brand-primary)] hover:underline cursor-pointer"
            >
              Add optional marks →
            </button>
          </div>
        )}

        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-4 infi-card-lift">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-sm font-bold text-[var(--text-primary)]">Current Roadmap Progress</h3>
              <span className="text-xs font-mono font-bold text-[var(--brand-ink)] tabular-nums">
                {roadmapPct}%
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mb-2 truncate">
              {activeRoadmap ? activeRoadmap.careerGoal : 'No active roadmap goal yet'}
            </p>
            <div className="h-3 rounded-full bg-[var(--surface-subtle)] overflow-hidden">
              <div
                className="h-full bg-[var(--brand-primary)] infi-shimmer-bar rounded-full transition-all duration-500"
                style={{ width: `${roadmapPct}%` }}
              />
            </div>
          </div>

          <div className="pt-3 border-t border-[var(--border-subtle)]">
            <h4 className="text-xs font-bold text-[var(--text-secondary)] mb-2 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-[var(--text-muted)]" />
              Saved Careers ({savedCareers.length})
            </h4>
            {savedCareers.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
                Save careers from the Career Explorer to compare them side by side.
              </p>
            ) : (
              <div className="space-y-1">
                {savedCareers.slice(0, 3).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => navigate('/app/careers')}
                    className="block text-xs text-[var(--brand-ink)] hover:underline truncate cursor-pointer"
                  >
                    {c.title} · {c.category}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-sm font-bold text-[var(--text-primary)] mb-2 flex items-center gap-1.5">
              <Bookmark className="w-4 h-4 text-[var(--brand-primary)]" />
              Recent Activity & Saved Windows
            </h3>
            {recentActivities.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                {recentActivities.slice(0, 3).map((act, idx) => (
                  <li key={idx} className="truncate">
                    • {act}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">
                Your completed missions and projects will appear here.
              </p>
            )}
            {savedOpportunities.length > 0 && (
              <p className="text-xs text-[var(--text-secondary)] mt-2">
                Tracking <strong>{savedOpportunities.length}</strong> study/funding opportunity{' '}
                {savedOpportunities.length === 1 ? 'record' : 'records'}.
              </p>
            )}
          </div>

          <div className="pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">Study Note:</strong> Small 30-minute
            revision habits three times a week build steadier progress than cramming before exams.
          </div>
        </div>
      </div>

      {schoolResources.length > 0 && (
        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              Shared by Your School ({profile.schoolCode})
            </h3>
            <span className="text-xs text-[var(--text-muted)]">
              {schoolResources.length} resources
            </span>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {schoolResources.slice(0, 4).map((res) => (
              <div
                key={res.id}
                className="p-3.5 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-xs infi-card-lift"
              >
                <div className="font-semibold text-[var(--brand-ink)]">
                  {res.category} · {res.targetGrades.join(', ')}
                </div>
                <div className="font-bold text-[var(--text-primary)] mt-0.5">{res.title}</div>
                <p className="text-[var(--text-secondary)] mt-1">{res.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
