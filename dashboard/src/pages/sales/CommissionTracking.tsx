import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import KpiCard from '../../components/ui/KpiCard';
import { salesTargets } from '../../data/mockData';

export default function CommissionTracking() {
  const pct = Math.round((salesTargets.closed / salesTargets.monthlyTarget) * 100);

  return (
    <div className="space-y-6">
      <PageHeader title="Commission & Targets" subtitle="Orders closed against monthly targets" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Monthly Target" value={`KES ${(salesTargets.monthlyTarget / 1e6).toFixed(1)}M`} />
        <KpiCard label="Closed (MTD)" value={`KES ${(salesTargets.closed / 1e6).toFixed(1)}M`} variant={pct >= 80 ? 'success' : 'warning'} />
        <KpiCard label="Orders Closed" value={String(salesTargets.ordersClosed)} />
        <KpiCard label="Commission Earned" value={`KES ${salesTargets.commissionEarned.toLocaleString()}`} subtext={`${salesTargets.commissionRate}% rate`} />
      </div>

      <SectionCard title="Target Progress">
        <div className="mb-2 flex justify-between text-sm">
          <span>{pct}% of monthly target</span>
          <span className="font-medium">KES {(salesTargets.monthlyTarget - salesTargets.closed).toLocaleString()} remaining</span>
        </div>
        <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-brand-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
        </div>
      </SectionCard>
    </div>
  );
}
