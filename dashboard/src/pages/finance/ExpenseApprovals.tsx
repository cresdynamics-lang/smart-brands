import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import { expenseClaims } from '../../data/mockData';

export default function ExpenseApprovals() {
  const [claims, setClaims] = useState(expenseClaims);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Expense Approvals"
        subtitle="Claims routed from HR after manager approval — no re-entry"
        badge="HR → Finance"
        action={<Link to="/hr/expenses" className="text-sm text-brand-600 hover:underline">View in HR →</Link>}
      />

      <SectionCard title="Pending Finance Approval">
        <div className="space-y-3">
          {claims.filter((c) => c.routedToFinance).map((c) => (
            <div key={c.id} className="flex flex-wrap justify-between items-center gap-3 p-4 border border-gray-200 rounded-xl">
              <div>
                <p className="font-medium">{c.employee} — {c.category}</p>
                <p className="text-xs text-gray-500">{c.id} · Manager approved · Receipt attached</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold">KES {c.amount.toLocaleString()}</span>
                <button onClick={() => setClaims((p) => p.filter((x) => x.id !== c.id))} className="px-3 py-1.5 bg-brand-600 text-white text-xs font-medium rounded-lg">Approve Payment</button>
                <button className="px-3 py-1.5 border text-xs rounded-lg">View Receipt</button>
              </div>
            </div>
          ))}
          {claims.filter((c) => c.routedToFinance).length === 0 && (
            <p className="text-sm text-gray-500 text-center py-8">All routed claims processed</p>
          )}
        </div>
      </SectionCard>
    </div>
  );
}
