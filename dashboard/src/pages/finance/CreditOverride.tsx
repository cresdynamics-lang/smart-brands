import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import AlertBanner from '../../components/ui/AlertBanner';
import { creditOverrideRequests } from '../../data/mockData';

export default function CreditOverride() {
  const [approved, setApproved] = useState<string[]>([]);

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader title="Credit Limit Override" subtitle="Temporarily approve over-limit orders with logged reason" badge="Finance Action" />
      <AlertBanner message="Overrides are logged and expire after 72 hours. Customer balance is not permanently increased." variant="info" />

      {creditOverrideRequests.map((req) => (
        <SectionCard key={req.id} title={`Request ${req.id} — ${req.order}`}>
          <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div><span className="text-gray-500">Customer</span><p className="font-medium">{req.customer}</p></div>
              <div><span className="text-gray-500">Order Amount</span><p className="font-medium">KES {req.amount.toLocaleString()}</p></div>
              <div><span className="text-gray-500">Over Limit By</span><p className="font-medium text-red-600">KES {req.overBy.toLocaleString()}</p></div>
              <div><span className="text-gray-500">Requested By</span><p className="font-medium">{req.requestedBy}</p></div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-500 text-xs">Reason</span>
              <p className="mt-1">{req.reason}</p>
            </div>
            {approved.includes(req.id) ? (
              <p className="text-green-600 font-medium">✓ Approved — order released to dispatch</p>
            ) : (
              <div className="flex gap-2">
                <button onClick={() => setApproved((p) => [...p, req.id])} className="px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg">Approve Override</button>
                <button className="px-4 py-2 border border-gray-200 text-sm rounded-lg">Reject</button>
              </div>
            )}
          </div>
        </SectionCard>
      ))}
    </div>
  );
}
