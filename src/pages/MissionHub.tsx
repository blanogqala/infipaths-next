import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, FlaskConical, Lightbulb } from 'lucide-react';
import { useApp } from '../context/AppContext';
import MissionsPage from './MissionsPage';

export default function MissionHub() {
  const [params] = useSearchParams();
  const { missionAttempts } = useApp();
  if (params.has('tab')) return <MissionsPage />;
  return (
    <section className="space-y-6">
      <div><h1 className="text-2xl font-extrabold">Mission Labs</h1><p className="text-sm text-[var(--text-secondary)]">Learn through challenges or build something of your own.</p></div>
      <div className="infi-lab-hub">
        <Link to="/app/missions/career" className="infi-lab-choice"><img src="/src/assets/images/mission_lab_illustration_1796410214727.jpg" alt=""/><div><FlaskConical size={28}/><h2>Career Missions</h2><p>Try guided simulations and discover new skills. {missionAttempts.length} completed.</p><strong>Explore missions <ArrowRight size={17}/></strong></div></Link>
        <Link to="/app/missions/innovation" className="infi-lab-choice"><img src="/src/assets/images/roadmap_future_illustration_1796410215201.jpg" alt=""/><div><Lightbulb size={28}/><h2>Innovation Studio</h2><p>Identify a problem in your community and develop your own solution.</p><strong>Create an idea <ArrowRight size={17}/></strong></div></Link>
      </div>
    </section>
  );
}
