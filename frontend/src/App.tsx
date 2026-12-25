/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import AppShell from './components/AppShell';
import AuthPage from './pages/AuthPage';
import { hasSession } from './features/auth/session';
import { useApp } from './context/AppContext';
import FloatingMentorBubble from './components/FloatingMentorBubble';
import LandingPage from './pages/LandingPage';
import OnboardingPage from './pages/OnboardingPage';
import LearnerDashboard from './pages/LearnerDashboard';
import DiscoverHub from './pages/DiscoverHub';
import MissionHub from './pages/MissionHub';
import InnovationStudio from './pages/InnovationStudio';
import CareersPage from './pages/CareersPage';
import MissionsPage from './pages/MissionsPage';
import OpportunitiesPage from './pages/OpportunitiesPage';
import PortfolioPage from './pages/PortfolioPage';
import MentorPage from './pages/MentorPage';
import SchoolDashboardPage from './pages/SchoolDashboardPage';
import ProfilePage from './pages/ProfilePage';
import NotificationsPage from './pages/NotificationsPage';
import { ToastProvider } from './components/feedback/ToastProvider';

function WorkspaceGate() {
  const { profile } = useApp();
  if (!hasSession()) return <Navigate to="/login" replace />;
  if (!profile?.onboardingCompleted) return <Navigate to="/onboarding" replace />;
  return <AppShell />;
}

function OnboardingGate() {
  return hasSession() ? <OnboardingPage /> : <Navigate to="/register" replace />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
        <AppProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/explore-careers" element={<CareersPage publicMode />} />
              <Route path="/login" element={<AuthPage key="login" />} />
              <Route path="/register" element={<AuthPage key="register" mode="register" />} />
              <Route path="/forgot-password" element={<AuthPage key="forgot" mode="forgot" />} />
              <Route path="/onboarding" element={<OnboardingGate />} />
              <Route path="/app" element={<WorkspaceGate />}>
                <Route index element={<LearnerDashboard />} />
                <Route path="discover" element={<DiscoverHub />} />
                <Route path="careers" element={<CareersPage />} />
                <Route path="academics" element={<DiscoverHub section="academics" />} />
                <Route path="missions" element={<MissionHub />} />
                <Route path="missions/career" element={<MissionsPage />} />
                <Route path="missions/innovation" element={<InnovationStudio />} />
                <Route path="roadmap" element={<DiscoverHub section="roadmap" />} />
                <Route path="opportunities" element={<OpportunitiesPage />} />
                <Route path="portfolio" element={<PortfolioPage />} />
                <Route path="mentor" element={<MentorPage />} />
                <Route path="school" element={<SchoolDashboardPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="notifications" element={<NotificationsPage />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <FloatingMentorBubble />
          </BrowserRouter>
        </AppProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
