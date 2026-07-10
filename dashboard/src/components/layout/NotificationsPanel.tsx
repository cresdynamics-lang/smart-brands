import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Notification01Icon } from 'hugeicons-react';
import { useAuth } from '../../context/AuthContext';
import { getNotificationsForRole, getUnreadCount } from '../../utils/notifications';

export default function NotificationsPanel() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  if (!user) return null;

  const items = getNotificationsForRole(user.role);
  const unread = getUnreadCount(user.role);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
      >
        <Notification01Icon size={22} />
        {unread > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-1 w-80 bg-white border border-gray-200 rounded-xl shadow-lg z-50">
          <div className="px-4 py-3 border-b border-gray-100 flex justify-between items-center">
            <span className="font-semibold text-sm text-gray-900">Notifications</span>
            <Link to="/notifications" onClick={() => setOpen(false)} className="text-xs text-brand-600 hover:underline">View all</Link>
          </div>
          <div className="max-h-72 overflow-y-auto">
            {items.slice(0, 5).map((n) => (
              <div key={n.id} className={`px-4 py-3 border-b border-gray-50 text-sm ${!n.read ? 'bg-blue-50/50' : ''}`}>
                <p className="text-gray-800">{n.message}</p>
                <p className="text-xs text-gray-400 mt-1">{n.time}</p>
              </div>
            ))}
            {items.length === 0 && (
              <p className="px-4 py-6 text-sm text-gray-500 text-center">No alerts for your role</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
