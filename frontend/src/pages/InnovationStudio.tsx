import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Lightbulb, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';

type Idea = { id: string; title: string; problem: string; solution: string; steps: string; evidence: string; status: 'draft' | 'portfolio' };

export default function InnovationStudio() {
  const { profile, addPortfolioProject } = useApp();
  const key = `infi:innovations:${profile?.uid ?? 'local'}`;
  const [ideas, setIdeas] = useState<Idea[]>(() => { try { const items = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(items) ? items : []; } catch { return []; } });
  const [creating, setCreating] = useState(false);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  function persist(next: Idea[]) {
    try { localStorage.setItem(key, JSON.stringify(next)); setIdeas(next); return true; }
    catch { setError('Unable to save locally. Check browser storage.'); return false; }
  }
  return (
    <section className="space-y-6">
      <Link to="/app/missions" className="inline-flex gap-2 items-center text-sm font-bold text-[var(--brand-ink)]"><ArrowLeft size={17}/> Mission Labs</Link>
      <div className="infi-setup-visual"><div><Lightbulb size={30}/><h1 className="text-2xl font-extrabold">Innovation Studio</h1><p>Real problems. Your own creative solutions.</p><button className="infi-choice-pill active mt-4" onClick={() => setCreating(!creating)}><Plus size={16}/> {creating ? 'Close form' : 'Create an idea'}</button></div><img src="/src/assets/images/roadmap_future_illustration_1796410215201.jpg" alt=""/></div>
      {error && <p role="alert">{error}</p>}
      {creating && <form className="infi-innovation-form" onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const field = (name: string) => String(data.get(name) ?? '').trim();
        const file = data.get('evidence');
        const idea: Idea = { id: crypto.randomUUID(), title: field('title'), problem: field('problem'), solution: field('solution'), steps: field('steps'), evidence: file instanceof File ? file.name : '', status: 'draft' };
        if (![idea.title, idea.problem, idea.solution, idea.steps].every(Boolean)) {setError('Complete all required fields.'); return;}
        setError(''); if (persist([idea, ...ideas])) setCreating(false);
      }}>
        {['title', 'problem', 'solution', 'steps'].map((name, index) => <label key={name} className="grid gap-2 text-sm font-semibold">{['Project title', 'Problem in your community', 'Your proposed solution', 'Action plan'][index]}<textarea name={name} rows={index === 0 ? 1 : 3} required maxLength={index === 0 ? 100 : 2000} className="infi-input border rounded-xl p-3"/></label>)}
        <label className="grid gap-2 text-sm">Supporting evidence<input type="file" name="evidence" accept=".pdf,.png,.jpg,.jpeg,.txt"/></label>
        <p className="text-xs text-[var(--text-muted)]">Only the file name is stored in this prototype. Do not attach personal information.</p>
        <button type="submit" className="infi-choice-pill active">Save private idea</button>
      </form>}
      <h2 className="text-xl font-bold">My innovations</h2>
      {!ideas.length && <p className="text-[var(--text-muted)]">Your first idea could make a difference. Create one above.</p>}
      <div className="grid md:grid-cols-2 gap-4">{ideas.map((idea) => <article key={idea.id} className="infi-innovation-form"><span className="text-xs font-bold text-[var(--brand-ink)]">{idea.status === 'portfolio' ? 'Saved to Talent Passport' : 'Private draft'}</span><h3 className="text-lg font-extrabold">{idea.title}</h3>{[['Problem',idea.problem],['Solution',idea.solution],['Action plan',idea.steps],['Evidence filename',idea.evidence]].map(([label,value]) => value && <div key={label}><h4 className="font-bold text-sm">{label}</h4><p className="text-sm whitespace-pre-wrap break-words">{value}</p></div>)}<button disabled={idea.status === 'portfolio' || !!busy} className="infi-choice-pill" onClick={async () => {setBusy(idea.id);setError('');try {await addPortfolioProject({title:idea.title,description:`Problem: ${idea.problem}\nSolution: ${idea.solution}\nAction plan: ${idea.steps}`,skillsDemonstrated:['Innovation','Problem solving'],projectDate:new Date().toISOString().slice(0,10),attachmentName:idea.evidence,evidenceType:'project'});persist(ideas.map((item)=>item.id===idea.id?{...item,status:'portfolio'}:item));}catch{setError('Could not save project to Talent Passport.');}finally{setBusy('');}}}>{idea.status === 'portfolio' ? 'Saved' : 'Add to Talent Passport'}</button></article>)}</div>
      <p className="text-xs text-[var(--text-muted)]">Projects stay in this browser. Public sharing and verified reviews require a secure backend.</p>
    </section>
  );
}
