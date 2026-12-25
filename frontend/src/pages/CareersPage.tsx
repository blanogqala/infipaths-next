import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Briefcase,
  Check,
  GitCompare,
  MapPin,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import BrandLogo from '../components/BrandLogo';
import ThemeSwitcher from '../components/ThemeSwitcher';
import {
  CAREER_CATEGORIES,
  CAREERS_LIBRARY,
  CareerProfile,
  evaluateDiscoveryMatches,
} from '../data/saCurriculumAndCareers';

const CAREERS_BANNER_IMG = '/src/assets/images/hero_fun_pathways_1796733691638.jpg';

export default function CareersPage({ publicMode = false }: { publicMode?: boolean }) {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'explore';
  const selectedId = searchParams.get('id') || '';

  const { profile, assessments, savedCareers, toggleSaveCareer } = useApp();

  const [category, setCategory] = useState<string>('All');
  const [queryText, setQueryText] = useState('');
  const [compareIds, setCompareIds] = useState<string[]>(['software-developer', 'civil-engineer']);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);

  const matchesOnly = !publicMode && searchParams.get('matches') === '1';
  const matchReasons = useMemo(() => {
    if (publicMode || profile?.role !== 'learner') return new Map<string, string>();
    const latest = assessments[0];
    const input = {
      interests: profile.interests,
      strengths: profile.strengths,
      favouriteSubjects: latest?.favouriteSubjects?.filter((s) => profile.subjects.includes(s)) ?? profile.subjects,
      problemSolvingPref: latest?.problemSolvingPref ?? 3,
      creativePracticalPref: latest?.creativePracticalPref ?? 3,
      peopleSystemsPref: latest?.peopleSystemsPref ?? 3,
      workEnvironment: profile.workEnvironment,
      ambitions: profile.ambitions,
    };
    if (!input.interests.length && !input.strengths.length && !input.favouriteSubjects.length) return new Map<string, string>();
    return new Map(evaluateDiscoveryMatches(input).strongMatches.map((item) => [item.career.id, item.reasons.join(' ')]));
  }, [profile, assessments, publicMode]);

  const filteredCareers = useMemo(() => {
    const q = queryText.toLowerCase().trim();
    return CAREERS_LIBRARY.filter((c) => {
      const catOk = category === 'All' || c.category === category;
      const textOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.shortSummary.toLowerCase().includes(q) ||
        c.recommendedSubjects.some((s) => s.toLowerCase().includes(q));
      return catOk && textOk && (!matchesOnly || matchReasons.has(c.id));
    }).sort((a, b) => Number(matchReasons.has(b.id)) - Number(matchReasons.has(a.id)));
  }, [category, queryText, matchesOnly, matchReasons]);

  const activeCareer: CareerProfile | undefined = useMemo(
    () => CAREERS_LIBRARY.find((c) => c.id === selectedId),
    [selectedId]
  );

  const comparedCareers = useMemo(
    () => CAREERS_LIBRARY.filter((c) => compareIds.includes(c.id)),
    [compareIds]
  );

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 3
        ? [...prev, id]
        : [prev[1], prev[2], id]
    );
  };

  return (
    <div className={publicMode ? 'min-h-screen bg-[var(--surface-bg)] text-[var(--text-primary)]' : ''}>
      {publicMode && (
        <header className="sticky top-0 z-30 bg-[var(--surface-card)]/95 backdrop-blur border-b border-[var(--border-subtle)] px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="cursor-pointer flex items-center shrink-0"
          >
            <BrandLogo size="md" />
          </button>
          <div className="flex items-center gap-3 shrink-0">
            <ThemeSwitcher compact />
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--brand-ink)] cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </button>
          </div>
        </header>
      )}

      <div className={publicMode ? 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6' : 'space-y-6'}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-[var(--brand-primary)]" />
              Career Explorer
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Explore 12 South African career categories with illustrative qualification routes,
              daily realities, and side-by-side comparisons.
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-[var(--surface-pill)] rounded-2xl self-start">
            {[
              { id: 'explore', label: 'Career Library' },
              { id: 'compare', label: `Compare (${compareIds.length}/3)` },
              { id: 'reality', label: 'Career Reality' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSearchParams({ tab: t.id })}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  tab === t.id
                    ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-sm'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {!activeCareer && (
          <div className="bg-gradient-to-r from-sky-50/90 via-white to-rose-50/70 dark:from-[#0F2036] dark:via-[#210D11] dark:to-[#2C1016] border border-sky-200 dark:border-sky-800/40 rounded-3xl overflow-hidden grid md:grid-cols-12 items-center shadow-xs">
            <div className="md:col-span-7 p-6">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-sky-600 text-white text-[11px] font-bold mb-2">
                Explore SA Pathways
              </span>
              <h2 className="text-xl font-extrabold text-[var(--text-primary)] mb-1.5">
                Compare real careers, subjects, and daily realities
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Browse 12 career fields, compare up to 3 options side by side, and uncover what
                daily work really feels like in South Africa.
              </p>
            </div>
            <div className="md:col-span-5 bg-sky-100/40 dark:bg-black/20 min-h-[150px] flex items-center justify-center">
              {!bannerImgFailed ? (
                <img
                  src={CAREERS_BANNER_IMG}
                  alt="South African high school students exploring diverse careers together"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerImgFailed(true)}
                  className="w-full h-full object-cover max-h-48"
                />
              ) : (
                <Briefcase className="w-10 h-10 text-sky-600 animate-float-slow" />
              )}
            </div>
          </div>
        )}

        {/* Detail View for Selected Career */}
        {activeCareer && (
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <button
                  type="button"
                  onClick={() => {
                    const next = new URLSearchParams(searchParams);
                    next.delete('id');
                    setSearchParams(next);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--brand-primary)] hover:underline mb-2 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to all careers
                </button>
                <div className="text-xs font-semibold text-[var(--text-muted)]">
                  {activeCareer.category}
                </div>
                <h2 className="text-2xl font-extrabold text-[var(--text-primary)] mt-0.5">
                  {activeCareer.title}
                </h2>
                <p className="text-sm text-[var(--text-secondary)] mt-2 max-w-3xl">
                  {activeCareer.whatTheyDo}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    toggleSaveCareer({
                      careerId: activeCareer.id,
                      title: activeCareer.title,
                      category: activeCareer.category,
                    })
                  }
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border text-xs font-semibold cursor-pointer ${
                    savedCareers.some((s) => s.careerId === activeCareer.id)
                      ? 'bg-[var(--surface-tint)] border-[var(--brand-primary)] text-[var(--brand-ink)]'
                      : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  {savedCareers.some((s) => s.careerId === activeCareer.id) ? 'Saved' : 'Save Career'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    toggleCompare(activeCareer.id);
                    setSearchParams({ tab: 'compare' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)] hover:border-[var(--brand-primary)] text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
                >
                  <GitCompare className="w-3.5 h-3.5" />
                  Compare
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/app/roadmap?goal=${encodeURIComponent(activeCareer.title)}&careerId=${activeCareer.id}`
                    )
                  }
                  className="px-4 py-2 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-xs font-semibold cursor-pointer"
                >
                  Plan Roadmap
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-[var(--text-primary)] mb-1.5">
                    Daily Responsibilities
                  </h3>
                  <ul className="space-y-1.5 text-[var(--text-secondary)] text-xs list-disc pl-4">
                    {activeCareer.dailyResponsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-[var(--text-primary)] mb-1.5">
                    Recommended High School Subjects
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {activeCareer.recommendedSubjects.join(' · ')}
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-[var(--text-primary)] mb-1.5">Useful Skills</h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {activeCareer.usefulSkills.join(' · ')}
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-[var(--text-primary)] mb-1.5">
                    Working Environments
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {activeCareer.workingEnvironments.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-[var(--text-primary)] mb-1.5">
                    Qualification Pathways (Illustrative)
                  </h3>
                  <ul className="space-y-1.5 text-[var(--text-secondary)] text-xs list-disc pl-4">
                    {activeCareer.qualificationPathways.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-[var(--text-primary)] mb-1.5">
                    Possible Study Institutions
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {activeCareer.possibleInstitutions.join(' · ')}
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-[var(--text-primary)] mb-1.5">
                    Typical Study Duration
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">{activeCareer.studyDuration}</p>
                </div>
                <div>
                  <h3 className="font-bold text-[var(--text-primary)] mb-1.5">Career Progression</h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {activeCareer.careerProgression.join(' → ')}
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-[var(--text-primary)] mb-1.5">
                    Challenges & Realities
                  </h3>
                  <ul className="space-y-1 text-[var(--text-secondary)] text-xs list-disc pl-4">
                    {activeCareer.challengesAndRealities.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">Source & Guidance Note:</strong>{' '}
              {activeCareer.sourceNote}
            </div>
          </div>
        )}

        {/* Career Library View */}
        {!activeCareer && tab === 'explore' && (
          <div className="space-y-5">
            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-4 flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  placeholder="Search careers, subjects (e.g., Mathematics, Life Sciences)..."
                  className="w-full pl-9 pr-3.5 py-2 rounded-2xl border infi-input text-sm"
                />
              </div>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-3.5 py-2 rounded-2xl border infi-input text-sm"
              >
                <option value="All">All 12 Career Categories</option>
                {CAREER_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {!publicMode && <div className="flex flex-wrap items-center gap-3"><button type="button" aria-pressed={matchesOnly} className={`infi-choice-pill ${matchesOnly ? 'active' : ''}`} onClick={() => setSearchParams((previous) => { const next = new URLSearchParams(previous); if (matchesOnly) next.delete('matches'); else next.set('matches', '1'); return next; })}>My matches ({matchReasons.size})</button><span className="text-xs text-[var(--text-muted)]">Highlighted careers are suggested starting points, not guarantees or restrictions.</span>{matchReasons.size === 0 && <button onClick={() => navigate('/onboarding')} className="text-xs font-bold text-[var(--brand-ink)]">Complete Setup Wizard →</button>}</div>}
            {filteredCareers.length === 0 ? (
              <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-8 text-center text-sm text-[var(--text-secondary)]">
                No careers matched your filter. Try clearing the search box or choosing another category.
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCareers.map((career) => {
                  const isSaved = savedCareers.some((s) => s.careerId === career.id);
                  const isCompared = compareIds.includes(career.id);
                  return (
                    <div
                      key={career.id}
                      className={`group bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-sky-400 rounded-3xl p-5 flex flex-col justify-between infi-card-lift shadow-2xs ${matchReasons.has(career.id) ? "infi-matched-career" : ""}`}
                    >
                      <div>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200 mb-2">
                          {career.category}
                        </span>
                        {matchReasons.has(career.id) && <div className="infi-match-label">★ Suggested for you</div>}
                        <h3 className="text-base font-extrabold text-[var(--text-primary)] group-hover:text-[var(--brand-ink)] transition-colors mb-1.5">
                          {career.title}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-3">
                          {career.shortSummary}
                        </p>
                        {matchReasons.has(career.id) && <p className="text-xs text-[var(--brand-ink)] mb-3">{matchReasons.get(career.id)}</p>}
                        <p className="text-xs text-[var(--text-muted)]">
                          <strong className="text-[var(--text-primary)]">Key subjects:</strong>{' '}
                          {career.recommendedSubjects.slice(0, 3).join(', ')}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSearchParams({ id: career.id })}
                          className="text-xs font-semibold text-[var(--brand-primary)] hover:underline cursor-pointer"
                        >
                          View Profile →
                        </button>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => toggleCompare(career.id)}
                            className={`px-2.5 py-1 rounded-xl text-xs font-semibold border cursor-pointer ${
                              isCompared
                                ? 'bg-[var(--surface-tint)] border-[var(--brand-primary)] text-[var(--brand-ink)]'
                                : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                            }`}
                          >
                            {isCompared ? 'Comparing' : 'Compare'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              toggleSaveCareer({
                                careerId: career.id,
                                title: career.title,
                                category: career.category,
                              })
                            }
                            aria-label="Bookmark career"
                            className={`p-1.5 rounded-xl border cursor-pointer ${
                              isSaved
                                ? 'bg-[var(--surface-tint)] border-[var(--brand-primary)] text-[var(--brand-primary)]'
                                : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {isSaved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Comparison Tool */}
        {!activeCareer && tab === 'compare' && (
          <div className="space-y-4">
            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-[var(--text-primary)] mr-2">
                Select up to 3 careers to compare:
              </span>
              {CAREERS_LIBRARY.map((c) => {
                const selected = compareIds.includes(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleCompare(c.id)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-medium border cursor-pointer ${
                      selected
                        ? 'bg-[var(--surface-tint)] border-[var(--brand-primary)] text-[var(--brand-ink)]'
                        : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {c.title}
                  </button>
                );
              })}
            </div>

            {comparedCareers.length === 0 ? (
              <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-8 text-center text-sm text-[var(--text-secondary)]">
                Choose 2 or 3 careers above to compare them side by side.
              </div>
            ) : (
              <div className="overflow-x-auto bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border-subtle)] bg-[var(--surface-subtle)]">
                      <th className="p-4 font-bold text-[var(--text-secondary)] w-44">Dimension</th>
                      {comparedCareers.map((c) => (
                        <th key={c.id} className="p-4 font-bold text-[var(--brand-ink)] text-sm min-w-[220px]">
                          {c.title}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]">
                    <tr>
                      <td className="p-4 font-semibold text-[var(--text-primary)]">Category</td>
                      {comparedCareers.map((c) => (
                        <td key={c.id} className="p-4 text-[var(--text-secondary)]">{c.category}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-[var(--text-primary)]">
                        Recommended Subjects
                      </td>
                      {comparedCareers.map((c) => (
                        <td key={c.id} className="p-4 text-[var(--text-secondary)]">
                          {c.recommendedSubjects.join(', ')}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-[var(--text-primary)]">Pathways</td>
                      {comparedCareers.map((c) => (
                        <td key={c.id} className="p-4 text-[var(--text-secondary)]">
                          {c.qualificationPathways[0]}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-[var(--text-primary)]">Study Duration</td>
                      {comparedCareers.map((c) => (
                        <td key={c.id} className="p-4 text-[var(--text-secondary)]">{c.studyDuration}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-[var(--text-primary)]">Daily Realities</td>
                      {comparedCareers.map((c) => (
                        <td key={c.id} className="p-4 text-[var(--text-secondary)]">
                          {c.challengesAndRealities[0]}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Career Reality Tab */}
        {!activeCareer && tab === 'reality' && (
          <div className="grid md:grid-cols-2 gap-4">
            {CAREERS_LIBRARY.map((c) => (
              <div
                key={c.id}
                className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-2.5 infi-card-lift"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-[var(--text-primary)]">{c.title}</h3>
                  <span className="text-xs text-[var(--text-muted)] flex items-center gap-1 shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                    {c.workingEnvironments[0]}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{c.whatTheyDo}</p>
                <div className="pt-2 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                  <strong className="text-[var(--brand-ink)]">What to expect honestly:</strong>{' '}
                  {c.challengesAndRealities.join(' ')}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
