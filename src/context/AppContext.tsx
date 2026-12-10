import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import {
  DEMO_LEARNER_GRADE_11,
  DEMO_LEARNER_GRADE_9,
  DEMO_SCHOOL_RESOURCES,
  DEMO_SCHOOL_SUMMARIES,
} from '../data/saCurriculumAndCareers';

export type UserRole = 'learner' | 'educator';

export interface UserProfile {
  uid: string;
  username?: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  grade: number | null;
  schoolName: string;
  schoolCode: string;
  province: string;
  ageGroup: string;
  subjects: string[];
  academicGoals: string;
  interests: string[];
  favouriteActivities: string[];
  strengths: string[];
  workEnvironment: string;
  careerInterests: string[];
  ambitions: string;
  shareAcademicSummaryWithSchool: boolean;
  onboardingCompleted: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AcademicResultItem {
  id: string;
  grade: number;
  year: number;
  term: number;
  subject: string;
  markObtained: number;
  maxMark: number;
  percentage: number;
  source: 'manual' | 'report_extract';
  notes?: string;
}

export interface ImprovementPlanItem {
  id: string;
  subject: string;
  reason: string;
  objective: string;
  weeklySessions: number;
  revisionActivities: string[];
  resources: string[];
  targetDate: string;
  tasks: Array<{ id: string; title: string; completed: boolean }>;
}

export interface QuizAttemptItem {
  id: string;
  subject: string;
  score: number;
  total: number;
  weakTopics: string[];
}

export interface DiscoveryAssessmentItem {
  id: string;
  interests: string[];
  strengths: string[];
  favouriteSubjects: string[];
  problemSolvingPref: number;
  creativePracticalPref: number;
  peopleSystemsPref: number;
  workEnvironment: string;
  ambitions: string;
  strongMatches: string[];
  worthExploring: string[];
  unexpectedPossibilities: string[];
}

export interface MissionAttemptItem {
  id: string;
  missionId: string;
  missionTitle: string;
  category: string;
  skillsExplored: string[];
  enjoyed: string;
  learned: string;
  difficult: string;
  exploreFurther: string;
  artifactSummary: string;
}

export interface RoadmapItem {
  id: string;
  careerGoal: string;
  careerId: string;
  grade: number;
  academicGoals: string;
  subjectPlanning: string[];
  skillsToDevelop: string[];
  qualificationsToExplore: string[];
  institutionsToResearch: string[];
  fundingNotes: string;
  planBPathways: string[];
  tasks: Array<{ id: string; title: string; targetDate: string; phase: string; completed: boolean }>;
}

export interface SavedOpportunityItem {
  id: string;
  opportunityId: string;
  title: string;
  oppType: string;
  status: 'saved' | 'researching' | 'applying' | 'submitted';
  notes: string;
}

export interface SavedCareerItem {
  id: string;
  careerId: string;
  title: string;
  category: string;
}

export interface PortfolioProjectItem {
  id: string;
  title: string;
  description: string;
  skillsDemonstrated: string[];
  projectDate: string;
  attachmentName: string;
  evidenceType: 'project' | 'mission' | 'certificate' | 'volunteer';
  verifiedByTeacher: boolean;
}

export interface MentorMessage {
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface MentorConversationItem {
  id: string;
  title: string;
  messages: MentorMessage[];
}

export interface SchoolSummaryItem {
  uid: string;
  firstName: string;
  grade: number;
  schoolName: string;
  schoolCode: string;
  consentGiven: boolean;
  supportRequested: boolean;
  supportTopic: string;
  averageBand: string;
  subjectsNeedingAttention: string[];
  completedMissionsCount: number;
  careerInterests: string[];
  roadmapGoal: string;
}

export interface SchoolResourceItem {
  id: string;
  educatorUid: string;
  educatorName: string;
  schoolCode: string;
  title: string;
  category: string;
  targetGrades: string[];
  description: string;
}

export type WorkspacePreset = 'learner-g11' | 'learner-g9' | 'educator';

const STORAGE_KEY = 'infipaths_workspace_v1';

function makeSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

function sanitizeSchoolCode(input: string): string {
  const cleaned = input.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  return cleaned || 'INFI-ZA';
}

interface PersistedWorkspace {
  profile: UserProfile;
  results: AcademicResultItem[];
  improvementPlans: ImprovementPlanItem[];
  quizAttempts: QuizAttemptItem[];
  assessments: DiscoveryAssessmentItem[];
  missionAttempts: MissionAttemptItem[];
  roadmaps: RoadmapItem[];
  savedOpportunities: SavedOpportunityItem[];
  savedCareers: SavedCareerItem[];
  portfolioProjects: PortfolioProjectItem[];
  mentorConversations: MentorConversationItem[];
  schoolSummaries: SchoolSummaryItem[];
  schoolResources: SchoolResourceItem[];
  mySchoolSummary: SchoolSummaryItem | null;
}

function buildPresetWorkspace(preset: WorkspacePreset): PersistedWorkspace {
  if (preset === 'educator') {
    return {
      profile: {
        uid: 'educator-workspace',
        email: 'educator@bathopele.school.za',
        firstName: 'Nomsa',
        lastName: 'Dlamini',
        role: 'educator',
        grade: null,
        schoolName: 'Batho Pele Secondary School',
        schoolCode: 'BPS-GP-01',
        province: 'Gauteng',
        ageGroup: 'Adult',
        subjects: ['Life Orientation'],
        academicGoals: '',
        interests: [],
        favouriteActivities: [],
        strengths: [],
        workEnvironment: 'people-service',
        careerInterests: [],
        ambitions: '',
        shareAcademicSummaryWithSchool: false,
        onboardingCompleted: true,
      },
      results: [],
      improvementPlans: [],
      quizAttempts: [],
      assessments: [],
      missionAttempts: [],
      roadmaps: [],
      savedOpportunities: [],
      savedCareers: [],
      portfolioProjects: [],
      mentorConversations: [],
      schoolSummaries: [...DEMO_SCHOOL_SUMMARIES],
      schoolResources: [...DEMO_SCHOOL_RESOURCES],
      mySchoolSummary: null,
    };
  }

  const dataset = preset === 'learner-g9' ? DEMO_LEARNER_GRADE_9 : DEMO_LEARNER_GRADE_11;
  return {
    profile: { ...dataset.profile },
    results: [...dataset.results],
    improvementPlans: [...dataset.improvementPlans],
    quizAttempts: [],
    assessments: [],
    missionAttempts: [...dataset.missionAttempts],
    roadmaps: [...dataset.roadmaps],
    savedOpportunities: [...dataset.savedOpportunities],
    savedCareers: [...dataset.savedCareers],
    portfolioProjects: [...dataset.portfolioProjects],
    mentorConversations: [
      {
        id: 'starter-conv-1',
        title: 'Planning my next term & career steps',
        messages: [
          {
            role: 'user',
            text: 'How can I stay on track for tech or engineering careers without burning out?',
            timestamp: new Date().toISOString(),
          },
          {
            role: 'assistant',
            text: `Focusing on steady weekly habits is the smartest strategy, ${dataset.profile.firstName}. Keep your core Maths practice consistent (3 focused 35-minute sessions a week), test ideas in the Career Mission Lab, and keep a Plan B University of Technology or TVET route in your Future Roadmap.`,
            timestamp: new Date().toISOString(),
          },
        ],
      },
    ],
    schoolSummaries: [...DEMO_SCHOOL_SUMMARIES],
    schoolResources: [...DEMO_SCHOOL_RESOURCES],
    mySchoolSummary:
      DEMO_SCHOOL_SUMMARIES.find((s) => s.uid === dataset.profile.uid) ?? DEMO_SCHOOL_SUMMARIES[0],
  };
}

function loadInitialWorkspace(): PersistedWorkspace {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedWorkspace>;
      if (parsed && parsed.profile) {
        const fallback = buildPresetWorkspace('learner-g11');
        return {
          ...fallback,
          ...parsed,
          profile: { ...fallback.profile, ...parsed.profile },
        };
      }
    }
  } catch {
    // Ignore invalid localStorage payload and fall back to starter workspace
  }
  return buildPresetWorkspace('learner-g11');
}

interface AppContextValue {
  profile: UserProfile | null;
  results: AcademicResultItem[];
  improvementPlans: ImprovementPlanItem[];
  quizAttempts: QuizAttemptItem[];
  assessments: DiscoveryAssessmentItem[];
  missionAttempts: MissionAttemptItem[];
  roadmaps: RoadmapItem[];
  savedOpportunities: SavedOpportunityItem[];
  savedCareers: SavedCareerItem[];
  portfolioProjects: PortfolioProjectItem[];
  mentorConversations: MentorConversationItem[];
  schoolSummaries: SchoolSummaryItem[];
  schoolResources: SchoolResourceItem[];
  mySchoolSummary: SchoolSummaryItem | null;
  switchWorkspacePreset: (preset: WorkspacePreset) => void;
  resetFreshLearnerProfile: () => void;
  saveProfile: (updates: Partial<UserProfile>) => Promise<void>;
  addAcademicResult: (item: Omit<AcademicResultItem, 'id'>) => Promise<void>;
  updateAcademicResult: (id: string, updates: Partial<AcademicResultItem>) => Promise<void>;
  deleteAcademicResult: (id: string) => Promise<void>;
  saveImprovementPlan: (plan: Omit<ImprovementPlanItem, 'id'> & { id?: string }) => Promise<void>;
  togglePlanTask: (planId: string, taskId: string) => Promise<void>;
  saveQuizAttempt: (attempt: Omit<QuizAttemptItem, 'id'>) => Promise<void>;
  saveDiscoveryAssessment: (assessment: Omit<DiscoveryAssessmentItem, 'id'>) => Promise<void>;
  saveMissionAttempt: (attempt: Omit<MissionAttemptItem, 'id'>) => Promise<void>;
  saveRoadmap: (roadmap: Omit<RoadmapItem, 'id'> & { id?: string }) => Promise<void>;
  toggleRoadmapTask: (roadmapId: string, taskId: string) => Promise<void>;
  toggleSaveOpportunity: (opp: { opportunityId: string; title: string; oppType: string }) => Promise<void>;
  updateOpportunityStatus: (id: string, status: SavedOpportunityItem['status'], notes: string) => Promise<void>;
  toggleSaveCareer: (career: { careerId: string; title: string; category: string }) => Promise<void>;
  addPortfolioProject: (project: Omit<PortfolioProjectItem, 'id' | 'verifiedByTeacher'>) => Promise<void>;
  deletePortfolioProject: (id: string) => Promise<void>;
  saveMentorConversation: (conv: MentorConversationItem) => Promise<void>;
  updateSchoolConsentAndSupport: (params: {
    consentGiven: boolean;
    supportRequested: boolean;
    supportTopic: string;
  }) => Promise<void>;
  addSchoolResource: (resItem: Omit<SchoolResourceItem, 'id' | 'educatorUid' | 'educatorName' | 'schoolCode'>) => Promise<void>;
  deleteSchoolResource: (id: string) => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [initial] = useState<PersistedWorkspace>(() => loadInitialWorkspace());

  const [profile, setProfile] = useState<UserProfile | null>(initial.profile);
  const [results, setResults] = useState<AcademicResultItem[]>(initial.results);
  const [improvementPlans, setImprovementPlans] = useState<ImprovementPlanItem[]>(initial.improvementPlans);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttemptItem[]>(initial.quizAttempts);
  const [assessments, setAssessments] = useState<DiscoveryAssessmentItem[]>(initial.assessments);
  const [missionAttempts, setMissionAttempts] = useState<MissionAttemptItem[]>(initial.missionAttempts);
  const [roadmaps, setRoadmaps] = useState<RoadmapItem[]>(initial.roadmaps);
  const [savedOpportunities, setSavedOpportunities] = useState<SavedOpportunityItem[]>(initial.savedOpportunities);
  const [savedCareers, setSavedCareers] = useState<SavedCareerItem[]>(initial.savedCareers);
  const [portfolioProjects, setPortfolioProjects] = useState<PortfolioProjectItem[]>(initial.portfolioProjects);
  const [mentorConversations, setMentorConversations] = useState<MentorConversationItem[]>(initial.mentorConversations);
  const [schoolSummaries, setSchoolSummaries] = useState<SchoolSummaryItem[]>(initial.schoolSummaries);
  const [schoolResources, setSchoolResources] = useState<SchoolResourceItem[]>(initial.schoolResources);
  const [mySchoolSummary, setMySchoolSummary] = useState<SchoolSummaryItem | null>(initial.mySchoolSummary);

  useEffect(() => {
    if (!profile) return;
    try {
      const snapshot: PersistedWorkspace = {
        profile,
        results,
        improvementPlans,
        quizAttempts,
        assessments,
        missionAttempts,
        roadmaps,
        savedOpportunities,
        savedCareers,
        portfolioProjects,
        mentorConversations,
        schoolSummaries,
        schoolResources,
        mySchoolSummary,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [
    assessments,
    improvementPlans,
    mentorConversations,
    missionAttempts,
    mySchoolSummary,
    portfolioProjects,
    profile,
    quizAttempts,
    results,
    roadmaps,
    savedCareers,
    savedOpportunities,
    schoolResources,
    schoolSummaries,
  ]);

  const applyWorkspace = useCallback((ws: PersistedWorkspace) => {
    setProfile(ws.profile);
    setResults(ws.results);
    setImprovementPlans(ws.improvementPlans);
    setQuizAttempts(ws.quizAttempts);
    setAssessments(ws.assessments);
    setMissionAttempts(ws.missionAttempts);
    setRoadmaps(ws.roadmaps);
    setSavedOpportunities(ws.savedOpportunities);
    setSavedCareers(ws.savedCareers);
    setPortfolioProjects(ws.portfolioProjects);
    setMentorConversations(ws.mentorConversations);
    setSchoolSummaries(ws.schoolSummaries);
    setSchoolResources(ws.schoolResources);
    setMySchoolSummary(ws.mySchoolSummary);
  }, []);

  const switchWorkspacePreset = useCallback(
    (preset: WorkspacePreset) => {
      applyWorkspace(buildPresetWorkspace(preset));
    },
    [applyWorkspace]
  );

  const resetFreshLearnerProfile = useCallback(() => {
    applyWorkspace({
      profile: {
        uid: 'learner-local',
        email: '',
        firstName: 'Learner',
        lastName: '',
        role: 'learner',
        grade: 10,
        schoolName: '',
        schoolCode: 'INFI-ZA',
        province: 'Gauteng',
        ageGroup: '15–16',
        subjects: [],
        academicGoals: '',
        interests: [],
        favouriteActivities: [],
        strengths: [],
        workEnvironment: 'office-tech',
        careerInterests: [],
        ambitions: '',
        shareAcademicSummaryWithSchool: false,
        onboardingCompleted: false,
      },
      results: [],
      improvementPlans: [],
      quizAttempts: [],
      assessments: [],
      missionAttempts: [],
      roadmaps: [],
      savedOpportunities: [],
      savedCareers: [],
      portfolioProjects: [],
      mentorConversations: [],
      schoolSummaries: [...DEMO_SCHOOL_SUMMARIES],
      schoolResources: [...DEMO_SCHOOL_RESOURCES],
      mySchoolSummary: null,
    });
  }, [applyWorkspace]);

  const saveProfile = useCallback(async (updates: Partial<UserProfile>) => {
    setProfile((prev) => {
      if (!prev) return prev;
      const nextRole = updates.role ?? prev.role;
      return {
        ...prev,
        ...updates,
        role: nextRole,
        grade: nextRole === 'educator' ? null : (updates.grade ?? prev.grade ?? 10),
        schoolCode: sanitizeSchoolCode(updates.schoolCode ?? prev.schoolCode ?? 'INFI-ZA'),
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const addAcademicResult = useCallback(async (item: Omit<AcademicResultItem, 'id'>) => {
    setResults((prev) => [...prev, { ...item, id: makeSafeId('res') }]);
  }, []);

  const updateAcademicResult = useCallback(
    async (id: string, updates: Partial<AcademicResultItem>) => {
      setResults((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)));
    },
    []
  );

  const deleteAcademicResult = useCallback(async (id: string) => {
    setResults((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const saveImprovementPlan = useCallback(
    async (plan: Omit<ImprovementPlanItem, 'id'> & { id?: string }) => {
      const id = plan.id || makeSafeId('plan');
      setImprovementPlans((prev) => {
        const exists = prev.some((p) => p.id === id);
        return exists ? prev.map((p) => (p.id === id ? { ...plan, id } : p)) : [...prev, { ...plan, id }];
      });
    },
    []
  );

  const togglePlanTask = useCallback(
    async (planId: string, taskId: string) => {
      const plan = improvementPlans.find((p) => p.id === planId);
      if (!plan) return;
      const updatedTasks = plan.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      );
      await saveImprovementPlan({ ...plan, tasks: updatedTasks });
    },
    [improvementPlans, saveImprovementPlan]
  );

  const saveQuizAttempt = useCallback(async (attempt: Omit<QuizAttemptItem, 'id'>) => {
    setQuizAttempts((prev) => [{ ...attempt, id: makeSafeId('quiz') }, ...prev]);
  }, []);

  const saveDiscoveryAssessment = useCallback(
    async (assessment: Omit<DiscoveryAssessmentItem, 'id'>) => {
      setAssessments((prev) => [{ ...assessment, id: makeSafeId('disc') }, ...prev]);
    },
    []
  );

  const saveMissionAttempt = useCallback(async (attempt: Omit<MissionAttemptItem, 'id'>) => {
    setMissionAttempts((prev) => [{ ...attempt, id: makeSafeId('miss') }, ...prev]);
  }, []);

  const saveRoadmap = useCallback(
    async (roadmap: Omit<RoadmapItem, 'id'> & { id?: string }) => {
      const id = roadmap.id || makeSafeId('road');
      setRoadmaps((prev) => {
        const exists = prev.some((r) => r.id === id);
        return exists ? prev.map((r) => (r.id === id ? { ...roadmap, id } : r)) : [...prev, { ...roadmap, id }];
      });
    },
    []
  );

  const toggleRoadmapTask = useCallback(
    async (roadmapId: string, taskId: string) => {
      const rm = roadmaps.find((r) => r.id === roadmapId);
      if (!rm) return;
      const updatedTasks = rm.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      );
      await saveRoadmap({ ...rm, tasks: updatedTasks });
    },
    [roadmaps, saveRoadmap]
  );

  const toggleSaveOpportunity = useCallback(
    async (opp: { opportunityId: string; title: string; oppType: string }) => {
      const existing = savedOpportunities.find((s) => s.opportunityId === opp.opportunityId);
      if (existing) {
        setSavedOpportunities((prev) => prev.filter((s) => s.id !== existing.id));
      } else {
        setSavedOpportunities((prev) => [
          ...prev,
          { id: makeSafeId('opp'), ...opp, status: 'saved', notes: '' },
        ]);
      }
    },
    [savedOpportunities]
  );

  const updateOpportunityStatus = useCallback(
    async (id: string, status: SavedOpportunityItem['status'], notes: string) => {
      setSavedOpportunities((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status, notes } : s))
      );
    },
    []
  );

  const toggleSaveCareer = useCallback(
    async (career: { careerId: string; title: string; category: string }) => {
      const existing = savedCareers.find((c) => c.careerId === career.careerId);
      if (existing) {
        setSavedCareers((prev) => prev.filter((c) => c.id !== existing.id));
      } else {
        setSavedCareers((prev) => [...prev, { id: makeSafeId('car'), ...career }]);
      }
    },
    [savedCareers]
  );

  const addPortfolioProject = useCallback(
    async (project: Omit<PortfolioProjectItem, 'id' | 'verifiedByTeacher'>) => {
      setPortfolioProjects((prev) => [
        { ...project, id: makeSafeId('proj'), verifiedByTeacher: false },
        ...prev,
      ]);
    },
    []
  );

  const deletePortfolioProject = useCallback(async (id: string) => {
    setPortfolioProjects((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const saveMentorConversation = useCallback(async (conv: MentorConversationItem) => {
    setMentorConversations((prev) => {
      const exists = prev.some((c) => c.id === conv.id);
      return exists ? prev.map((c) => (c.id === conv.id ? conv : c)) : [conv, ...prev];
    });
  }, []);

  const updateSchoolConsentAndSupport = useCallback(
    async ({
      consentGiven,
      supportRequested,
      supportTopic,
    }: {
      consentGiven: boolean;
      supportRequested: boolean;
      supportTopic: string;
    }) => {
      if (!profile) return;
      const avg =
        results.length > 0
          ? Math.round(results.reduce((sum, r) => sum + r.percentage, 0) / results.length)
          : null;
      const avgBand =
        avg === null
          ? 'Not recorded'
          : avg >= 75
          ? '75%+ (Strong)'
          : avg >= 60
          ? '60%–74% (Steady)'
          : 'Needs Encouragement (<60%)';
      const needsAttn = Array.from(
        new Set(results.filter((r) => r.percentage < 55).map((r) => r.subject))
      );

      const summary: SchoolSummaryItem = {
        uid: profile.uid,
        firstName: profile.firstName,
        grade: profile.grade || 10,
        schoolName: profile.schoolName || 'South African High School',
        schoolCode: sanitizeSchoolCode(profile.schoolCode || 'INFI-ZA'),
        consentGiven,
        supportRequested,
        supportTopic: supportTopic.slice(0, 300),
        averageBand: avgBand,
        subjectsNeedingAttention: needsAttn.slice(0, 6),
        completedMissionsCount: missionAttempts.length,
        careerInterests: (profile.careerInterests || []).slice(0, 6),
        roadmapGoal: (roadmaps[0]?.careerGoal || '').slice(0, 120),
      };

      setMySchoolSummary(summary);
      setSchoolSummaries((prev) => {
        const filtered = prev.filter((s) => s.uid !== summary.uid);
        return consentGiven ? [summary, ...filtered] : filtered;
      });
      await saveProfile({ shareAcademicSummaryWithSchool: consentGiven });
    },
    [missionAttempts.length, profile, results, roadmaps, saveProfile]
  );

  const addSchoolResource = useCallback(
    async (
      resItem: Omit<SchoolResourceItem, 'id' | 'educatorUid' | 'educatorName' | 'schoolCode'>
    ) => {
      if (!profile) return;
      const id = makeSafeId('sr');
      const fullItem: SchoolResourceItem = {
        id,
        educatorUid: profile.uid,
        educatorName: `${profile.firstName} ${profile.lastName}`.trim(),
        schoolCode: sanitizeSchoolCode(profile.schoolCode || 'INFI-ZA'),
        ...resItem,
      };
      setSchoolResources((prev) => [fullItem, ...prev]);
    },
    [profile]
  );

  const deleteSchoolResource = useCallback(async (id: string) => {
    setSchoolResources((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      profile,
      results,
      improvementPlans,
      quizAttempts,
      assessments,
      missionAttempts,
      roadmaps,
      savedOpportunities,
      savedCareers,
      portfolioProjects,
      mentorConversations,
      schoolSummaries,
      schoolResources,
      mySchoolSummary,
      switchWorkspacePreset,
      resetFreshLearnerProfile,
      saveProfile,
      addAcademicResult,
      updateAcademicResult,
      deleteAcademicResult,
      saveImprovementPlan,
      togglePlanTask,
      saveQuizAttempt,
      saveDiscoveryAssessment,
      saveMissionAttempt,
      saveRoadmap,
      toggleRoadmapTask,
      toggleSaveOpportunity,
      updateOpportunityStatus,
      toggleSaveCareer,
      addPortfolioProject,
      deletePortfolioProject,
      saveMentorConversation,
      updateSchoolConsentAndSupport,
      addSchoolResource,
      deleteSchoolResource,
    }),
    [
      profile,
      results,
      improvementPlans,
      quizAttempts,
      assessments,
      missionAttempts,
      roadmaps,
      savedOpportunities,
      savedCareers,
      portfolioProjects,
      mentorConversations,
      schoolSummaries,
      schoolResources,
      mySchoolSummary,
      switchWorkspacePreset,
      resetFreshLearnerProfile,
      saveProfile,
      addAcademicResult,
      updateAcademicResult,
      deleteAcademicResult,
      saveImprovementPlan,
      togglePlanTask,
      saveQuizAttempt,
      saveDiscoveryAssessment,
      saveMissionAttempt,
      saveRoadmap,
      toggleRoadmapTask,
      toggleSaveOpportunity,
      updateOpportunityStatus,
      toggleSaveCareer,
      addPortfolioProject,
      deletePortfolioProject,
      saveMentorConversation,
      updateSchoolConsentAndSupport,
      addSchoolResource,
      deleteSchoolResource,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
