import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, School, ShieldCheck, Eye, EyeOff, ArrowRight } from 'lucide-react';
import AuthLayout from '../components/layout/AuthLayout';
import { useApp } from '../context/AppContext';
import { startSession } from '../features/auth/session';

type Portal = 'learner' | 'school' | 'admin';
const portals = [{ id: 'learner', label: 'Learner', Icon: GraduationCap }, { id: 'school', label: 'School', Icon: School }, { id: 'admin', label: 'Admin', Icon: ShieldCheck }] as const;

export default function AuthPage({ mode = 'login' }: { mode?: 'login' | 'register' | 'forgot' }) {
  const { profile, resetFreshLearnerProfile, switchWorkspacePreset, saveProfile } = useApp();
  const navigate = useNavigate();
  const [portal, setPortal] = useState<Portal>('learner');
  const [show, setShow] = useState(false);
  const [notice, setNotice] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const register = mode === 'register';
  const forgot = mode === 'forgot';

  async function enter() {
    if (forgot) { setNotice('Recovery preview only. No email was sent and no password was changed.'); return; }
    if (register) {
      if (profile?.uid === 'learner-local' && profile.onboardingCompleted) { setNotice('A local learner already exists. Sign in to resume your workspace.'); return; }
      if (!window.confirm('Create a fresh local learner workspace? This replaces the current sample data.')) return;
      resetFreshLearnerProfile();
      await saveProfile({ firstName: name.trim(), onboardingCompleted: false });
      startSession(); navigate('/onboarding'); return;
    }
    if (portal !== 'learner') { setNotice('School and admin credentials require secure backend authentication. School preview is available below.'); return; }
    if (profile?.role !== 'learner') { setNotice('Choose a learner preview or create a learner profile.'); return; }
    startSession(); navigate(profile.onboardingCompleted ? '/app' : '/onboarding');
  }

  function preview() {
    if (portal === 'admin') { setNotice('This prototype does not yet include a platform admin dashboard.'); return; }
    if (portal === 'school') { if (!window.confirm('Open the sample school workspace? This replaces the current local demo data.')) return; switchWorkspacePreset('educator'); startSession(); navigate('/app/school'); return; }
    if (profile?.role !== 'learner') { if (!window.confirm('Open the sample learner workspace? This replaces the current local demo data.')) return; switchWorkspacePreset('learner-g11'); startSession(); navigate('/app'); return; }
    if (!profile.onboardingCompleted) { startSession(); navigate('/onboarding'); return; }
    startSession(); navigate('/app');
  }

  return <AuthLayout>
    <div className="infi-auth-intro"><h1>{forgot ? 'Forgot your password?' : register ? 'Create your learner account' : 'Welcome back.'}</h1><p>{forgot ? 'Find your way back to your journey.' : register ? 'Discover. Build. Become.' : 'Choose the portal that belongs to you.'}</p></div>
    {mode === 'login' && <div className="infi-auth-portals" aria-label="Choose portal">{portals.map(({ id, label, Icon }) => <button type="button" key={id} aria-pressed={portal === id} onClick={() => { setPortal(id); setNotice(''); }}><Icon size={21} />{label}</button>)}</div>}
    <form onSubmit={(event) => { event.preventDefault(); void enter(); }}>
      {register && <label>First name (demo)<input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Explorer" /></label>}
      <label>Email (demo)<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="learner@example.test" /></label>
      {!forgot && <><div className="infi-auth-password-label"><label htmlFor="auth-password">Password (demo only)</label>{!register && <Link to="/forgot-password">Forgot password?</Link>}</div><div className="infi-auth-password"><input id="auth-password" type={show ? 'text' : 'password'} minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} /><button type="button" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)}>{show ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></>}
      <button className="infi-auth-primary" type="submit">{forgot ? 'Request reset (demo)' : register ? 'Continue to discovery' : 'Sign in (demo)'} <ArrowRight size={17} /></button>
    </form>
    {notice && <p className="infi-auth-notice" role="status">{notice}</p>}
    {mode === 'login' && <button className="infi-auth-secondary" onClick={preview}>Preview {portal} portal · no credentials</button>}
    <div className="infi-auth-links">{mode === 'login' ? <p>New here? <Link to="/register">Create a learner account</Link></p> : <p><Link to="/login">Return to sign in</Link></p>}<p>Represent a school? <Link to="/#schools">Partner with us</Link></p></div>
    <small>Local prototype only. Use fictional details. Passwords are not verified or stored. This is not secure account authentication.</small>
  </AuthLayout>;
}
