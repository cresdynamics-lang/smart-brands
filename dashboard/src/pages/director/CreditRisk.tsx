import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import StatusPill from '../../components/ui/StatusPill';
import { creditRiskCustomers } from '../../data/mockData';

export default function CreditRisk() {
  return (
    <div className="space-y-6">
      <PageHeader title="Credit Risk Summary" subtitle="Customers near or over credit limit" />

      <SectionCard title="At-Risk Accounts">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Credit Limit</th>
                <th className="pb-3 font-medium">Balance</th>
                <th className="pb-3 font-medium">Utilization</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {creditRiskCustomers.map((c) => (
                <tr key={c.name} className="border-b border-gray-50">
                  <td className="py-3 font-medium">{c.name}</td>
                  <td className="py-3">KES {c.limit.toLocaleString()}</td>
                  <td className="py-3">KES {c.balance.toLocaleString()}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${c.utilization >= 100 ? 'bg-red-500' : 'bg-amber-500'}`}
                          style={{ width: `${Math.min(c.utilization, 100)}%` }}
                        />
                      </div>
                      <span className={c.utilization >= 100 ? 'text-red-600 font-bold' : 'text-amber-600'}>{c.utilization}%</span>
                    </div>
                  </td>
                  <td className="py-3"><StatusPill status={c.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
