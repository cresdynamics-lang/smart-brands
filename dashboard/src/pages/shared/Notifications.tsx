import { useAuth } from '../../context/AuthContext';
import { getNotificationsForRole } from '../../utils/notifications';
import { messagingConfig } from '../../data/mockData';
import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import { ROLE_LABELS } from '../../config/navigation';

const typeIcons: Record<string, string> = {
  credit: '💳', stock: '📦', payment: '💰', expiry: '⏰', dispatch: '🚚', hr: '👥', expense: '🧾', executive: '🎯', sales: '📈',
};

export default function NotificationsPage() {
  const { user } = useAuth();
  const filtered = user ? getNotificationsForRole(user.role) : [];

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader
        title="Notifications"
        subtitle={user ? `Alerts for ${ROLE_LABELS[user.role]} — role-filtered` : 'Alerts'}
      />

      <SectionCard title="Your Alerts">
        <div className="space-y-3">
          {filtered.map((n) => (
            <div key={n.id} className={`flex gap-3 p-4 rounded-lg ${!n.read ? 'bg-blue-50 border border-blue-100' : 'bg-gray-50'}`}>
              <span className="text-xl">{typeIcons[n.type] ?? '🔔'}</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{n.message}</p>
                <div className="flex gap-2 mt-1">
                  <p className="text-xs text-gray-500">{n.time}</p>
                  {n.escalated && <span className="text-xs font-medium text-red-600">Escalated</span>}
                </div>
              </div>
              {!n.read && <span className="w-2 h-2 bg-blue-500 rounded-full shrink-0 mt-2" />}
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SectionCard title="External Messaging">
          <div className="space-y-4 text-sm">
            <div className="p-3 bg-green-50 border border-green-100 rounded-lg">
              <div className="flex justify-between"><span className="font-medium">WhatsApp Business</span><span className="text-xs bg-green-200 text-green-800 px-2 py-0.5 rounded-full">Active</span></div>
              <p className="text-xs text-gray-600 mt-1">{messagingConfig.whatsapp.sentToday} sent today</p>
            </div>
            <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
              <div className="flex justify-between"><span className="font-medium">SMS Gateway</span><span className="text-xs bg-blue-200 text-blue-800 px-2 py-0.5 rounded-full">Active</span></div>
              <p className="text-xs text-gray-600 mt-1">{messagingConfig.sms.sentToday} sent today</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Escalation Rules">
          <div className="space-y-3">
            {messagingConfig.escalationRules.map((r, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-lg text-sm">
                <p className="font-medium">{r.trigger}</p>
                <p className="text-xs text-gray-500 mt-1">If unactioned in {r.window} → {r.action}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
