import React, { useMemo, useState } from 'react';
import { BookOpen, Plus, School, ShieldCheck, Trash2, Users } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useApp } from '../context/AppContext';
import { useTheme } from '../context/ThemeContext';

export default function SchoolDashboardPage() {
  const {
    profile,
    schoolSummaries,
    schoolResources,
    addSchoolResource,
    deleteSchoolResource,
    switchWorkspacePreset,
  } = useApp();
  const { activeMoodMeta, colorMode } = useTheme();

  const [resTitle, setResTitle] = useState('');
  const [resCategory, setResCategory] = useState('Subject Planning');
  const [resGrades, setResGrades] = useState('Grade 9, Grade 10');
  const [resDesc, setResDesc] = useState('');
  const [saving, setSaving] = useState(false);

  const supportRequests = useMemo(
    () => schoolSummaries.filter((s) => s.supportRequested),
    [schoolSummaries]
  );

  const totalMissions = useMemo(
    () => schoolSummaries.reduce((sum, s) => sum + (s.completedMissionsCount || 0), 0),
    [schoolSummaries]
  );

  const careerInterestCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    schoolSummaries.forEach((s) => {
      (s.careerInterests || []).forEach((ci) => {
        counts[ci] = (counts[ci] || 0) + 1;
      });
    });
    return Object.entries(counts)
      .map(([career, learners]) => ({ career: career.slice(0, 18), learners }))
      .slice(0, 6);
  }, [schoolSummaries]);

  if (profile?.role !== 'educator') {
    return (
      <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-8 text-center max-w-lg mx-auto space-y-4">
        <ShieldCheck className="w-10 h-10 text-[var(--brand-primary)] mx-auto animate-float-slow" />
        <h1 className="text-lg font-bold text-[var(--text-primary)]">School Educator Portal</h1>
        <p className="text-xs text-[var(--text-secondary)]">
          You are currently viewing a learner workspace. Switch to the School Educator view to
          explore consented learner summaries and publish school guidance resources.
        </p>
        <button
          type="button"
          onClick={() => switchWorkspacePreset('educator')}
          className="px-4 py-2 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-xs font-semibold cursor-pointer"
        >
          Switch to Educator View
        </button>
      </div>
    );
  }

  const handlePublishResource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resTitle.trim() || !resDesc.trim()) return;
    setSaving(true);
    try {
      const gradesArr = resGrades
        .split(',')
        .map((g) => g.trim())
        .filter(Boolean)
        .slice(0, 5);
      await addSchoolResource({
        title: resTitle.trim(),
        category: resCategory,
        targetGrades: gradesArr.length > 0 ? gradesArr : ['All Grades'],
        description: resDesc.trim(),
      });
      setResTitle('');
      setResDesc('');
    } finally {
      setSaving(false);
    }
  };

  const axisStroke = colorMode === 'dark' ? '#CBD5E1' : '#64748B';
  const gridStroke = colorMode === 'dark' ? 'rgba(252,165,165,0.12)' : '#E2E8F0';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[var(--brand-ink)]">
            {profile.schoolName} · School Code: {profile.schoolCode}
          </p>
          <h1 className="text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2 mt-0.5">
            <School className="w-6 h-6 text-[var(--brand-primary)]" />
            School Educator Portal
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Consent-gated learner career trends, support requests, and school guidance resources.
          </p>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="p-4 rounded-3xl bg-[var(--surface-tint)] border border-[var(--border-tint)] text-xs text-[var(--brand-ink)] flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[var(--brand-primary)]" />
        <span>
          <strong>Minor Safeguarding &amp; Consent Enforcement:</strong> Only learners who explicitly
          opted in to school summary sharing appear below. Private academic report uploads and
          Talent Portfolios are never exposed to staff automatically.
        </span>
      </div>

      {/* KPI Row */}
      <div className="grid sm:grid-cols-4 gap-4">
        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 infi-card-lift">
          <div className="text-xs text-[var(--text-muted)]">Consented Learners</div>
          <div className="text-2xl font-extrabold text-[var(--text-primary)] mt-1 font-mono tabular-nums">
            {schoolSummaries.length}
          </div>
        </div>
        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 infi-card-lift">
          <div className="text-xs text-[var(--text-muted)]">Support Requests</div>
          <div className="text-2xl font-extrabold text-[var(--brand-primary)] mt-1 font-mono tabular-nums">
            {supportRequests.length}
          </div>
        </div>
        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 infi-card-lift">
          <div className="text-xs text-[var(--text-muted)]">Completed Missions</div>
          <div className="text-2xl font-extrabold text-[var(--text-primary)] mt-1 font-mono tabular-nums">
            {totalMissions}
          </div>
        </div>
        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 infi-card-lift">
          <div className="text-xs text-[var(--text-muted)]">Published School Guides</div>
          <div className="text-2xl font-extrabold text-[var(--text-primary)] mt-1 font-mono tabular-nums">
            {schoolResources.length}
          </div>
        </div>
      </div>

      {/* Engagement Chart & Support Requests */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5">
          <h2 className="text-sm font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
            <Users className="w-4 h-4 text-[var(--brand-primary)]" />
            Aggregated Learner Career Interests
          </h2>
          {careerInterestCounts.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)] py-10 text-center">
              Interest trends will appear once learners at your school opt in.
            </p>
          ) : (
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={careerInterestCounts}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                  <XAxis dataKey="career" tick={{ fontSize: 10, fill: axisStroke }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: axisStroke }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: colorMode === 'dark' ? '#210D11' : '#FFFFFF',
                      borderColor: colorMode === 'dark' ? '#FCA5A544' : '#E2E8F0',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="learners" fill={activeMoodMeta.primary} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-3">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">
            Learners Requesting Guidance or Support ({supportRequests.length})
          </h2>
          {supportRequests.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No open support requests right now.</p>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {supportRequests.map((req) => (
                <div key={req.uid} className="py-3 text-xs space-y-1">
                  <div className="flex items-center justify-between font-bold text-[var(--text-primary)]">
                    <span>
                      {req.firstName} · Grade {req.grade}
                    </span>
                    <span className="font-mono text-[var(--brand-ink)]">{req.averageBand}</span>
                  </div>
                  <p className="text-[var(--text-secondary)]">
                    {req.supportTopic || 'Requested general guidance check-in'}
                  </p>
                  {req.subjectsNeedingAttention.length > 0 && (
                    <p className="text-[var(--text-muted)]">
                      Focus subjects: {req.subjectsNeedingAttention.join(', ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Consented Learner Participation Table */}
      <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl overflow-hidden">
        <div className="p-4 border-b border-[var(--border-subtle)]">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">
            Consented Learner Participation Summaries
          </h2>
        </div>
        {schoolSummaries.length === 0 ? (
          <div className="p-6 text-xs text-[var(--text-muted)]">
            No consented learner summaries linked to school code{' '}
            <strong>{profile.schoolCode}</strong> yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[var(--surface-subtle)] border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                <tr>
                  <th className="p-3.5 font-semibold">Learner (First Name)</th>
                  <th className="p-3.5 font-semibold">Grade</th>
                  <th className="p-3.5 font-semibold">Roadmap Goal</th>
                  <th className="p-3.5 font-semibold text-right">Missions</th>
                  <th className="p-3.5 font-semibold">Summary Band</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {schoolSummaries.map((s) => (
                  <tr key={s.uid}>
                    <td className="p-3.5 font-semibold text-[var(--text-primary)]">{s.firstName}</td>
                    <td className="p-3.5 text-[var(--text-secondary)]">Grade {s.grade}</td>
                    <td className="p-3.5 text-[var(--text-secondary)]">
                      {s.roadmapGoal || 'Exploring options'}
                    </td>
                    <td className="p-3.5 text-right font-mono tabular-nums">
                      {s.completedMissionsCount}
                    </td>
                    <td className="p-3.5 text-[var(--text-secondary)]">{s.averageBand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Publish & Manage School Resources */}
      <div className="grid lg:grid-cols-12 gap-6">
        <form
          onSubmit={handlePublishResource}
          className="lg:col-span-5 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-4 self-start"
        >
          <h2 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-[var(--brand-primary)]" />
            Share School Guidance Resource
          </h2>
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
              Title *
            </label>
            <input
              type="text"
              required
              value={resTitle}
              onChange={(e) => setResTitle(e.target.value)}
              placeholder="e.g., Grade 9 Subject Choice Workshop Slides"
              className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                Category
              </label>
              <select
                value={resCategory}
                onChange={(e) => setResCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
              >
                <option value="Subject Planning">Subject Planning</option>
                <option value="Academic Support">Academic Support</option>
                <option value="Opportunity Notice">Opportunity Notice</option>
                <option value="Career Workshop">Career Workshop</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
                Target Grades
              </label>
              <input
                type="text"
                value={resGrades}
                onChange={(e) => setResGrades(e.target.value)}
                className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">
              Guidance Details *
            </label>
            <textarea
              rows={3}
              required
              value={resDesc}
              onChange={(e) => setResDesc(e.target.value)}
              placeholder="Include room times, checklist tips, or how learners can prepare..."
              className="w-full px-3 py-2 rounded-2xl border infi-input text-xs"
            />
          </div>
          <button
            type="submit"
            disabled={saving}
            className="w-full py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
          >
            {saving ? 'Publishing...' : 'Publish to School'}
          </button>
        </form>

        <div className="lg:col-span-7 bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-5 space-y-3">
          <h2 className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[var(--brand-primary)]" />
            Published School Resources ({schoolResources.length})
          </h2>
          {schoolResources.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">No school guidance resources published yet.</p>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {schoolResources.map((r) => (
                <div key={r.id} className="py-3 flex items-start justify-between gap-3 text-xs">
                  <div>
                    <div className="font-semibold text-[var(--brand-ink)]">
                      {r.category} · {r.targetGrades.join(', ')}
                    </div>
                    <div className="font-bold text-[var(--text-primary)] text-sm mt-0.5">
                      {r.title}
                    </div>
                    <p className="text-[var(--text-secondary)] mt-1">{r.description}</p>
                    <div className="text-[11px] text-[var(--text-muted)] mt-1">
                      Shared by {r.educatorName}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteSchoolResource(r.id)}
                    className="p-1.5 rounded-xl text-[var(--text-muted)] hover:text-[var(--brand-primary)] cursor-pointer"
                    aria-label="Delete resource"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
