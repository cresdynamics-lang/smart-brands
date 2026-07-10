import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import { bankReconciliation } from '../../data/mockData';
import { CheckmarkCircle01Icon, Alert01Icon } from 'hugeicons-react';

export default function BankReconciliation() {
  const mismatches = bankReconciliation.filter((r) => !r.matched).length;

  return (
    <div className="space-y-6">
      <PageHeader title="Bank Reconciliation" subtitle="Match M-Pesa and bank entries against system payments" badge="Finance Action" />
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-white border rounded-xl text-center">
          <p className="text-2xl font-bold text-gray-900">{bankReconciliation.length}</p>
          <p className="text-xs text-gray-500">Total entries</p>
        </div>
        <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-center">
          <p className="text-2xl font-bold text-green-700">{bankReconciliation.filter((r) => r.matched).length}</p>
          <p className="text-xs text-green-600">Matched</p>
        </div>
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-center">
          <p className="text-2xl font-bold text-red-700">{mismatches}</p>
          <p className="text-xs text-red-600">Mismatches</p>
        </div>
      </div>

      <SectionCard title="Reconciliation Entries">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Source</th>
                <th className="pb-3 font-medium">Reference</th>
                <th className="pb-3 font-medium">System</th>
                <th className="pb-3 font-medium">Bank/M-Pesa</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {bankReconciliation.map((r) => (
                <tr key={r.reference} className={`border-b border-gray-50 ${!r.matched ? 'bg-red-50/50' : ''}`}>
                  <td className="py-3">{r.date}</td>
                  <td className="py-3">{r.source}</td>
                  <td className="py-3 font-mono text-xs">{r.reference}</td>
                  <td className="py-3">KES {r.systemAmount.toLocaleString()}</td>
                  <td className="py-3">{r.bankAmount ? `KES ${r.bankAmount.toLocaleString()}` : '—'}</td>
                  <td className="py-3">
                    {r.matched ? (
                      <span className="flex items-center gap-1 text-green-600 text-xs font-medium"><CheckmarkCircle01Icon size={14} /> Matched</span>
                    ) : (
                      <span className="flex items-center gap-1 text-red-600 text-xs font-medium"><Alert01Icon size={14} /> Mismatch</span>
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
