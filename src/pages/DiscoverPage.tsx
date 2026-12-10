import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CareerMatchExplanation,
  evaluateDiscoveryMatches,
  SA_SUBJECTS_FET,
  SA_SUBJECTS_GET,
} from '../data/saCurriculumAndCareers';

const DISCOVER_IMG = '/src/assets/images/discover_me_fun_1796735061200.jpg';

const INTEREST_OPTIONS = [
  'Coding & Software',
  'Numbers & Patterns',
  'Building Things',
  'Science & Nature',
  'Health & Biology',
  'Helping People',
  'Art & Design',
  'Business & Leadership',
  'Storytelling & Media',
  'Law & Justice',
  'Practical Hands-On Work',
  'Community Impact',
  'Research & Investigation',
];

const STRENGTH_OPTIONS = [
  'Analytical Thinking',
  'Creativity',
  'Empathy',
  'Communication',
  'Persistence',
  'Attention to Detail',
  'Leadership',
  'Curiosity',
  'Practical Judgement',
  'Calm Under Pressure',
  'Spatial Vision',
];

export default function DiscoverPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab') || 'interests';
  const { profile, assessments, saveDiscoveryAssessment, saveProfile } = useApp();

  const latest = assessments[0];

  const [interests, setInterests] = useState<string[]>(
    latest?.interests || profile?.interests || []
  );
  const [strengths, setStrengths] = useState<string[]>(
    latest?.strengths || profile?.strengths || []
  );
  const [favouriteSubjects, setFavouriteSubjects] = useState<string[]>(
    latest?.favouriteSubjects || profile?.subjects?.slice(0, 3) || []
  );
  const [problemSolvingPref, setProblemSolvingPref] = useState<number>(
    latest?.problemSolvingPref || 3
  );
  const [creativePracticalPref, setCreativePracticalPref] = useState<number>(
    latest?.creativePracticalPref || 3
  );
  const [peopleSystemsPref, setPeopleSystemsPref] = useState<number>(
    latest?.peopleSystemsPref || 3
  );
  const [workEnvironment, setWorkEnvironment] = useState<string>(
    latest?.workEnvironment || profile?.workEnvironment || 'office-tech'
  );
  const [ambitions, setAmbitions] = useState<string>(
    latest?.ambitions || profile?.ambitions || ''
  );

  const [matches, setMatches] = useState<{
    strongMatches: CareerMatchExplanation[];
    worthExploring: CareerMatchExplanation[];
    unexpectedPossibilities: CareerMatchExplanation[];
  } | null>(null);

  const [saving, setSaving] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const subjectPool = (profile?.grade ?? 10) <= 9 ? SA_SUBJECTS_GET : SA_SUBJECTS_FET;

  useEffect(() => {
    if (interests.length > 0 || strengths.length > 0 || latest) {
      setMatches(
        evaluateDiscoveryMatches({
          interests,
          strengths,
          favouriteSubjects,
          problemSolvingPref,
          creativePracticalPref,
          peopleSystemsPref,
          workEnvironment,
          ambitions,
        })
      );
    }
  }, []);

  const toggle = (
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    item: string,
    max: number
  ) => {
    setter((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : prev.length < max ? [...prev, item] : prev
    );
  };

  const handleGenerateMatches = async () => {
    setSaving(true);
    try {
      const evaluated = evaluateDiscoveryMatches({
        interests,
        strengths,
        favouriteSubjects,
        problemSolvingPref,
        creativePracticalPref,
        peopleSystemsPref,
        workEnvironment,
        ambitions,
      });
      setMatches(evaluated);

      await saveDiscoveryAssessment({
        interests,
        strengths,
        favouriteSubjects,
        problemSolvingPref,
        creativePracticalPref,
        peopleSystemsPref,
        workEnvironment,
        ambitions,
        strongMatches: evaluated.strongMatches.map((m) => m.career.id),
        worthExploring: evaluated.worthExploring.map((m) => m.career.id),
        unexpectedPossibilities: evaluated.unexpectedPossibilities.map((m) => m.career.id),
      });

      await saveProfile({
        interests,
        strengths,
        workEnvironment,
        ambitions,
        careerInterests: evaluated.strongMatches.map((m) => m.career.title),
      });

      setSearchParams({ tab: 'matches' });
    } finally {
      setSaving(false);
    }
  };

  const renderMatchTier = (
    title: string,
    subtitle: string,
    items: CareerMatchExplanation[]
  ) => (
    <div className="space-y-3">
      <div>
        <h3 className="text-lg font-bold text-[var(--text-primary)]">{title}</h3>
        <p className="text-xs text-[var(--text-muted)]">{subtitle}</p>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {items.map((item) => (
          <div
            key={item.career.id}
            className="bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-[var(--brand-primary)] rounded-3xl p-5 flex flex-col justify-between infi-card-lift"
          >
            <div>
              <div className="text-xs font-semibold text-[var(--brand-ink)] mb-1">
                {item.career.category}
              </div>
              <h4 className="text-base font-bold text-[var(--text-primary)] mb-2">
                {item.career.title}
              </h4>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-3">
                {item.reasons[0]}
              </p>
              <div className="space-y-1.5 text-xs text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-3">
                <div>
                  <span className="font-semibold text-[var(--text-primary)]">Interests:</span>{' '}
                  {item.contributingInterests.join(', ')}
                </div>
                <div>
                  <span className="font-semibold text-[var(--text-primary)]">Useful skills:</span>{' '}
                  {item.usefulSkills.slice(0, 3).join(', ')}
                </div>
                <div>
                  <span className="font-semibold text-[var(--text-primary)]">Subjects:</span>{' '}
                  {item.relevantSubjects.slice(0, 3).join(', ')}
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
              <button
                type="button"
                onClick={() => navigate(`/app/careers?id=${item.career.id}`)}
                className="text-xs font-semibold text-[var(--brand-primary)] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                Explore Career <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate(
                    `/app/roadmap?goal=${encodeURIComponent(item.career.title)}&careerId=${item.career.id}`
                  )
                }
                className="text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Add to Roadmap
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            <Compass className="w-6 h-6 text-[var(--brand-primary)]" />
            Discover Me
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Explore your interests, strengths, and working preferences. Suggestions are transparent
            rules-based matches—not a clinical psychometric test—and you can update them anytime.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[var(--surface-pill)] rounded-2xl self-start">
          {[
            { id: 'interests', label: 'My Interests' },
            { id: 'strengths', label: 'Strengths & Style' },
            { id: 'matches', label: 'Career Matches' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSearchParams({ tab: t.id })}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                tabParam === t.id
                  ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-sm'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Friendly Discover Me Visual Banner */}
      <div className="bg-gradient-to-r from-amber-50/90 via-white to-rose-50/60 dark:from-[#2B1D0E] dark:via-[#210D11] dark:to-[#2C1016] border border-amber-200 dark:border-amber-800/40 rounded-3xl overflow-hidden grid md:grid-cols-12 items-center shadow-xs">
        <div className="md:col-span-7 p-6">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[11px] font-bold mb-2">
            Self-Discovery Compass
          </span>
          <h2 className="text-xl font-extrabold text-[var(--text-primary)] mb-1.5">
            Every curiosity is a clue to your future path
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            Mix what excites you, your natural strengths, and how you love to work—then explore
            matching South African careers.
          </p>
        </div>
        <div className="md:col-span-5 bg-amber-100/40 dark:bg-black/20 min-h-[155px] flex items-center justify-center">
          {!imgFailed ? (
            <img
              src={DISCOVER_IMG}
              alt="South African learner holding a glowing compass surrounded by passion symbols"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover max-h-48"
            />
          ) : (
            <Compass className="w-10 h-10 text-amber-500 animate-float-slow" />
          )}
        </div>
      </div>

      {tabParam === 'interests' && (
        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-6 space-y-6 animate-pop-in">
          <div>
            <h2 className="text-base font-extrabold text-[var(--text-primary)] mb-1">
              1. Which areas spark your curiosity? (Select up to 6)
            </h2>
            <p className="text-xs text-[var(--text-muted)] mb-3">
              Selected:{' '}
              <span className="font-mono font-bold text-amber-600 dark:text-amber-300">
                {interests.length}/6
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map((item) => {
                const active = interests.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggle(interests, setInterests, item, 6)}
                    className={`px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 border-amber-500 text-white shadow-sm scale-[1.03]'
                        : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-amber-400 hover:bg-amber-50/60 dark:hover:bg-amber-950/30'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-base font-extrabold text-[var(--text-primary)] mb-1">
              2. Which school subjects do you enjoy most? (Select up to 5)
            </h2>
            <div className="flex flex-wrap gap-2 mt-3">
              {subjectPool.map((sub) => {
                const active = favouriteSubjects.includes(sub);
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => toggle(favouriteSubjects, setFavouriteSubjects, sub, 5)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#DC2626] to-[#FB7185] border-[#DC2626] text-white shadow-sm scale-[1.03]'
                        : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--brand-primary)]'
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setSearchParams({ tab: 'strengths' })}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-sm font-semibold transition-all hover:-translate-y-0.5 cursor-pointer shadow-sm"
            >
              Continue to Strengths &amp; Style
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      )}

      {tabParam === 'strengths' && (
        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-6 space-y-6 animate-pop-in">
          <div>
            <h2 className="text-base font-extrabold text-[var(--text-primary)] mb-1">
              3. Which strengths sound most like you? (Select up to 5)
            </h2>
            <div className="flex flex-wrap gap-2 mt-3">
              {STRENGTH_OPTIONS.map((item) => {
                const active = strengths.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggle(strengths, setStrengths, item, 5)}
                    className={`px-3.5 py-2 rounded-2xl text-xs font-bold border transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 border-emerald-500 text-white shadow-sm scale-[1.03]'
                        : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-emerald-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/30'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5 pt-2">
            <div className="p-4 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)]">
              <div className="flex justify-between text-xs font-semibold text-[var(--text-primary)] mb-2">
                <span>Analytical Problem Solving</span>
                <span className="font-mono text-[var(--brand-primary)]">{problemSolvingPref}/5</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={problemSolvingPref}
                onChange={(e) => setProblemSolvingPref(Number(e.target.value))}
                className="w-full accent-[var(--brand-primary)]"
              />
              <div className="flex justify-between text-[11px] text-[var(--text-muted)] mt-1">
                <span>Prefer routine tasks</span>
                <span>Love complex puzzles</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)]">
              <div className="flex justify-between text-xs font-semibold text-[var(--text-primary)] mb-2">
                <span>Creative & Hands-On Building</span>
                <span className="font-mono text-[var(--brand-primary)]">
                  {creativePracticalPref}/5
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={creativePracticalPref}
                onChange={(e) => setCreativePracticalPref(Number(e.target.value))}
                className="w-full accent-[var(--brand-primary)]"
              />
              <div className="flex justify-between text-[11px] text-[var(--text-muted)] mt-1">
                <span>Structured guidelines</span>
                <span>Inventing & making</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)]">
              <div className="flex justify-between text-xs font-semibold text-[var(--text-primary)] mb-2">
                <span>Working With People</span>
                <span className="font-mono text-[var(--brand-primary)]">{peopleSystemsPref}/5</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                value={peopleSystemsPref}
                onChange={(e) => setPeopleSystemsPref(Number(e.target.value))}
                className="w-full accent-[var(--brand-primary)]"
              />
              <div className="flex justify-between text-[11px] text-[var(--text-muted)] mt-1">
                <span>Independent focus</span>
                <span>Helping & leading people</span>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Preferred Working Environment
              </label>
              <select
                value={workEnvironment}
                onChange={(e) => setWorkEnvironment(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl border infi-input text-sm"
              >
                <option value="office-tech">Tech & Collaborative Office</option>
                <option value="people-service">Clinics, Classrooms & Community Spaces</option>
                <option value="studio-creative">Design & Media Studio</option>
                <option value="lab-field">Science Lab or Outdoor Field Site</option>
                <option value="workshop-site">Engineering Site or Technical Workshop</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                Personal Ambition (Optional)
              </label>
              <input
                type="text"
                value={ambitions}
                onChange={(e) => setAmbitions(e.target.value)}
                placeholder="e.g., Improve community clinics or start a digital business"
                className="w-full px-3.5 py-2.5 rounded-2xl border infi-input text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              disabled={saving}
              onClick={handleGenerateMatches}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
            >
              <CheckCircle2 className="w-4 h-4" />
              {saving ? 'Updating Matches...' : 'See My Career Matches'}
            </button>
          </div>
        </div>
      )}

      {tabParam === 'matches' && (
        <div className="space-y-8">
          {!matches ? (
            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-8 text-center">
              <p className="text-sm text-[var(--text-secondary)] mb-4">
                Select a few interests and strengths to generate personalised career suggestions.
              </p>
              <button
                type="button"
                onClick={() => setSearchParams({ tab: 'interests' })}
                className="px-4 py-2 rounded-2xl bg-[var(--brand-primary)] text-white text-sm font-semibold cursor-pointer"
              >
                Start Discovery
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-2xl p-4 text-xs text-[var(--text-secondary)]">
                <span>
                  Matches combine your chosen interests ({interests.length}), strengths (
                  {strengths.length}), favourite subjects, and working style preferences.
                </span>
                <button
                  type="button"
                  onClick={() => setSearchParams({ tab: 'interests' })}
                  className="inline-flex items-center gap-1.5 text-[var(--brand-primary)] font-semibold hover:underline whitespace-nowrap ml-3 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Update Answers
                </button>
              </div>

              {renderMatchTier(
                '1. Strong Matches',
                'Careers aligning closely with your top interests, strengths, and subjects.',
                matches.strongMatches
              )}
              {renderMatchTier(
                '2. Worth Exploring',
                'Solid pathways that blend several of your strengths with new skill areas.',
                matches.worthExploring
              )}
              {renderMatchTier(
                '3. Unexpected Possibilities',
                'Adjacent South African fields you might not have considered yet.',
                matches.unexpectedPossibilities
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
