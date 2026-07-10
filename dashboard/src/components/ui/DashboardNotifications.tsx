import { Link } from 'react-router-dom';
import type { UserRole } from '../../types';
import SectionCard from './SectionCard';
import { getNotificationsForRole } from '../../utils/notifications';

const typeIcons: Record<string, string> = {
  credit: '💳', stock: '📦', payment: '💰', expiry: '⏰', dispatch: '🚚', hr: '👥', expense: '🧾', executive: '🎯', sales: '📈',
};

export default function DashboardNotifications({ role, compact }: { role: UserRole; compact?: boolean }) {
  const items = getNotificationsForRole(role).slice(0, compact ? 3 : 5);
  const unread = getNotificationsForRole(role).filter((n) => !n.read).length;

  if (items.length === 0) return null;

  return (
    <SectionCard
      title="Recent Alerts"
      action={
        <Link to="/notifications" className="text-xs text-brand-600 hover:underline">
          View all {unread > 0 && `(${unread})`}
        </Link>
      }
    >
      <div className="space-y-2">
        {items.map((n) => (
          <div key={n.id} className={`flex gap-3 p-3 rounded-lg text-sm ${!n.read ? 'bg-blue-50 border border-blue-100' : 'bg-gray-50'}`}>
            <span>{typeIcons[n.type] ?? '🔔'}</span>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 truncate">{n.message}</p>
              <p className="text-xs text-gray-500 mt-0.5">{n.time}{n.escalated ? ' · Escalated' : ''}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
