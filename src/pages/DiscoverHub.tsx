import { NavLink, useLocation } from 'react-router-dom';
import { LineChart, Map } from 'lucide-react';
import AcademicsPage from './AcademicsPage';
import RoadmapPage from './RoadmapPage';

export default function DiscoverHub({ section = 'academics' }: { section?: 'academics' | 'roadmap' }) {
  const location = useLocation();
  return (
    <section className="space-y-6">
      <div><h1 className="text-2xl font-extrabold">Discover Me</h1><p className="text-sm text-[var(--text-secondary)]">Understand your progress and plan your next steps.</p></div>
      <nav className="infi-hub-tabs" aria-label="Discover Me sections">
        <NavLink to="/app/academics" className={section === 'academics' ? 'active' : ''} aria-current={section === 'academics' ? 'page' : undefined}><LineChart size={20}/> Academic Intelligence</NavLink>
        <NavLink to="/app/roadmap" className={section === 'roadmap' ? 'active' : ''} aria-current={section === 'roadmap' ? 'page' : undefined}><Map size={20}/> My Roadmap</NavLink>
      </nav>
      {section === 'academics' ? <AcademicsPage key={location.pathname}/> : <RoadmapPage key={location.pathname}/>}
    </section>
  );
}
