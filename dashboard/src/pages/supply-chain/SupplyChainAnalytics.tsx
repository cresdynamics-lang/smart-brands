import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import StatusPill from '../../components/ui/StatusPill';
import DashboardNotifications from '../../components/ui/DashboardNotifications';
import { aiAnalytics } from '../../data/mockData';

const data = aiAnalytics.supplyChain;

export default function SupplyChainAnalytics() {
  return (
    <div className="space-y-6">
      <PageHeader title="AI Analytics" subtitle="Demand forecasting, expiry risk, and regional stock intelligence" badge="Supply Chain Only" />

      <DashboardNotifications role="SUPPLY_CHAIN" />

      <SectionCard title="Demand Forecast — Next 90 Days">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-gray-500 border-b"><th className="pb-2">SKU</th><th className="pb-2">Product</th><th className="pb-2">Trend</th><th className="pb-2">Confidence</th></tr></thead>
          <tbody>{data.demand.map((d) => (
            <tr key={d.sku} className="border-b border-gray-50"><td className="py-2 font-mono text-xs">{d.sku}</td><td className="py-2">{d.name}</td><td className="py-2 text-green-600 font-medium">{d.trend}</td><td className="py-2">{d.confidence}%</td></tr>
          ))}</tbody>
        </table>
      </SectionCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Expiry Risk">
          <div className="space-y-2">{data.expiryRisk.map((e) => (
            <div key={e.sku} className="flex justify-between p-2 bg-gray-50 rounded-lg text-sm">
              <span>{e.name} · {e.daysLeft}d</span><StatusPill status={e.risk} />
            </div>
          ))}</div>
        </SectionCard>
        <SectionCard title="Supplier Reliability Scores">
          <div className="space-y-2">{data.supplierReliability.map((s) => (
            <div key={s.name} className="flex justify-between p-2 bg-gray-50 rounded-lg text-sm">
              <span>{s.name} · {s.onTime}% on-time</span><span className="font-bold text-brand-700">{s.score}/100</span>
            </div>
          ))}</div>
        </SectionCard>
      </div>

      <SectionCard title="Regional SKU Performance">
        <div className="space-y-3">
          {data.regionalPerformance.map((r) => (
            <div key={r.sku} className="p-3 bg-gray-50 rounded-lg text-sm">
              <p className="font-medium">{r.name}</p>
              <div className="flex gap-4 mt-1 text-xs">
                <span>Nairobi: <strong className={r.nairobi.startsWith('+') ? 'text-green-600' : 'text-red-600'}>{r.nairobi}</strong></span>
                <span>Mombasa: <strong className={r.mombasa.startsWith('+') ? 'text-green-600' : 'text-red-600'}>{r.mombasa}</strong></span>
              </div>
              <p className="text-xs text-brand-700 mt-2">→ {r.action}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
