import type {
  AcademicResultItem,
  DiscoveryAssessmentItem,
  ImprovementPlanItem,
  MissionAttemptItem,
  PortfolioProjectItem,
  QuizAttemptItem,
  RoadmapItem,
  SavedCareerItem,
  SavedOpportunityItem,
  UserProfile,
} from '../context/AppContext';

export interface TalentBadge {
  id: string;
  title: string;
  stage: string;
  description: string;
  criteria: string;
  earned: boolean;
  current: number;
  target: number;
  progressLabel: string;
  actionLabel: string;
  actionTo: string;
  tierColor: 'burgundy' | 'crimson' | 'emerald';
}

export interface BadgeInputData {
  profile: UserProfile | null;
  assessments: DiscoveryAssessmentItem[];
  savedCareers: SavedCareerItem[];
  results: AcademicResultItem[];
  quizAttempts: QuizAttemptItem[];
  improvementPlans: ImprovementPlanItem[];
  missionAttempts: MissionAttemptItem[];
  roadmaps: RoadmapItem[];
  savedOpportunities: SavedOpportunityItem[];
  portfolioProjects: PortfolioProjectItem[];
}

export function computeTalentBadges(data: BadgeInputData): TalentBadge[] {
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
  } = data;

  const hasDiscovery =
    assessments.length > 0 ||
    Boolean(
      profile &&
        profile.onboardingCompleted &&
        (profile.interests.length > 0 || profile.strengths.length > 0)
    );

  const uniqueMissionCategories = new Set(missionAttempts.map((m) => m.category)).size;
  const hasAcademicCheck = results.length > 0 || quizAttempts.length > 0;
  const hasPlanB = roadmaps.some((r) => r.planBPathways.length > 0);
  const hasTeacherVerified = portfolioProjects.some((p) => p.verifiedByTeacher);

  return [
    {
      id: 'discovery-pioneer',
      title: 'Self-Discovery Pioneer',
      stage: '01 · Discover',
      description: 'Mapped personal interests, strengths, and preferred ways of working.',
      criteria: 'Complete your Discover Me profile or personal discovery assessment.',
      earned: hasDiscovery,
      current: hasDiscovery ? 1 : 0,
      target: 1,
      progressLabel: hasDiscovery ? 'Completed' : '0 / 1 assessment',
      actionLabel: 'Open Discover Me',
      actionTo: '/app/discover',
      tierColor: 'crimson',
    },
    {
      id: 'career-explorer',
      title: 'Career Explorer',
      stage: '02 · Explore',
      description: 'Shortlisted South African careers to compare qualifications and daily reality.',
      criteria: 'Save at least 2 careers in Career Explorer.',
      earned: savedCareers.length >= 2,
      current: Math.min(savedCareers.length, 2),
      target: 2,
      progressLabel: `${Math.min(savedCareers.length, 2)} / 2 careers saved`,
      actionLabel: 'Explore Careers',
      actionTo: '/app/careers',
      tierColor: 'crimson',
    },
    {
      id: 'mission-starter',
      title: 'Mission Lab Starter',
      stage: '03 · Experience',
      description: 'Completed a hands-on career simulation to test real workplace tasks.',
      criteria: 'Complete 1 Career Mission in the Mission Lab.',
      earned: missionAttempts.length >= 1,
      current: Math.min(missionAttempts.length, 1),
      target: 1,
      progressLabel: `${Math.min(missionAttempts.length, 1)} / 1 mission`,
      actionLabel: 'Start a Mission',
      actionTo: '/app/missions',
      tierColor: 'burgundy',
    },
    {
      id: 'multi-field-explorer',
      title: 'Multi-Field Explorer',
      stage: '03 · Experience',
      description: 'Tested multiple industries across technology, data, business, or finance.',
      criteria: 'Complete Career Missions across at least 2 different categories.',
      earned: uniqueMissionCategories >= 2 && missionAttempts.length >= 2,
      current: Math.min(uniqueMissionCategories, 2),
      target: 2,
      progressLabel: `${Math.min(uniqueMissionCategories, 2)} / 2 categories explored`,
      actionLabel: 'Explore More Missions',
      actionTo: '/app/missions',
      tierColor: 'burgundy',
    },
    {
      id: 'academic-strategist',
      title: 'Academic Strategist',
      stage: '04 · Understand',
      description: 'Took proactive ownership of term progress or subject diagnostic checks.',
      criteria: 'Log at least 1 term mark or complete 1 diagnostic quiz.',
      earned: hasAcademicCheck,
      current: hasAcademicCheck ? 1 : 0,
      target: 1,
      progressLabel: hasAcademicCheck ? 'Active tracking' : '0 / 1 check-in',
      actionLabel: 'Open Academic Intelligence',
      actionTo: '/app/academics',
      tierColor: 'crimson',
    },
    {
      id: 'growth-builder',
      title: 'Growth Builder',
      stage: '05 · Develop',
      description: 'Turned subject focus areas into a steady, realistic weekly study plan.',
      criteria: 'Save at least 1 Academic Improvement Plan.',
      earned: improvementPlans.length >= 1,
      current: Math.min(improvementPlans.length, 1),
      target: 1,
      progressLabel: `${Math.min(improvementPlans.length, 1)} / 1 plan active`,
      actionLabel: 'Build Study Plan',
      actionTo: '/app/academics?tab=plans',
      tierColor: 'crimson',
    },
    {
      id: 'future-architect',
      title: 'Plan A + Plan B Architect',
      stage: '06 · Plan',
      description: 'Designed a Future Roadmap with resilient backup TVET, bridging, or learnership routes.',
      criteria: 'Create a Future Roadmap with at least 1 Plan B alternative pathway.',
      earned: hasPlanB,
      current: hasPlanB ? 1 : 0,
      target: 1,
      progressLabel: hasPlanB ? 'Roadmap & Plan B ready' : '0 / 1 roadmap with Plan B',
      actionLabel: 'Open Future Roadmap',
      actionTo: '/app/roadmap',
      tierColor: 'burgundy',
    },
    {
      id: 'opportunity-seeker',
      title: 'Opportunity Seeker',
      stage: '06 · Plan',
      description: 'Bookmarked universities, TVET colleges, bursaries, or learnerships to research.',
      criteria: 'Save at least 2 opportunities in Opportunities For Me.',
      earned: savedOpportunities.length >= 2,
      current: Math.min(savedOpportunities.length, 2),
      target: 2,
      progressLabel: `${Math.min(savedOpportunities.length, 2)} / 2 opportunities saved`,
      actionLabel: 'Browse Opportunities',
      actionTo: '/app/opportunities',
      tierColor: 'crimson',
    },
    {
      id: 'passport-contributor',
      title: 'Passport Contributor',
      stage: '07 · Achieve',
      description: 'Documented real projects, certificates, or volunteer impact in your Talent Passport.',
      criteria: 'Add at least 2 portfolio evidence items to your Talent Passport.',
      earned: portfolioProjects.length >= 2,
      current: Math.min(portfolioProjects.length, 2),
      target: 2,
      progressLabel: `${Math.min(portfolioProjects.length, 2)} / 2 items recorded`,
      actionLabel: 'Add Portfolio Item',
      actionTo: '/app/portfolio',
      tierColor: 'burgundy',
    },
    {
      id: 'teacher-endorsed',
      title: 'Educator Endorsed',
      stage: '07 · Achieve',
      description: 'Received formal school educator verification on demonstrated portfolio evidence.',
      criteria: 'Earn teacher verification on any Talent Passport project or certificate.',
      earned: hasTeacherVerified,
      current: hasTeacherVerified ? 1 : 0,
      target: 1,
      progressLabel: hasTeacherVerified ? 'Verified by educator' : 'Pending school verification',
      actionLabel: 'View Projects',
      actionTo: '/app/portfolio',
      tierColor: 'emerald',
    },
  ];
}
