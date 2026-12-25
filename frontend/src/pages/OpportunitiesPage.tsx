import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, Check, GraduationCap, Search } from 'lucide-react';
import { useApp, SavedOpportunityItem } from '../context/AppContext';
import {
  CAREER_CATEGORIES,
  OPPORTUNITIES_DIRECTORY,
  SA_PROVINCES,
} from '../data/saCurriculumAndCareers';

const OPP_TYPES = [
  'All',
  'University',
  'TVET College',
  'Bursary',
  'Scholarship',
  'Learnership',
  'Apprenticeship',
  'Internship',
  'Skills Programme',
];

export default function OpportunitiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialType = searchParams.get('type') || 'All';

  const {
    profile,
    savedOpportunities,
    toggleSaveOpportunity,
    updateOpportunityStatus,
  } = useApp();

  const [oppType, setOppType] = useState(initialType);
  const [province, setProvince] = useState('All');
  const [gradeFilter, setGradeFilter] = useState<string>(profile?.grade ? String(profile.grade) : 'All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [queryText, setQueryText] = useState('');
  const [viewMode, setViewMode] = useState<'directory' | 'saved'>('directory');

  React.useEffect(() => {
    setOppType(searchParams.get('type') || 'All');
  }, [searchParams]);

  const oppTypeStyle = (t: string) => {
    switch (t) {
      case 'University':
        return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-200';
      case 'TVET College':
        return 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-200';
      case 'Bursary':
      case 'Scholarship':
        return 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200';
      case 'Learnership':
      case 'Apprenticeship':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200';
      default:
        return 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200';
    }
  };

  const filtered = useMemo(() => {
    const q = queryText.toLowerCase().trim();
    const g = gradeFilter === 'All' ? 0 : Number(gradeFilter);
    return OPPORTUNITIES_DIRECTORY.filter((opp) => {
      const typeOk = oppType === 'All' || opp.oppType === oppType;
      const provOk = province === 'All' || opp.province === 'National' || opp.province === province;
      const gradeOk = !g || opp.targetGrades.includes(g);
      const catOk =
        categoryFilter === 'All' || opp.careerCategories.includes(categoryFilter as never);
      const qOk =
        !q ||
        opp.title.toLowerCase().includes(q) ||
        opp.provider.toLowerCase().includes(q) ||
        opp.qualificationFocus.toLowerCase().includes(q);
      return typeOk && provOk && gradeOk && catOk && qOk;
    });
  }, [oppType, province, gradeFilter, categoryFilter, queryText]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--text-primary)] flex items-center gap-2">
            <span className="w-9 h-9 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-xs">
              <GraduationCap className="w-5 h-5" />
            </span>
            Opportunity Matcher
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Explore South African study and funding pathways. Demonstration records are clearly
            labelled—always verify live closing dates with official institutions.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[var(--surface-pill)] rounded-2xl self-start">
          <button
            type="button"
            onClick={() => setViewMode('directory')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
              viewMode === 'directory'
                ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-sm'
                : 'text-[var(--text-muted)]'
            }`}
          >
            Directory ({filtered.length})
          </button>
          <button
            type="button"
            onClick={() => setViewMode('saved')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
              viewMode === 'saved'
                ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-sm'
                : 'text-[var(--text-muted)]'
            }`}
          >
            Saved &amp; Tracker ({savedOpportunities.length})
          </button>
        </div>
      </div>

      {/* Playful Quick Type Pills */}
      {viewMode === 'directory' && (
        <div className="flex flex-wrap gap-2">
          {['All', 'University', 'TVET College', 'Bursary', 'Learnership', 'Scholarship'].map((t) => {
            const active = oppType === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setOppType(t);
                  if (t !== 'All') setSearchParams({ type: t });
                  else setSearchParams({});
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer ${
                  active
                    ? 'bg-teal-600 border-teal-600 text-white shadow-sm'
                    : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-teal-400'
                }`}
              >
                {t === 'All' ? 'All Pathways' : t}
              </button>
            );
          })}
        </div>
      )}

      {viewMode === 'directory' && (
        <>
          <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-4 grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="relative lg:col-span-2">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder="Search NSFAS, TVET, engineering, bursary..."
                className="w-full pl-9 pr-3 py-2 rounded-2xl border infi-input text-xs"
              />
            </div>

            <select
              value={oppType}
              onChange={(e) => {
                setOppType(e.target.value);
                if (e.target.value !== 'All') setSearchParams({ type: e.target.value });
                else setSearchParams({});
              }}
              className="px-3 py-2 rounded-2xl border infi-input text-xs"
            >
              {OPP_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All Opportunity Types' : t}
                </option>
              ))}
            </select>

            <select
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              className="px-3 py-2 rounded-2xl border infi-input text-xs"
            >
              <option value="All">All Provinces</option>
              {SA_PROVINCES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>

            <div className="grid grid-cols-2 gap-2">
              <select
                value={gradeFilter}
                onChange={(e) => setGradeFilter(e.target.value)}
                className="px-2.5 py-2 rounded-2xl border infi-input text-xs"
              >
                <option value="All">All Gr</option>
                {[8, 9, 10, 11, 12].map((g) => (
                  <option key={g} value={String(g)}>
                    Gr {g}
                  </option>
                ))}
              </select>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-2.5 py-2 rounded-2xl border infi-input text-xs"
              >
                <option value="All">Field</option>
                {CAREER_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map((opp) => {
              const saved = savedOpportunities.some((s) => s.opportunityId === opp.id);
              return (
                <div
                  key={opp.id}
                  className="group bg-[var(--surface-card)] border border-[var(--border-subtle)] hover:border-teal-400 rounded-3xl p-5 flex flex-col justify-between space-y-4 infi-card-lift"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className={`px-2.5 py-0.5 rounded-full font-bold ${oppTypeStyle(opp.oppType)}`}>
                        {opp.oppType}
                      </span>
                      <span className="font-semibold text-[var(--text-muted)]">
                        {opp.province} · Grades {opp.targetGrades.join(', ')}
                      </span>
                    </div>
                    <h2 className="text-base font-extrabold text-[var(--text-primary)]">{opp.title}</h2>
                    <div className="text-xs font-medium text-[var(--text-muted)]">
                      {opp.provider}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      <strong className="text-[var(--text-primary)]">Focus:</strong>{' '}
                      {opp.qualificationFocus}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {opp.requirementsSummary}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">{opp.closingWindow}</p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    <span className="text-[11px] text-[var(--text-muted)]">
                      {opp.isDemonstrationRecord ? 'Demonstration guide — verify official source' : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        toggleSaveOpportunity({
                          opportunityId: opp.id,
                          title: opp.title,
                          oppType: opp.oppType,
                        })
                      }
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl border text-xs font-bold cursor-pointer shrink-0 transition-transform active:scale-95 ${
                        saved
                          ? 'bg-teal-600 border-teal-600 text-white shadow-xs'
                          : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-teal-500'
                      }`}
                    >
                      {saved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                      {saved ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {viewMode === 'saved' && (
        <div className="space-y-4">
          {savedOpportunities.length === 0 ? (
            <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-8 text-center text-xs text-[var(--text-secondary)]">
              No saved opportunities yet. Bookmark any University, TVET, Bursary, or Learnership
              guide to track your research and notes.
            </div>
          ) : (
            savedOpportunities.map((item) => (
              <div
                key={item.id}
                className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[var(--brand-ink)]">
                      {item.oppType}
                    </div>
                    <h3 className="text-base font-bold text-[var(--text-primary)]">{item.title}</h3>
                  </div>
                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateOpportunityStatus(
                        item.id,
                        e.target.value as SavedOpportunityItem['status'],
                        item.notes
                      )
                    }
                    className="px-3 py-1.5 rounded-2xl border infi-input text-xs font-semibold"
                  >
                    <option value="saved">Saved</option>
                    <option value="researching">Researching Requirements</option>
                    <option value="applying">Preparing Application</option>
                    <option value="submitted">Submitted</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                    Personal Notes
                  </label>
                  <input
                    type="text"
                    value={item.notes}
                    onChange={(e) => updateOpportunityStatus(item.id, item.status, e.target.value)}
                    placeholder="Write reminder notes (e.g., ask teacher for reference letter)..."
                    className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
                  />
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
