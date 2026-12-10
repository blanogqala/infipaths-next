import { Home, Compass, Briefcase, LineChart, FlaskConical, Map, GraduationCap, Award, Sparkles, School } from 'lucide-react';

export const learnerNavigation = [
  { label: 'Dashboard', to: '/app', icon: Home },
  { label: 'Discover Me', to: '/app/discover', icon: Compass },
  { label: 'Explore Careers', to: '/app/careers', icon: Briefcase },
  { label: 'Academic Intelligence', to: '/app/academics', icon: LineChart },
  { label: 'Mission Labs', to: '/app/missions', icon: FlaskConical },
  { label: 'My Roadmap', to: '/app/roadmap', icon: Map },
  { label: 'Opportunities', to: '/app/opportunities', icon: GraduationCap },
  { label: 'My Talent Passport', to: '/app/portfolio', icon: Award },
  { label: 'AI', to: '/app/mentor', icon: Sparkles },
];

export const schoolNavigation = [
  { label: 'School Dashboard', to: '/app/school', icon: School },
  learnerNavigation[2],
  learnerNavigation[6],
];
