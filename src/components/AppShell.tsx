import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, PanelLeftClose, PanelLeftOpen, UserCircle, LogOut, SlidersHorizontal, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { endSession } from '../features/auth/session';
import BrandLogo from './BrandLogo';
import ThemeSwitcher from './ThemeSwitcher';
import { NotificationsProvider, useNotifications } from '../features/notifications/NotificationsContext';
import { learnerNavigation, schoolNavigation } from './layout/navigation';

export default function AppShell() {
  return <NotificationsProvider><WorkspaceShell /></NotificationsProvider>;
}

function WorkspaceShell() {
  const { unreadCount } = useNotifications();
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
          className={({ isActive }) => `infi-sidebar-link ${(isActive || (to === '/app/discover' && ['/app/academics', '/app/roadmap'].includes(location.pathname)) || (to === '/app/missions' && location.pathname.startsWith('/app/missions/'))) ? 'active' : ''}`}>
          <Icon size={20} aria-hidden="true" />
          {!compact && <span>{label}</span>}
        </NavLink>
      ))}
    </nav>;
  }

  function accountLinks(compact = false) {
    const profileLabel = [profile?.firstName, profile?.grade ? `Gr ${profile.grade}` : ''].filter(Boolean).join(' · ') || 'My profile';

    return (
      <nav className="infi-sidebar-account" aria-label="Account and setup">
        <NavLink to="/app/profile" title="My profile" aria-label="My profile"
          className={({ isActive }) => `infi-sidebar-link infi-profile-link ${isActive ? 'active' : ''}`}>
          <UserCircle size={20} aria-hidden="true" />
          {!compact && <span>{profileLabel}</span>}
        </NavLink>
        {profile?.role !== 'educator' && (
          <Link to="/onboarding" className="infi-sidebar-link infi-setup-link" title="Setup Wizard" aria-label="Setup Wizard">
            <SlidersHorizontal size={20} aria-hidden="true" />
            {!compact && <span>Setup Wizard</span>}
          </Link>
        )}
      </nav>
    );
  }

  return (
    <div className={`infi-workspace ${collapsed ? 'infi-workspace--collapsed' : ''}`}>
      <aside className="infi-sidebar no-print" aria-label="Desktop sidebar">
        <div className="infi-sidebar-brand"><Link to="/" aria-label="InfiPaths landing page"><BrandLogo showText={!collapsed} /></Link></div>
        <button className="infi-collapse" type="button" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed}>
          {collapsed ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
          {!collapsed && <span>Collapse menu</span>}
        </button>
        {links(collapsed)}
        {accountLinks(collapsed)}
      </aside>
      <div className="infi-workspace-content">
        <header className="infi-workspace-header no-print">
          <div className="infi-header-context">
            <button className="infi-mobile-menu" onClick={() => setDrawer(true)} aria-label="Open navigation" aria-expanded={drawer}><Menu size={23} /></button>
            <Link to="/" className="infi-mobile-brand" aria-label="InfiPaths landing page"><BrandLogo size="sm" /></Link>
            <span className="infi-desktop-context">{profile?.schoolName || 'My learning workspace'}{profile?.grade ? ` · Grade ${profile.grade}` : ''}</span>
          </div>
          <div className="infi-header-actions">
            <ThemeSwitcher compact />
            <NavLink to="/app/notifications" className={({ isActive }) => `infi-header-icon infi-notification-icon ${isActive ? 'active' : ''}`} aria-label={`Notifications, ${unreadCount} unread`} title="Notifications">
              <Bell size={20} aria-hidden="true" />
              {unreadCount > 0 && <span className="infi-notification-dot" aria-hidden="true" />}
            </NavLink>
            <NavLink to="/app/profile" className={({ isActive }) => `infi-header-icon ${isActive ? 'active' : ''}`} aria-label="My profile" title="My profile">
              <UserCircle size={21} aria-hidden="true" />
            </NavLink>
            <button className="infi-header-icon" aria-label="Sign out" title="Sign out" onClick={() => { endSession(); navigate('/login'); }}><LogOut size={19} /></button>
          </div>
        </header>
        <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 min-w-0">
          <div key={location.pathname} className="animate-page-enter"><Outlet /></div>
        </main>
      </div>
      {drawer && <div className="infi-drawer-backdrop no-print" onClick={() => setDrawer(false)}>
        <aside className="infi-mobile-drawer" onClick={(event) => event.stopPropagation()} aria-label="Mobile navigation">
          <div className="infi-drawer-header"><Link to="/" aria-label="InfiPaths landing page"><BrandLogo /></Link><button onClick={() => setDrawer(false)} aria-label="Close navigation"><X size={24} /></button></div>
          {links()}
          {accountLinks()}
        </aside>
      </div>}
    </div>
  );
}
