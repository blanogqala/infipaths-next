import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, CheckCheck, BookOpen, Award } from 'lucide-react';
import { useNotifications } from '../features/notifications/NotificationsContext';

export default function NotificationsPage() {
  const { notifications, unreadCount, isRead, markRead, markAllRead } = useNotifications();
  const [unreadOnly, setUnreadOnly] = useState(false);
  const visible = notifications.filter((item) => !unreadOnly || !isRead(item.id));

  return (
    <section className="infi-notifications">
      <div className="infi-notifications-heading">
        <div>
          <h1>Notifications</h1>
          <p>Keep up with your learning journey. {unreadCount} unread.</p>
        </div>
        <button type="button" className="infi-notification-action" onClick={markAllRead} disabled={!unreadCount}>
          <CheckCheck size={16} className="inline mr-1" /> Mark all as read
        </button>
      </div>
      <div className="infi-notifications-toolbar">
        <div className="flex gap-2">
          <button type="button" className="infi-notification-action" aria-pressed={!unreadOnly} onClick={() => setUnreadOnly(false)}>All</button>
          <button type="button" className="infi-notification-action" aria-pressed={unreadOnly} onClick={() => setUnreadOnly(true)}>Unread ({unreadCount})</button>
        </div>
        <span className="text-xs text-[var(--text-muted)]">Local workspace updates</span>
      </div>
      <div className="infi-notification-list">
        {visible.length === 0 && <p className="infi-notification-empty">You're all caught up!</p>}
        {visible.map((item) => {
          const Icon = item.category === 'Progress' ? Award : item.category === 'Learning' ? BookOpen : Bell;
          return (
            <article key={item.id} className={`infi-notification-row ${isRead(item.id) ? '' : 'unread'}`}>
              <span className="infi-notification-symbol"><Icon size={20} aria-hidden="true" /></span>
              <div className="infi-notification-copy">
                <span className="text-xs text-[var(--text-muted)]">{item.category}{!isRead(item.id) ? ' · Unread' : ''}</span>
                <h2><Link to={item.to} onClick={() => markRead(item.id)}>{item.title}</Link></h2>
                <p>{item.description}</p>
              </div>
              {!isRead(item.id) && <button type="button" className="infi-notification-action" onClick={() => markRead(item.id)}>Mark read</button>}
            </article>
          );
        })}
      </div>
    </section>
  );
}
