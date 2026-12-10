import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Palette, RefreshCw, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RED_MOODS, useTheme } from '../context/ThemeContext';
import { SA_PROVINCES } from '../data/saCurriculumAndCareers';

export default function ProfilePage() {
  const navigate = useNavigate();
  const {
    profile,
    mySchoolSummary,
    saveProfile,
    updateSchoolConsentAndSupport,
    switchWorkspacePreset,
    resetFreshLearnerProfile,
  } = useApp();
  const { mood, colorMode, setMood, setColorMode } = useTheme();

  const [firstName, setFirstName] = useState(profile?.firstName || '');
  const [lastName, setLastName] = useState(profile?.lastName || '');
  const [grade, setGrade] = useState<number>(profile?.grade || 10);
  const [province, setProvince] = useState(profile?.province || 'Gauteng');
  const [schoolName, setSchoolName] = useState(profile?.schoolName || '');
  const [schoolCode, setSchoolCode] = useState(profile?.schoolCode || '');
  const [academicGoals, setAcademicGoals] = useState(profile?.academicGoals || '');
  const [ambitions, setAmbitions] = useState(profile?.ambitions || '');

  const [consentGiven, setConsentGiven] = useState(profile?.shareAcademicSummaryWithSchool || false);
  const [supportRequested, setSupportRequested] = useState(mySchoolSummary?.supportRequested || false);
  const [supportTopic, setSupportTopic] = useState(mySchoolSummary?.supportTopic || '');

  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    if (!profile) return;
    setFirstName(profile.firstName || '');
    setLastName(profile.lastName || '');
    setGrade(profile.grade || 10);
    setProvince(profile.province || 'Gauteng');
    setSchoolName(profile.schoolName || '');
    setSchoolCode(profile.schoolCode || '');
    setAcademicGoals(profile.academicGoals || '');
    setAmbitions(profile.ambitions || '');
    setConsentGiven(profile.shareAcademicSummaryWithSchool || false);
  }, [profile]);

  if (!profile) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice('');
    try {
      await saveProfile({
        firstName: firstName.trim() || profile.firstName,
        lastName: lastName.trim(),
        grade: profile.role === 'educator' ? null : grade,
        province,
        schoolName: schoolName.trim(),
        schoolCode: schoolCode.trim() || 'INFI-ZA',
        academicGoals: academicGoals.trim(),
        ambitions: ambitions.trim(),
        shareAcademicSummaryWithSchool: consentGiven,
      });

      if (profile.role === 'learner') {
        await updateSchoolConsentAndSupport({
          consentGiven,
          supportRequested,
          supportTopic: supportTopic.trim(),
        });
      }
      setSavedNotice('Profile and privacy preferences updated.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">
          Profile &amp; Workspace Settings
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Personalise your South African school profile, red theme mood, academic goals, and
          educator sharing preferences.
        </p>
      </div>

      {savedNotice && (
        <div className="p-3.5 rounded-2xl bg-[#16A34A]/10 border border-[#16A34A]/30 text-[#16A34A] text-sm font-medium flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* Theme & Red Shade Mood Playground */}
      <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <Palette className="w-4 h-4 text-[var(--brand-primary)]" />
            <span>InfiPaths Shades-of-Red Theme</span>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-2xl bg-[var(--surface-pill)]">
            <button
              type="button"
              onClick={() => setColorMode('light')}
              className={`px-3 py-1 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                colorMode === 'light'
                  ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              Light Mode
            </button>
            <button
              type="button"
              onClick={() => setColorMode('dark')}
              className={`px-3 py-1 rounded-xl text-xs font-semibold cursor-pointer transition-colors ${
                colorMode === 'dark'
                  ? 'bg-[var(--surface-card)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-muted)]'
              }`}
            >
              Midnight Burgundy
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          {RED_MOODS.map((m) => {
            const active = mood === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMood(m.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer infi-card-lift ${
                  active
                    ? 'bg-[var(--surface-tint)] border-[var(--brand-primary)]'
                    : 'bg-[var(--surface-subtle)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  {[m.deep, m.primary, m.coral, m.rose].map((hex) => (
                    <span
                      key={hex}
                      className="w-4 h-4 rounded-full border border-white/50"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <div className="text-xs font-bold text-[var(--text-primary)]">{m.label}</div>
                <div className="text-[11px] text-[var(--text-muted)] font-mono mt-0.5">
                  {m.primary}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-6 space-y-5"
      >
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="profile-first-name"
              className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
            >
              First Name
            </label>
            <input
              id="profile-first-name"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-2xl border infi-input text-sm"
            />
          </div>
          <div>
            <label
              htmlFor="profile-last-name"
              className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
            >
              Last Name
            </label>
            <input
              id="profile-last-name"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-2xl border infi-input text-sm"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {profile.role === 'learner' && (
            <div>
              <label
                htmlFor="profile-grade"
                className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
              >
                Grade
              </label>
              <select
                id="profile-grade"
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value))}
                className="w-full px-3.5 py-2 rounded-2xl border infi-input text-sm"
              >
                {[8, 9, 10, 11, 12].map((g) => (
                  <option key={g} value={g}>
                    Grade {g}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label
              htmlFor="profile-province"
              className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
            >
              Province
            </label>
            <select
              id="profile-province"
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              className="w-full px-3.5 py-2 rounded-2xl border infi-input text-sm"
            >
              {SA_PROVINCES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="profile-school-code"
              className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
            >
              School Code
            </label>
            <input
              id="profile-school-code"
              type="text"
              value={schoolCode}
              onChange={(e) => setSchoolCode(e.target.value)}
              className="w-full px-3.5 py-2 rounded-2xl border infi-input text-sm"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="profile-school-name"
            className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
          >
            School Name
          </label>
          <input
            id="profile-school-name"
            type="text"
            value={schoolName}
            onChange={(e) => setSchoolName(e.target.value)}
            placeholder="e.g., Batho Pele Secondary School"
            className="w-full px-3.5 py-2 rounded-2xl border infi-input text-sm"
          />
        </div>

        {profile.role === 'learner' && (
          <>
            <div>
              <label
                htmlFor="profile-academic-goals"
                className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
              >
                Academic Goals
              </label>
              <input
                id="profile-academic-goals"
                type="text"
                value={academicGoals}
                onChange={(e) => setAcademicGoals(e.target.value)}
                placeholder="e.g., Reach 70% in Mathematics and Physical Sciences"
                className="w-full px-3.5 py-2 rounded-2xl border infi-input text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="profile-ambitions"
                className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
              >
                Personal Ambitions
              </label>
              <textarea
                id="profile-ambitions"
                rows={2}
                value={ambitions}
                onChange={(e) => setAmbitions(e.target.value)}
                className="w-full px-3.5 py-2 rounded-2xl border infi-input text-sm"
              />
            </div>

            <div className="p-4 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                <ShieldCheck className="w-4 h-4 text-[var(--brand-primary)]" />
                <span>School Consent &amp; Academic Support Requests (POPIA-aligned)</span>
              </div>
              <label className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentGiven}
                  onChange={(e) => setConsentGiven(e.target.checked)}
                  className="mt-0.5 accent-[var(--brand-primary)]"
                />
                <span>
                  Share a high-level summary (first name, grade, career interests, and average band)
                  with my school’s educator portal. Private reports and portfolio items stay hidden.
                </span>
              </label>

              <label className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={supportRequested}
                  onChange={(e) => setSupportRequested(e.target.checked)}
                  className="mt-0.5 accent-[var(--brand-primary)]"
                />
                <span>Request academic or subject-choice support from my school educator.</span>
              </label>

              {supportRequested && (
                <input
                  type="text"
                  value={supportTopic}
                  onChange={(e) => setSupportTopic(e.target.value)}
                  placeholder="What would you like help with? (e.g., Grade 10 subject choices or Maths revision)"
                  className="w-full px-3.5 py-2 rounded-2xl border infi-input text-sm"
                />
              )}
            </div>
          </>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>

      <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
          <SlidersHorizontal className="w-4 h-4 text-[var(--brand-primary)]" />
          <span>Switch Workspace Preset or Role</span>
        </div>
        <p className="text-xs text-[var(--text-secondary)]">
          Explore a different Grade level, switch between Learner and Educator views, or start with a blank workspace.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => {
              switchWorkspacePreset('learner-g11');
              navigate('/app');
            }}
            className="px-3.5 py-2 rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--brand-primary)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            Grade 11 Learner Workspace
          </button>
          <button
            type="button"
            onClick={() => {
              switchWorkspacePreset('learner-g9');
              navigate('/app');
            }}
            className="px-3.5 py-2 rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--brand-primary)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            Grade 9 Subject Choice Workspace
          </button>
          <button
            type="button"
            onClick={() => {
              switchWorkspacePreset('educator');
              navigate('/app/school');
            }}
            className="px-3.5 py-2 rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--brand-primary)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            School Educator Portal
          </button>
          <button
            type="button"
            onClick={() => {
              resetFreshLearnerProfile();
              navigate('/onboarding');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-[var(--surface-tint)] text-[var(--brand-ink)] border border-[var(--border-tint)] hover:border-[var(--brand-primary)] text-xs font-semibold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Start Fresh via Setup Wizard
          </button>
        </div>
      </div>
    </div>
  );
}
