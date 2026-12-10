import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, PanelLeftClose, PanelLeftOpen, UserCircle, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { endSession } from '../features/auth/session';
import BrandLogo from './BrandLogo';
import ThemeSwitcher from './ThemeSwitcher';
import { learnerNavigation, schoolNavigation } from './layout/navigation';

export default function AppShell() {
  const { profile } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('infi:sidebar-collapsed') === 'true');
  const [drawer, setDrawer] = useState(false);
  const items = profile?.role === 'educator' ? schoolNavigation : learnerNavigation;
  useEffect(() => { localStorage.setItem('infi:sidebar-collapsed', String(collapsed)); }, [collapsed]);
  useEffect(() => { setDrawer(false); }, [location.pathname]);
  useEffect(() => {
    if (!drawer) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setDrawer(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [drawer]);

  function links(compact = false) {
    return <nav className="infi-sidebar-links" aria-label="Workspace navigation">
      {items.map(({ label, to, icon: Icon }) => (
        <NavLink key={to} to={to} end={to === '/app'} title={compact ? label : undefined} aria-label={label}
          className={({ isActive }) => `infi-sidebar-link ${isActive ? 'active' : ''}`}>
          <Icon size={20} aria-hidden="true" />
          {!compact && <span>{label}</span>}
        </NavLink>
      ))}
    </nav>;
  }

  return (
    <div className={`infi-workspace ${collapsed ? 'infi-workspace--collapsed' : ''}`}>
      <aside className="infi-sidebar no-print" aria-label="Desktop sidebar">
        <div className="infi-sidebar-brand"><Link to={items[0].to}><BrandLogo showText={!collapsed} /></Link></div>
        <button className="infi-collapse" type="button" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed}>
          {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
          {!collapsed && <span>Collapse menu</span>}
        </button>
        {links(collapsed)}
        {!collapsed && <div className="infi-sidebar-caption">YOUR FUTURE. YOUR PATH.</div>}
      </aside>
      <div className="infi-workspace-content">
        <header className="infi-workspace-header no-print">
          <div className="infi-header-context">
            <button className="infi-mobile-menu" onClick={() => setDrawer(true)} aria-label="Open navigation" aria-expanded={drawer}><Menu size={23} /></button>
            <span className="infi-mobile-brand"><BrandLogo size="sm" /></span>
            <span className="infi-desktop-context">{profile?.schoolName || 'My learning workspace'}{profile?.grade ? ` · Grade ${profile.grade}` : ''}</span>
          </div>
          <div className="infi-header-actions">
            <ThemeSwitcher compact />
            <Link to="/app/profile" className="infi-header-icon" aria-label="Profile" title="Profile"><UserCircle size={21} /></Link>
            <button className="infi-header-icon" aria-label="Sign out" title="Sign out" onClick={() => { endSession(); navigate('/login'); }}><LogOut size={19} /></button>
          </div>
        </header>
        <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 min-w-0">
          <div key={location.pathname} className="animate-page-enter"><Outlet /></div>
        </main>
      </div>
      {drawer && <div className="infi-drawer-backdrop no-print" onClick={() => setDrawer(false)}>
        <aside className="infi-mobile-drawer" onClick={(event) => event.stopPropagation()} aria-label="Mobile navigation">
          <div className="infi-drawer-header"><BrandLogo /><button onClick={() => setDrawer(false)} aria-label="Close navigation"><X size={24} /></button></div>
          {links()}
        </aside>
      </div>}
    </div>
  );
}
