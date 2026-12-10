import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Shield,
  Sparkles,
} from 'lucide-react';
import { useApp, UserRole } from '../context/AppContext';
import BrandLogo from '../components/BrandLogo';
import ThemeSwitcher from '../components/ThemeSwitcher';
import { SA_PROVINCES, SA_SUBJECTS_FET, SA_SUBJECTS_GET } from '../data/saCurriculumAndCareers';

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
];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { profile, saveProfile, updateSchoolConsentAndSupport } = useApp();

  const [step, setStep] = useState(1);
  const role = 'learner' as UserRole;
  const [firstName, setFirstName] = useState(profile?.firstName || '');
  const [lastName, setLastName] = useState(profile?.lastName || '');
  const [ageGroup, setAgeGroup] = useState(profile?.ageGroup || '15–16');
  const [province, setProvince] = useState(profile?.province || 'Gauteng');
  const [schoolName, setSchoolName] = useState(profile?.schoolName || '');
  const [schoolCode, setSchoolCode] = useState(profile?.schoolCode || 'BPS-GP-01');

  const [grade, setGrade] = useState<number>(profile?.grade || 10);
  const [subjects, setSubjects] = useState<string[]>(profile?.subjects || []);
  const [academicGoals, setAcademicGoals] = useState(profile?.academicGoals || '');
  const [shareWithSchool, setShareWithSchool] = useState(
    profile?.shareAcademicSummaryWithSchool || false
  );

  const [interests, setInterests] = useState<string[]>(profile?.interests || []);
  const [strengths, setStrengths] = useState<string[]>(profile?.strengths || []);
  const [workEnvironment, setWorkEnvironment] = useState(profile?.workEnvironment || 'office-tech');
  const [ambitions, setAmbitions] = useState(profile?.ambitions || '');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const availableSubjects = grade <= 9 ? SA_SUBJECTS_GET : SA_SUBJECTS_FET;

  const toggleItem = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    val: string,
    max: number
  ) => {
    setList((prev) =>
      prev.includes(val) ? prev.filter((x) => x !== val) : prev.length < max ? [...prev, val] : prev
    );
  };

  const handleFinish = async (skipDiscovery = false) => {
    if (!firstName.trim()) {
      setError('Please enter your first name.');
      setStep(1);
      return;
    }
    setError('');
    setSaving(true);
    try {
      await saveProfile({
        role,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        ageGroup,
        province,
        schoolName: schoolName.trim() || 'South African High School',
        schoolCode: schoolCode.trim() || 'INFI-ZA',
        grade: role === 'educator' ? null : grade,
        subjects: role === 'educator' ? [] : subjects,
        academicGoals: role === 'educator' ? '' : academicGoals.trim(),
        interests: skipDiscovery ? [] : interests,
        strengths: skipDiscovery ? [] : strengths,
        workEnvironment,
        ambitions: skipDiscovery ? '' : ambitions.trim(),
        shareAcademicSummaryWithSchool: role === 'learner' ? shareWithSchool : false,
        onboardingCompleted: true,
      });

      if (role === 'learner' && shareWithSchool) {
        await updateSchoolConsentAndSupport({
          consentGiven: true,
          supportRequested: false,
          supportTopic: '',
        });
      }

      navigate(role === 'educator' ? '/app/school' : '/app');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save profile right now.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--surface-bg)] text-[var(--text-primary)] py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <BrandLogo size="md" />
              <h1 className="text-2xl font-extrabold text-[var(--text-primary)] mt-2 flex items-center gap-2">
                Set up your profile
                <Sparkles className="w-5 h-5 text-[var(--brand-primary)] animate-float" />
              </h1>
              <p className="text-sm text-[var(--text-secondary)]">
                Step {step} of {role === 'educator' ? 1 : 3} · Academic marks are never required to join.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <ThemeSwitcher compact />
              <div className="px-2.5 py-1 rounded-full bg-[var(--surface-tint)] text-xs font-mono font-bold text-[var(--brand-ink)] tabular-nums">
                {role === 'educator' ? '100%' : `${Math.round((step / 3) * 100)}%`}
              </div>
            </div>
          </div>
          <div className="h-2.5 rounded-full bg-[var(--surface-subtle)] overflow-hidden p-0.5">
            <div
              className="h-full infi-shimmer-bar rounded-full transition-all duration-500"
              style={{ width: role === 'educator' ? '100%' : `${Math.round((step / 3) * 100)}%` }}
            />
          </div>
        </div>

        <div className="bg-[var(--surface-card)] border border-[var(--border-subtle)] rounded-3xl p-6 sm:p-8 shadow-sm">
          {error && (
            <div
              role="alert"
              className="mb-5 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/40 text-sm text-[#B45309] dark:text-[#FBBF24] flex items-center gap-2.5 font-medium"
            >
              <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {step === 1 && (
            <div key="step-1" className="space-y-5 animate-pop-in">


              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    First Name *
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="e.g., Thabo"
                    className="w-full px-3.5 py-2.5 rounded-2xl border infi-input text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Optional"
                    className="w-full px-3.5 py-2.5 rounded-2xl border infi-input text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    Province
                  </label>
                  <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl border infi-input text-sm"
                  >
                    {SA_PROVINCES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                {role === 'learner' && (
                  <div>
                    <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                      Age Group
                    </label>
                    <select
                      value={ageGroup}
                      onChange={(e) => setAgeGroup(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-2xl border infi-input text-sm"
                    >
                      <option value="13–14">13–14 years</option>
                      <option value="15–16">15–16 years</option>
                      <option value="17–18">17–18 years</option>
                      <option value="19+">19+ years</option>
                    </select>
                  </div>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    School Name
                  </label>
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="e.g., Batho Pele Secondary"
                    className="w-full px-3.5 py-2.5 rounded-2xl border infi-input text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                    School Code (for school resources)
                  </label>
                  <input
                    type="text"
                    value={schoolCode}
                    onChange={(e) => setSchoolCode(e.target.value)}
                    placeholder="e.g., BPS-GP-01"
                    className="w-full px-3.5 py-2.5 rounded-2xl border infi-input text-sm"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                {role === 'educator' ? (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleFinish(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
                  >
                    {saving ? 'Saving...' : 'Complete Educator Setup'}
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (!firstName.trim()) {
                        setError('Please enter your first name.');
                        return;
                      }
                      setError('');
                      setStep(2);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-sm font-semibold cursor-pointer"
                  >
                    Next: Academic Details
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}

          {step === 2 && role === 'learner' && (
            <div key="step-2" className="space-y-5 animate-pop-in">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2">
                  Current Grade
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {[8, 9, 10, 11, 12].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        setGrade(g);
                        setSubjects([]);
                      }}
                      className={`py-2.5 rounded-2xl border text-sm font-bold transition-all cursor-pointer active:scale-95 ${
                        grade === g
                          ? 'infi-mentor-bubble text-white border-transparent shadow-sm scale-[1.03]'
                          : 'bg-[var(--surface-card)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--brand-primary)]'
                      }`}
                    >
                      Gr {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2">
                  Current Subjects (Optional — select up to 10)
                </label>
                <div className="flex flex-wrap gap-2">
                  {availableSubjects.map((sub) => {
                    const active = subjects.includes(sub);
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => toggleItem(subjects, setSubjects, sub, 10)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer active:scale-95 ${
                          active
                            ? 'bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-coral)] border-transparent text-white shadow-xs scale-[1.03]'
                            : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--brand-primary)]'
                        }`}
                      >
                        {active ? `✓ ${sub}` : sub}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5">
                  Academic Goal (Optional)
                </label>
                <input
                  type="text"
                  value={academicGoals}
                  onChange={(e) => setAcademicGoals(e.target.value)}
                  placeholder="e.g., Build confidence in Maths and choose Grade 10 subjects"
                  className="w-full px-3.5 py-2.5 rounded-2xl border infi-input text-sm"
                />
              </div>

              <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={shareWithSchool}
                  onChange={(e) => setShareWithSchool(e.target.checked)}
                  className="mt-1 accent-[var(--brand-primary)]"
                />
                <span className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  <strong className="text-[var(--text-primary)]">Optional School Support Sharing:</strong>{' '}
                  Allow my school’s Life Orientation educator to see my grade, career interests, and
                  support requests. Private term marks and portfolio files always remain private.
                </span>
              </label>

              <div className="pt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border border-[var(--border-subtle)] text-[var(--text-secondary)] text-sm font-semibold hover:bg-[var(--surface-subtle)] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[var(--brand-primary)] hover:bg-[var(--brand-dark)] text-white text-sm font-semibold cursor-pointer"
                >
                  Next: Personal Discovery
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && role === 'learner' && (
            <div key="step-3" className="space-y-5 animate-pop-in">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2">
                  Areas of Interest (Optional — select up to 6)
                </label>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((item) => {
                    const active = interests.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleItem(interests, setInterests, item, 6)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer active:scale-95 ${
                          active
                            ? 'bg-gradient-to-r from-[var(--brand-primary)] to-[var(--brand-coral)] border-transparent text-white shadow-xs scale-[1.03]'
                            : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--brand-primary)]'
                        }`}
                      >
                        {active ? `✓ ${item}` : item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-2">
                  My Strengths (Optional — select up to 5)
                </label>
                <div className="flex flex-wrap gap-2">
                  {STRENGTH_OPTIONS.map((item) => {
                    const active = strengths.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleItem(strengths, setStrengths, item, 5)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer active:scale-95 ${
                          active
                            ? 'bg-gradient-to-r from-indigo-600 to-purple-500 border-transparent text-white shadow-xs scale-[1.03]'
                            : 'bg-[var(--surface-card)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-indigo-400'
                        }`}
                      >
                        {active ? `★ ${item}` : item}
                      </button>
                    );
                  })}
                </div>
              </div>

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
                <textarea
                  rows={2}
                  value={ambitions}
                  onChange={(e) => setAmbitions(e.target.value)}
                  placeholder="What kind of difference or work would make you proud in the future?"
                  className="w-full px-3.5 py-2.5 rounded-2xl border infi-input text-sm"
                />
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border border-[var(--border-subtle)] text-[var(--text-secondary)] text-sm font-semibold hover:bg-[var(--surface-subtle)] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleFinish(true)}
                    className="px-4 py-2.5 rounded-2xl border border-[var(--border-subtle)] text-[var(--text-secondary)] text-sm font-semibold hover:bg-[var(--surface-subtle)] cursor-pointer"
                  >
                    Skip Optional & Finish
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleFinish(false)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl infi-mentor-bubble text-white text-sm font-bold cursor-pointer disabled:opacity-60 active:scale-95 transition-transform shadow-sm"
                  >
                    <Sparkles className="w-4 h-4" />
                    {saving ? 'Saving...' : 'Enter My Dashboard'}
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
