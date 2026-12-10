import { startSession } from '../features/auth/session';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  FlaskConical,
  GraduationCap,
  LineChart,
  Map,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Award,
  CheckCircle2,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import BrandLogo from '../components/BrandLogo';
import ThemeSwitcher from '../components/ThemeSwitcher';

const HERO_IMG = '/src/assets/images/hero_fun_pathways_1796733691638.jpg';
const ACADEMIC_IMG = '/src/assets/images/academic_intelligence_fun_1796735061899.jpg';
const DISCOVER_IMG = '/src/assets/images/discover_me_fun_1796735061200.jpg';
const MISSION_IMG = '/src/assets/images/mission_lab_illustration_1796410214727.jpg';
const ROADMAP_IMG = '/src/assets/images/roadmap_future_illustration_1796410215201.jpg';
const MENTOR_PASSPORT_IMG = '/src/assets/images/mentor_passport_fun_1796735060653.jpg';

const JOURNEY_STEPS = [
  {
    label: 'DISCOVER',
    cardClass:
      'bg-rose-50/90 border-rose-200 hover:border-rose-400 dark:bg-rose-950/35 dark:border-rose-800/50',
    pillClass: 'bg-rose-600 text-white',
  },
  {
    label: 'UNDERSTAND',
    cardClass:
      'bg-orange-50/90 border-orange-200 hover:border-orange-400 dark:bg-orange-950/35 dark:border-orange-800/50',
    pillClass: 'bg-orange-500 text-white',
  },
  {
    label: 'EXPLORE',
    cardClass:
      'bg-amber-50/90 border-amber-200 hover:border-amber-400 dark:bg-amber-950/35 dark:border-amber-800/50',
    pillClass: 'bg-amber-500 text-white',
  },
  {
    label: 'EXPERIENCE',
    cardClass:
      'bg-emerald-50/90 border-emerald-200 hover:border-emerald-400 dark:bg-emerald-950/35 dark:border-emerald-800/50',
    pillClass: 'bg-emerald-600 text-white',
  },
  {
    label: 'DEVELOP',
    cardClass:
      'bg-sky-50/90 border-sky-200 hover:border-sky-400 dark:bg-sky-950/35 dark:border-sky-800/50',
    pillClass: 'bg-sky-600 text-white',
  },
  {
    label: 'PLAN',
    cardClass:
      'bg-indigo-50/90 border-indigo-200 hover:border-indigo-400 dark:bg-indigo-950/35 dark:border-indigo-800/50',
    pillClass: 'bg-indigo-600 text-white',
  },
  {
    label: 'ACHIEVE',
    cardClass:
      'bg-purple-50/90 border-purple-200 hover:border-purple-400 dark:bg-purple-950/35 dark:border-purple-800/50',
    pillClass: 'bg-purple-600 text-white',
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { switchWorkspacePreset } = useApp();
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedCards, setFailedCards] = useState<Record<string, boolean>>({});
  const [legalModal, setLegalModal] = useState<'about' | 'contact' | 'privacy' | 'terms' | null>(null);

  const markCardImgFailed = (key: string) =>
    setFailedCards((prev) => ({ ...prev, [key]: true }));

  return (
    <div className="min-h-screen bg-[var(--surface-bg)] text-[var(--text-primary)] flex flex-col">
      {/* Top Bar: INFIPATHS lockup, floating top nav bubble, theme switcher + primary CTA */}
      <header className="sticky top-0 z-30 bg-[var(--surface-card)]/90 backdrop-blur-md border-b border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-3">
          <a href="#top" className="whitespace-nowrap shrink-0">
            <BrandLogo size="md" />
          </a>

          {/* Floating Bubble Navigation — matched to AI Future Mentor bubble color */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full infi-mentor-bubble animate-float-slow text-xs lg:text-sm font-semibold text-white"
          >
            <a
              href="#how-it-works"
              className="px-2.5 lg:px-3.5 py-1.5 rounded-full text-white/95 hover:bg-white/20 hover:text-white transition-all whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#learners"
              className="px-2.5 lg:px-3.5 py-1.5 rounded-full text-white/95 hover:bg-white/20 hover:text-white transition-all whitespace-nowrap shrink-0"
            >
              For Learners
            </a>
            <a
              href="#schools"
              className="px-2.5 lg:px-3.5 py-1.5 rounded-full text-white/95 hover:bg-white/20 hover:text-white transition-all whitespace-nowrap shrink-0"
            >
              For Schools
            </a>
            <button
              type="button"
              onClick={() => navigate('/explore-careers')}
              className="px-2.5 lg:px-3.5 py-1.5 rounded-full bg-white text-[#7F1D1D] hover:bg-rose-50 transition-all whitespace-nowrap shrink-0 cursor-pointer font-bold shadow-xs"
            >
              Explore Careers
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeSwitcher compact />
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="px-3.5 lg:px-4 py-2 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-xs lg:text-sm font-semibold transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              Sign in
            </button>
            <button type="button" onClick={() => navigate('/register')} className="hidden sm:inline-flex px-4 py-2 rounded-2xl bg-white text-[#68020F] text-xs font-bold whitespace-nowrap">Start exploring</button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Nav Bubble (matched to AI Future Mentor bubble color) */}
      <div className="md:hidden sticky top-[76px] z-20 px-3 pt-3 flex justify-center pointer-events-none">
        <nav
          aria-label="Mobile quick navigation"
          className="pointer-events-auto inline-flex items-center gap-1 px-2 py-1.5 rounded-full infi-mentor-bubble animate-float-slow text-[11px] font-semibold text-white max-w-full overflow-x-auto"
        >
          <a
            href="#how-it-works"
            className="px-2.5 py-1 rounded-full text-white/95 hover:bg-white/20 whitespace-nowrap shrink-0"
          >
            How It Works
          </a>
          <a
            href="#learners"
            className="px-2.5 py-1 rounded-full text-white/95 hover:bg-white/20 whitespace-nowrap shrink-0"
          >
            For Learners
          </a>
          <a
            href="#schools"
            className="px-2.5 py-1 rounded-full text-white/95 hover:bg-white/20 whitespace-nowrap shrink-0"
          >
            For Schools
          </a>
          <button
            type="button"
            onClick={() => navigate('/explore-careers')}
            className="px-2.5 py-1 rounded-full bg-white text-[#7F1D1D] font-bold whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            Explore Careers
          </button>
        </nav>
      </div>

      {/* Hero Section */}
      <main id="top" className="flex-1 infi-hero-aura">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:py-16">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[var(--surface-card)] border border-[var(--border-tint)] shadow-xs text-xs font-semibold text-[var(--brand-ink)] mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
                South African Grade 8–12 Personal Development Companion
              </div>
              <h1
                className="font-extrabold tracking-tight text-[var(--text-primary)] mb-5"
                style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.75rem)', lineHeight: 1.07, textWrap: 'balance' }}
              >
                Your Future Starts With{' '}
                <span className="text-[var(--brand-primary)]">Discovering You.</span>
              </h1>
              <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed mb-8 max-w-xl">
                Discover your strengths, boost your marks, test exciting careers in hands-on
                missions, and map a confident path from Grade 8 to Matric and beyond.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-8">
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-sm font-semibold transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer shadow-md"
                >
                  Sign in
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('/register');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-strong)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-ink)] text-[var(--text-primary)] text-sm font-semibold transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                >
                  Start exploring
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/explore-careers')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-ink)] text-[var(--text-secondary)] text-sm font-semibold transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                >
                  Explore Careers
                </button>
              </div>

              {/* Instant Workspace Switcher Bar */}
              <div className="pt-6 border-t border-[var(--border-subtle)]">
                <p className="text-xs font-medium text-[var(--text-muted)] mb-2.5">
                  Jump directly into a South African learner or educator workspace:
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm('Open this demo workspace? It replaces the current local workspace data.')) return;
                      switchWorkspacePreset('learner-g11');
                      startSession();
                      navigate('/app');
                    }}
                    className="px-3.5 py-2 rounded-full bg-[var(--surface-tint)] border border-[var(--border-tint)] hover:border-[var(--brand-primary)] text-[var(--brand-ink)] text-xs font-semibold transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    Grade 11 Learner
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm('Open this demo workspace? It replaces the current local workspace data.')) return;
                      switchWorkspacePreset('learner-g9');
                      startSession();
                      navigate('/app');
                    }}
                    className="px-3.5 py-2 rounded-full bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--brand-primary)] text-[var(--text-secondary)] text-xs font-semibold transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    Grade 9 Subject Choice
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm('Open this demo workspace? It replaces the current local workspace data.')) return;
                      switchWorkspacePreset('educator');
                      startSession();
                      navigate('/app/school');
                    }}
                    className="px-3.5 py-2 rounded-full bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--brand-primary)] text-[var(--text-secondary)] text-xs font-semibold transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    School Educator Portal
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-center pt-2 lg:pt-0">
              <div className="relative w-full">
                {/* Soft decorative frame aura */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[var(--brand-primary)]/15 via-[var(--brand-rose)]/20 to-amber-300/15 blur-xl pointer-events-none"
                />

                <div className="relative w-full rounded-3xl bg-[var(--surface-card)] border-2 border-[var(--border-tint)] overflow-hidden shadow-xl flex items-center justify-center">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_IMG}
                      alt="Joyful South African Grade 8 to 12 learners launching career rockets, coding, sketching architecture, and discovering pathways"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover min-h-[320px]"
                    />
                  ) : (
                    <div className="p-10 text-center bg-[var(--surface-tint)] w-full h-full flex flex-col items-center justify-center min-h-[320px]">
                      <Compass className="w-12 h-12 text-[var(--brand-primary)] mb-3" />
                      <p className="font-semibold text-[var(--brand-ink)]">
                        INFIPATHS Career & Academic Journey
                      </p>
                    </div>
                  )}
                </div>

                {/* Top-Right Floating Career Bubble — matched to AI Future Mentor color */}
                <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-full infi-mentor-bubble absolute -top-4 right-5 animate-float">
                  <span className="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center">
                    <Rocket className="w-3.5 h-3.5" />
                  </span>
                  <div className="pr-1">
                    <div className="text-xs font-bold text-white leading-tight">
                      20+ SA Career Paths
                    </div>
                    <div className="text-[10px] font-medium text-rose-100">
                      STEM · Creative · Trades
                    </div>
                  </div>
                </div>

                {/* Bottom-Left Floating Passport Bubble — matched to AI Future Mentor color */}
                <div className="hidden sm:flex items-center gap-3 px-4 py-3 rounded-2xl infi-mentor-bubble absolute -bottom-4 left-5 animate-float-slow">
                  <div className="w-9 h-9 rounded-xl bg-white/20 text-white flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">
                      10 Talent Passport Badges
                    </div>
                    <div className="text-[11px] text-rose-100">
                      CAPS Grades 8–12 · Real Missions
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 7-Stage Colorful Learner Journey Strip */}
          <div className="mt-16 bg-[var(--surface-card)]/95 backdrop-blur-xs border border-[var(--border-subtle)] rounded-3xl p-4 sm:p-5 shadow-sm">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-center">
              {JOURNEY_STEPS.map((step, idx) => (
                <div
                  key={step.label}
                  className={`py-3 px-2 rounded-2xl border infi-card-lift flex flex-col items-center justify-center ${step.cardClass}`}
                >
                  <span
                    className={`inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold shadow-xs ${step.pillClass}`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="text-xs font-extrabold tracking-wide text-[var(--text-primary)] mt-1.5 font-display">
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Platform Overview & Feature Highlights (Colorful Illustrated Bento) */}
        <section className="bg-[var(--surface-card)] border-y border-[var(--border-subtle)] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface-tint)] border border-[var(--border-tint)] text-xs font-bold text-[var(--brand-ink)] mb-3">
                <Sparkles className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
                Explore Every Companion Pillar
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)] mb-3">
                One connected companion from Grade 8 through Matric
              </h2>
              <p className="text-[var(--text-secondary)] text-base">
                Instead of isolated marks or generic career quizzes, InfiPaths connects who you are,
                how you are doing at school, practical career missions, and realistic pathways forward.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* 1. Academic Intelligence & Gap Detection (Wide Marquee Card with Illustration) */}
              <div
                onClick={() => navigate('/app/academics')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && navigate('/app/academics')}
                className="md:col-span-2 bg-gradient-to-br from-rose-50 via-white to-amber-50/70 dark:from-[#2C1016] dark:via-[#210D11] dark:to-[#2C1A12] border border-rose-200 dark:border-rose-800/40 rounded-3xl overflow-hidden grid sm:grid-cols-12 infi-card-lift cursor-pointer shadow-xs"
              >
                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-600 text-white text-[11px] font-bold mb-4 shadow-xs">
                      <LineChart className="w-3.5 h-3.5" />
                      Smart Mark Trends
                    </div>
                    <h3 className="text-xl font-extrabold text-[var(--text-primary)] mb-2">
                      Academic Intelligence &amp; Gap Detection
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      Track term marks optionally, spot declining or inconsistent subjects early without
                      negative labels, run short topic diagnostic quizzes, and build editable weekly
                      improvement plans.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-rose-200/70 dark:border-rose-800/40 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--brand-ink)]">
                      CAPS Grades 8–12 · Term 1–4 charts
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--brand-primary)]">
                      Open <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
                <div className="sm:col-span-5 bg-amber-50/60 dark:bg-black/20 flex items-center justify-center min-h-[210px]">
                  {!failedCards.academics ? (
                    <img
                      src={ACADEMIC_IMG}
                      alt="Learner celebrating rising academic graphs and checking study milestones"
                      referrerPolicy="no-referrer"
                      onError={() => markCardImgFailed('academics')}
                      className="w-full h-full object-cover min-h-[210px]"
                    />
                  ) : (
                    <LineChart className="w-12 h-12 text-rose-500" />
                  )}
                </div>
              </div>

              {/* 2. Discover Me */}
              <div
                onClick={() => navigate('/app/discover')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && navigate('/app/discover')}
                className="bg-gradient-to-b from-amber-50/90 to-white dark:from-[#2B1D0E] dark:to-[#210D11] border border-amber-200 dark:border-amber-800/40 rounded-3xl overflow-hidden flex flex-col justify-between infi-card-lift cursor-pointer shadow-xs"
              >
                <div className="h-44 bg-amber-100/50 dark:bg-black/20 overflow-hidden flex items-center justify-center">
                  {!failedCards.discover ? (
                    <img
                      src={DISCOVER_IMG}
                      alt="Curious South African learner holding a glowing compass surrounded by passion icons"
                      referrerPolicy="no-referrer"
                      onError={() => markCardImgFailed('discover')}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Compass className="w-12 h-12 text-amber-500" />
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-bold mb-2.5">
                      <Compass className="w-3 h-3" />
                      Strengths &amp; Interests
                    </span>
                    <h3 className="text-lg font-extrabold text-[var(--text-primary)] mb-1.5">
                      Discover Me
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      Explore interests, strengths, and working styles with transparent Strong
                      Matches and Unexpected Possibilities.
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-300">
                    Start discovery <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              {/* 3. Career Mission Lab */}
              <div
                onClick={() => navigate('/app/missions')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && navigate('/app/missions')}
                className="bg-gradient-to-b from-emerald-50/80 to-white dark:from-[#0E281E] dark:to-[#210D11] border border-emerald-200 dark:border-emerald-800/40 rounded-3xl overflow-hidden flex flex-col justify-between infi-card-lift cursor-pointer shadow-xs"
              >
                <div className="h-44 bg-emerald-100/40 dark:bg-black/20 overflow-hidden flex items-center justify-center">
                  {!failedCards.missions ? (
                    <img
                      src={MISSION_IMG}
                      alt="Career Mission Lab creative coding and design workbench"
                      referrerPolicy="no-referrer"
                      onError={() => markCardImgFailed('missions')}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <FlaskConical className="w-12 h-12 text-emerald-500" />
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold mb-2.5">
                      <FlaskConical className="w-3 h-3" />
                      15-Min Simulations
                    </span>
                    <h3 className="text-lg font-extrabold text-[var(--text-primary)] mb-1.5">
                      Career Mission Lab
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      Test real careers in hands-on missions—coding, data analysis, brand design,
                      startup pitching, and budgeting.
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    Try a mission <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              {/* 4. Future Roadmap & Plan B */}
              <div
                onClick={() => navigate('/app/roadmap')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && navigate('/app/roadmap')}
                className="bg-gradient-to-b from-sky-50/90 to-white dark:from-[#0F2036] dark:to-[#210D11] border border-sky-200 dark:border-sky-800/40 rounded-3xl overflow-hidden flex flex-col justify-between infi-card-lift cursor-pointer shadow-xs"
              >
                <div className="h-44 bg-sky-100/40 dark:bg-black/20 overflow-hidden flex items-center justify-center">
                  {!failedCards.roadmap ? (
                    <img
                      src={ROADMAP_IMG}
                      alt="Stepping stone pathway sunrise representing Grade 8 to 12 future roadmaps"
                      referrerPolicy="no-referrer"
                      onError={() => markCardImgFailed('roadmap')}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Map className="w-12 h-12 text-sky-500" />
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-600 text-white text-[11px] font-bold mb-2.5">
                      <Map className="w-3 h-3" />
                      Plan A &amp; Plan B
                    </span>
                    <h3 className="text-lg font-extrabold text-[var(--text-primary)] mb-1.5">
                      Future Roadmap &amp; Plan B
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      Build milestone plans covering Grade 10 subject choices, universities, TVET
                      colleges, and learnerships.
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-sky-700 dark:text-sky-300">
                    Map your path <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              {/* 5. AI Future Mentor & Talent Passport */}
              <div
                onClick={() => navigate('/app/portfolio')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && navigate('/app/portfolio')}
                className="bg-gradient-to-b from-purple-50/90 to-white dark:from-[#241236] dark:to-[#210D11] border border-purple-200 dark:border-purple-800/40 rounded-3xl overflow-hidden flex flex-col justify-between infi-card-lift cursor-pointer shadow-xs"
              >
                <div className="h-44 bg-purple-100/40 dark:bg-black/20 overflow-hidden flex items-center justify-center">
                  {!failedCards.mentor ? (
                    <img
                      src={MENTOR_PASSPORT_IMG}
                      alt="Smiling South African student holding a Talent Passport stamped with achievement badges beside a friendly AI compass"
                      referrerPolicy="no-referrer"
                      onError={() => markCardImgFailed('mentor')}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <MessageSquare className="w-12 h-12 text-purple-500" />
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-600 text-white text-[11px] font-bold mb-2.5">
                      <Award className="w-3 h-3" />
                      Guidance &amp; Badges
                    </span>
                    <h3 className="text-lg font-extrabold text-[var(--text-primary)] mb-1.5">
                      AI Future Mentor &amp; Talent Passport
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      Get encouraging South African guidance anytime and collect verified skills,
                      badges, and projects in a printable portfolio.
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-purple-700 dark:text-purple-300">
                    View passport <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How InfiPaths Works — Colorful 4 Practical Steps */}
        <section id="how-it-works" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 border border-amber-300/70 dark:border-amber-700/50 text-xs font-bold mb-3">
              <Rocket className="w-3.5 h-3.5" />
              Your Step-by-Step Adventure
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)] mb-2">
              How INFIPATHS Works
            </h2>
            <p className="text-[var(--text-secondary)]">
              Four practical steps built for South African high school learners—at your own pace.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Understand Yourself',
                desc: 'Start with your curiosity, favourite subjects, and personal strengths—no mandatory marks required to begin.',
                icon: Compass,
                cardBg:
                  'bg-gradient-to-br from-rose-50 via-white to-red-50/80 dark:from-[#361118] dark:via-[#250D12] dark:to-[#1F0B0F] border-rose-300/80 dark:border-rose-700/50',
                topBar: 'bg-gradient-to-r from-[#DC2626] to-[#FB7185]',
                pill: 'bg-[#DC2626] text-white',
                iconWrap: 'bg-rose-100 text-[#DC2626] dark:bg-rose-900/50 dark:text-rose-200',
              },
              {
                step: '02',
                title: 'Test Real Careers',
                desc: 'Compare careers side by side and complete short Mission Lab challenges to feel what the work is actually like.',
                icon: FlaskConical,
                cardBg:
                  'bg-gradient-to-br from-amber-50 via-white to-orange-50/80 dark:from-[#30200B] dark:via-[#241609] dark:to-[#1D1208] border-amber-300/80 dark:border-amber-700/50',
                topBar: 'bg-gradient-to-r from-amber-500 to-orange-500',
                pill: 'bg-amber-500 text-white',
                iconWrap: 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-200',
              },
              {
                step: '03',
                title: 'Spot & Close Study Gaps',
                desc: 'Optionally enter term marks, take quick diagnostic quizzes, and follow manageable weekly revision checklists.',
                icon: LineChart,
                cardBg:
                  'bg-gradient-to-br from-emerald-50 via-white to-teal-50/80 dark:from-[#0C2B20] dark:via-[#0A2018] dark:to-[#081A14] border-emerald-300/80 dark:border-emerald-700/50',
                topBar: 'bg-gradient-to-r from-emerald-500 to-teal-500',
                pill: 'bg-emerald-600 text-white',
                iconWrap: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200',
              },
              {
                step: '04',
                title: 'Plan Every Pathway',
                desc: 'Map your Grade 8–12 milestones, track study and bursary opportunities, and export your Talent Passport.',
                icon: Map,
                cardBg:
                  'bg-gradient-to-br from-indigo-50 via-white to-violet-50/80 dark:from-[#1B1638] dark:via-[#15112B] dark:to-[#110D24] border-indigo-300/80 dark:border-indigo-700/50',
                topBar: 'bg-gradient-to-r from-indigo-500 to-violet-500',
                pill: 'bg-indigo-600 text-white',
                iconWrap: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-200',
              },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.step}
                  className={`relative border rounded-3xl overflow-hidden infi-card-lift shadow-xs ${item.cardBg}`}
                >
                  <div className={`h-2 w-full ${item.topBar}`} />
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold shadow-xs ${item.pill}`}
                      >
                        Step {item.step}
                      </span>
                      <span
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center ${item.iconWrap}`}
                      >
                        <IconComp className="w-5 h-5" />
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-[var(--text-primary)] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Benefits for Learners & Schools */}
        <section className="bg-[var(--surface-card)] border-t border-[var(--border-subtle)] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
            <div
              id="learners"
              className="scroll-mt-24 bg-gradient-to-br from-rose-50/90 via-white to-amber-50/50 dark:from-[#2C1016] dark:via-[#210D11] dark:to-[#281A10] border border-rose-200 dark:border-rose-800/40 rounded-3xl p-7 infi-card-lift shadow-xs"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-[#DC2626] text-white flex items-center justify-center shadow-xs">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                  For Grade 8–12 Learners
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
                {[
                  'Grade 8–9 FET subject choice guidance before Grade 10 selection.',
                  'Encouraging academic feedback that never labels a learner as incapable.',
                  'Practical Plan B pathways covering TVET colleges, bridging programmes, and learnerships.',
                  'Private-by-default Talent Passport to showcase projects, missions, and volunteering.',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              id="schools"
              className="scroll-mt-24 bg-gradient-to-br from-emerald-50/80 via-white to-sky-50/50 dark:from-[#0C261D] dark:via-[#210D11] dark:to-[#101F33] border border-emerald-200 dark:border-emerald-800/40 rounded-3xl p-7 infi-card-lift shadow-xs"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                  For High Schools &amp; Educators
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
                {[
                  'Dedicated School Dashboard tracking career exploration trends and completed missions.',
                  'Consent-first privacy: teachers only view summaries where learners explicitly opt in.',
                  'Identify learners who requested Life Orientation or academic support early.',
                  'Publish school-specific subject guides, tutoring schedules, and local opportunities.',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Final Call to Action */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 text-center">
            <div
              className="text-white rounded-3xl p-8 sm:p-10 shadow-xl"
              style={{
                background:
                  'linear-gradient(135deg, var(--brand-deep) 0%, var(--brand-dark) 55%, var(--brand-primary) 100%)',
              }}
            >
              <Award className="w-10 h-10 text-rose-200 mx-auto mb-3 animate-float" />
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                Ready to map your next step?
              </h2>
              <p className="text-sm sm:text-base text-rose-100 mb-6 max-w-xl mx-auto">
                Start building your personal discovery profile, explore real careers, and plan your
                subjects and future with clarity.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="px-6 py-3 rounded-2xl bg-white text-[#7F1D1D] hover:bg-rose-50 text-sm font-bold transition-colors cursor-pointer"
                >
                  Sign in
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('/register');
                  }}
                  className="px-6 py-3 rounded-2xl border border-rose-200/60 text-white hover:bg-white/10 text-sm font-semibold transition-colors cursor-pointer"
                >
                  Start exploring
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigate('/login');
                  }}
                  className="px-6 py-3 rounded-2xl border border-rose-200/60 text-white hover:bg-white/10 text-sm font-semibold transition-colors cursor-pointer"
                >
                  School Educator Portal
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[var(--surface-card)] border-t border-[var(--border-subtle)] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
          <div className="flex items-center gap-2">
            <BrandLogo size="sm" showGradeBadge={false} />
            <span>·</span>
            <span className="text-xs">
              Career Guidance & Academic Intelligence for South African Youth
            </span>
          </div>
          <div className="flex items-center gap-6 text-xs font-medium">
            <button type="button" onClick={() => setLegalModal('about')} className="hover:text-[var(--brand-ink)] cursor-pointer">
              About
            </button>
            <button type="button" onClick={() => setLegalModal('contact')} className="hover:text-[var(--brand-ink)] cursor-pointer">
              Contact
            </button>
            <button type="button" onClick={() => setLegalModal('privacy')} className="hover:text-[var(--brand-ink)] cursor-pointer">
              Privacy
            </button>
            <button type="button" onClick={() => setLegalModal('terms')} className="hover:text-[var(--brand-ink)] cursor-pointer">
              Terms
            </button>
          </div>
        </div>
      </footer>

      {/* Footer Info Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[var(--surface-card)] rounded-3xl max-w-lg w-full p-6 border border-[var(--border-subtle)] shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[var(--text-primary)] capitalize">{legalModal}</h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded-xl text-[var(--text-muted)] hover:bg-[var(--surface-subtle)] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-sm text-[var(--text-secondary)] space-y-3 leading-relaxed">
              {legalModal === 'about' && (
                <p>
                  InfiPaths is a career guidance, academic intelligence, and personal development
                  platform built for Grade 8–12 learners, high schools, and youth organisations in
                  South Africa.
                </p>
              )}
              {legalModal === 'contact' && (
                <p>
                  Schools and youth organisations interested in onboarding learners can reach the
                  InfiPaths team via their school Life Orientation coordinator or request access from
                  the School Educator Portal.
                </p>
              )}
              {legalModal === 'privacy' && (
                <>
                  <p>
                    InfiPaths is designed with minor safeguarding and POPIA principles in mind.
                    Academic marks, personal discovery answers, and Talent Portfolios are stored
                    locally in your browser workspace by default.
                  </p>
                  <p>
                    School educators only view high-level summaries or support requests when a
                    learner explicitly opts in. No public learner rankings or public results exist.
                  </p>
                </>
              )}
              {legalModal === 'terms' && (
                <p>
                  Career profiles, sample opportunities, and AI Future Mentor guidance are provided
                  for educational exploration. Always confirm official admission requirements, APS
                  scores, and bursary deadlines directly with South African universities, TVET
                  colleges, or NSFAS.
                </p>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 rounded-2xl bg-[var(--brand-primary)] text-white text-sm font-semibold hover:bg-[var(--brand-dark)] cursor-pointer"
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
