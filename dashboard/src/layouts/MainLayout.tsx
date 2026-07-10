import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Logout01Icon, Notification01Icon } from 'hugeicons-react';
import { useAuth } from '../context/AuthContext';
import { NAV_BY_ROLE, ROLE_LABELS, SEARCH_ENABLED_ROLES } from '../config/navigation';
import { getNotificationsForRole, getUnreadCount } from '../utils/notifications';
import GlobalSearch from '../components/layout/GlobalSearch';
import NotificationsPanel from '../components/layout/NotificationsPanel';

export default function MainLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return null;

  const navItems = NAV_BY_ROLE[user.role];
  const showSearch = SEARCH_ENABLED_ROLES.includes(user.role);
  const unread = getUnreadCount(user.role);
  const sidebarNotifications = getNotificationsForRole(user.role).slice(0, 4);

  const sections = navItems.reduce<Record<string, typeof navItems>>((acc, item) => {
    const key = item.section ?? 'Menu';
    (acc[key] ??= []).push(item);
    return acc;
  }, {});

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col shrink-0">
        <div className="p-5 border-b border-gray-100">
          <h1 className="text-xl font-bold text-gray-900">Smart Brands</h1>
          <p className="text-xs text-gray-500 mt-1">{ROLE_LABELS[user.role]}</p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {Object.entries(sections).map(([section, items]) => (
            <div key={section}>
              {Object.keys(sections).length > 1 && (
                <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-gray-400">{section}</p>
              )}
              <div className="space-y-0.5">
                {items.map((item) => {
                  const active = location.pathname === item.path;
                  const isNotifications = item.path === '/notifications';
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        active ? 'bg-brand-50 text-brand-900' : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {isNotifications && <Notification01Icon size={16} />}
                        {item.label}
                      </span>
                      {isNotifications && unread > 0 && (
                        <span className="w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                          {unread}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {sidebarNotifications.length > 0 && (
            <div className="pt-2 border-t border-gray-100">
              <p className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-gray-400">Recent Alerts</p>
              <div className="space-y-1 px-1">
                {sidebarNotifications.map((n) => (
                  <Link
                    key={n.id}
                    to="/notifications"
                    className={`block px-2 py-2 rounded-lg text-xs leading-snug ${!n.read ? 'bg-blue-50 text-blue-900' : 'text-gray-600 hover:bg-gray-50'}`}
                  >
                    <p className="line-clamp-2">{n.message}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{n.time}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </nav>

        <div className="p-3 border-t border-gray-200">
          <div className="px-3 py-2 mb-1">
            <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg"
          >
            <Logout01Icon size={18} />
            Sign out
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-14 bg-white border-b border-gray-200 flex items-center gap-4 px-6 shrink-0">
          {showSearch && <GlobalSearch />}
          <div className="ml-auto flex items-center gap-2">
            <NotificationsPanel />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
