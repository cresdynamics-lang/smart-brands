import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import { expenseClaims } from '../../data/mockData';

export default function ExpenseClaims() {
  return (
    <div className="space-y-6">
      <PageHeader title="Expense Claims" subtitle="Submit → Manager approves → Auto-routes to Finance" badge="HR → Finance" />

      <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl text-sm text-blue-800">
        Workflow: Employee submits claim with receipt → Line manager approves → Appears in <Link to="/finance/expenses" className="font-medium underline">Finance approval queue</Link> — no re-entry
      </div>

      <SectionCard title="Expense Claims" action={<button className="text-xs font-medium text-brand-600">+ New Claim</button>}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">ID</th>
                <th className="pb-3 font-medium">Employee</th>
                <th className="pb-3 font-medium">Category</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Finance</th>
              </tr>
            </thead>
            <tbody>
              {expenseClaims.map((c) => (
                <tr key={c.id} className="border-b border-gray-50">
                  <td className="py-3 font-mono text-xs">{c.id}</td>
                  <td className="py-3 font-medium">{c.employee}</td>
                  <td className="py-3">{c.category}</td>
                  <td className="py-3">KES {c.amount.toLocaleString()}</td>
                  <td className="py-3">{c.status}</td>
                  <td className="py-3">{c.routedToFinance ? <span className="text-xs text-brand-600 font-medium">Routed ✓</span> : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
