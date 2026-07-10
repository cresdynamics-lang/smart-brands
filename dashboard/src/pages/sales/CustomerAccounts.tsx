import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import { customers } from '../../data/mockData';

export default function CustomerAccounts() {
  return (
    <div className="space-y-6">
      <PageHeader title="Customer Accounts" subtitle="Credit limits, balances, and statements" />

      <SectionCard title="All Customers">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Credit Limit</th>
                <th className="pb-3 font-medium">Outstanding</th>
                <th className="pb-3 font-medium">Available</th>
                <th className="pb-3 font-medium">Orders</th>
                <th className="pb-3 font-medium">Statement</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => {
                const utilization = c.balance / c.creditLimit;
                return (
                  <tr key={c.id} className="border-b border-gray-50">
                    <td className="py-3 font-medium">{c.name}</td>
                    <td className="py-3">KES {c.creditLimit.toLocaleString()}</td>
                    <td className={`py-3 font-medium ${utilization >= 0.95 ? 'text-red-600' : utilization >= 0.8 ? 'text-amber-600' : ''}`}>
                      KES {c.balance.toLocaleString()}
                    </td>
                    <td className="py-3 text-green-600">KES {(c.creditLimit - c.balance).toLocaleString()}</td>
                    <td className="py-3 text-gray-500">{c.orders}</td>
                    <td className="py-3">
                      <Link to={`/sales/customers/${c.id}/statement`} className="text-xs font-medium text-brand-600 hover:underline">View statement</Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
