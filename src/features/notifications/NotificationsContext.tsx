import { createContext, useContext, useState, type ReactNode } from 'react';
import { useApp } from '../../context/AppContext';

export interface WorkspaceNotification {
  id: string;
  title: string;
  description: string;
  to: string;
  category: 'Account' | 'Learning' | 'Progress';
}

const Context = createContext<{
  notifications: WorkspaceNotification[];
  unreadCount: number;
  isRead: (id: string) => boolean;
  markRead: (id: string) => void;
  markAllRead: () => void;
} | null>(null);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { profile } = useApp();
  return <NotificationStore key={profile?.uid ?? 'guest'} storageKey={`infi:notifications:${profile?.uid ?? 'guest'}`}>{children}</NotificationStore>;
}

function NotificationStore({ children, storageKey }: { children: ReactNode; storageKey: string }) {
  const { profile, missionAttempts, roadmaps } = useApp();
  const notifications: WorkspaceNotification[] = [
    { id: 'welcome', title: 'Welcome to InfiPaths', description: 'Your personal learning workspace is ready to explore.', to: '/app', category: 'Account' },
  ];
  if (profile?.role === 'learner') {
    notifications.unshift({ id: 'academic-reminder', title: 'Keep your academic profile up to date', description: 'Review your latest results and study goals.', to: '/app/academics', category: 'Learning' });
    for (const mission of missionAttempts) {
      notifications.unshift({ id: `mission:${mission.id}`, title: 'Mission completed', description: mission.missionTitle, to: '/app/missions', category: 'Progress' });
    }
    for (const roadmap of roadmaps) {
      for (const task of roadmap.tasks.filter((item) => item.completed)) {
        notifications.unshift({ id: `roadmap:${roadmap.id}:${task.id}`, title: 'Roadmap milestone completed', description: task.title, to: '/app/roadmap', category: 'Progress' });
      }
    }
  }

  const [readIds, setReadIds] = useState<string[]>(() => {
    try {
      const value: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];
    } catch { return []; }
  });

  function saveRead(ids: string[]) {
    setReadIds((previous) => {
      const next = [...new Set([...previous, ...ids])];
      try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Storage unavailable. */ }
      return next;
    });
  }

  return (
    <Context.Provider value={{
      notifications,
      unreadCount: notifications.filter((item) => !readIds.includes(item.id)).length,
      isRead: (id) => readIds.includes(id),
      markRead: (id) => saveRead([id]),
      markAllRead: () => saveRead(notifications.map((item) => item.id)),
    }}>
      {children}
    </Context.Provider>
  );
}

export function useNotifications() {
  const value = useContext(Context);
  if (!value) throw new Error('NotificationsProvider is missing');
  return value;
}
