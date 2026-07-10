import type { DispatchStatus, OrderStatus } from '../../types';

type PillStatus = OrderStatus | DispatchStatus | string;

const styles: Record<string, string> = {
  Draft: 'bg-gray-100 text-gray-700',
  Confirmed: 'bg-blue-100 text-blue-700',
  Dispatched: 'bg-indigo-100 text-indigo-700',
  Delivered: 'bg-green-100 text-green-700',
  Invoiced: 'bg-purple-100 text-purple-700',
  Paid: 'bg-emerald-100 text-emerald-700',
  'Pending Assignment': 'bg-amber-100 text-amber-700',
  Assigned: 'bg-blue-100 text-blue-700',
  'In Transit': 'bg-indigo-100 text-indigo-700',
  'Near Limit': 'bg-amber-100 text-amber-800',
  'Over Limit': 'bg-red-100 text-red-800',
  High: 'bg-red-100 text-red-800',
  Medium: 'bg-amber-100 text-amber-800',
  Applied: 'bg-green-100 text-green-700',
  Pending: 'bg-amber-100 text-amber-700',
  Low: 'bg-green-100 text-green-800',
};

export default function StatusPill({ status }: { status: PillStatus }) {
  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] ?? 'bg-gray-100 text-gray-700'}`}>
      {status}
    </span>
  );
}
