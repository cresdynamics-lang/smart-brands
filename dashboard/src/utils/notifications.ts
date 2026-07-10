import type { UserRole } from '../types';
import { notifications } from '../data/mockData';

export function getNotificationsForRole(role: UserRole) {
  if (role === 'DIRECTOR') {
    return notifications.filter(
      (n) => n.role === 'DIRECTOR' || n.escalated || n.type === 'executive'
    );
  }
  return notifications.filter((n) => n.role === role);
}

export function getUnreadCount(role: UserRole) {
  return getNotificationsForRole(role).filter((n) => !n.read).length;
}

export function downloadReport(filename: string, rows: string[][]) {
  const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
