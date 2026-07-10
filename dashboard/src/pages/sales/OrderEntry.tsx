import { Link } from 'react-router-dom';
import { PlusSignIcon } from 'hugeicons-react';
import PageHeader from '../../components/ui/PageHeader';
import KpiCard from '../../components/ui/KpiCard';
import SectionCard from '../../components/ui/SectionCard';
import StatusPill from '../../components/ui/StatusPill';
import { ShoppingCart01Icon } from 'hugeicons-react';
import DashboardNotifications from '../../components/ui/DashboardNotifications';
import { orders } from '../../data/mockData';

const paymentStyles: Record<string, string> = {
  Unpaid: 'bg-gray-100 text-gray-700',
  Partial: 'bg-amber-100 text-amber-700',
  Paid: 'bg-green-100 text-green-700',
  Overdue: 'bg-red-100 text-red-700',
};

export default function OrderEntry() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My Orders"
        subtitle="Order status + payment status — know before you visit a client"
        action={
          <Link to="/sales/new-order" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2">
            <PlusSignIcon size={20} /> New Order
          </Link>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KpiCard label="Pending Orders" value="24" icon={<ShoppingCart01Icon size={22} />} />
        <KpiCard label="Unpaid / Overdue" value="3" variant="danger" />
        <KpiCard label="Dispatched Today" value="156" />
      </div>

      <DashboardNotifications role="SALES_REP" />

      <SectionCard title="Order List">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">Order #</th>
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Order Status</th>
                <th className="pb-3 font-medium">Payment</th>
                <th className="pb-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className={`border-b border-gray-50 ${o.paymentStatus === 'Overdue' ? 'bg-red-50/30' : ''}`}>
                  <td className="py-3 font-mono text-xs font-medium">{o.id}</td>
                  <td className="py-3">
                    <Link to={`/sales/customers/${o.customerId}/statement`} className="hover:text-brand-600 hover:underline">{o.customer}</Link>
                  </td>
                  <td className="py-3">KES {o.amount.toLocaleString()}</td>
                  <td className="py-3"><StatusPill status={o.status} /></td>
                  <td className="py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${paymentStyles[o.paymentStatus]}`}>{o.paymentStatus}</span>
                  </td>
                  <td className="py-3 text-gray-500">{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
