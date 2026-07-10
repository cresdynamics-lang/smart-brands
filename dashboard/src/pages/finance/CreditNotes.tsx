import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import StatusPill from '../../components/ui/StatusPill';
import { creditNotes } from '../../data/mockData';

export default function CreditNotes() {
  const [notes, setNotes] = useState(creditNotes);

  return (
    <div className="space-y-6">
      <PageHeader title="Credit Notes & Refunds" subtitle="Adjust balances and sync returns to inventory" badge="Finance Action" action={
        <button className="px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg">+ New Credit Note</button>
      } />

      <SectionCard title="Credit Notes">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">CN #</th>
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Reason</th>
                <th className="pb-3 font-medium">Inventory Sync</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {notes.map((n) => (
                <tr key={n.id} className="border-b border-gray-50">
                  <td className="py-3 font-mono text-xs">{n.id}</td>
                  <td className="py-3">{n.customer}</td>
                  <td className="py-3">KES {n.amount.toLocaleString()}</td>
                  <td className="py-3 text-gray-600">{n.reason}</td>
                  <td className="py-3">{n.inventorySync ? <span className="text-xs text-blue-600">Auto-sync enabled</span> : '—'}</td>
                  <td className="py-3"><StatusPill status={n.status} /></td>
                  <td className="py-3">
                    {n.status === 'Pending' && (
                      <button onClick={() => setNotes((p) => p.map((x) => x.id === n.id ? { ...x, status: 'Applied' } : x))} className="text-xs text-brand-600 font-medium hover:underline">Apply</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
