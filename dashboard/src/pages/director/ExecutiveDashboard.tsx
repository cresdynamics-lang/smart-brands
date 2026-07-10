import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import KpiCard from '../../components/ui/KpiCard';
import SectionCard from '../../components/ui/SectionCard';
import { ChartHistogramIcon, DollarCircleIcon, PackageIcon, Alert01Icon } from 'hugeicons-react';
import DashboardNotifications from '../../components/ui/DashboardNotifications';
import { fieldUpdates, distribution, revenueByMonth } from '../../data/mockData';

const flagColors: Record<string, string> = {
  'low stock': 'text-amber-600 bg-amber-50',
  damaged: 'text-red-600 bg-red-50',
  expiring: 'text-orange-600 bg-orange-50',
};

export default function ExecutiveDashboard() {
  const maxRevenue = Math.max(...revenueByMonth.map((m) => m.actual ?? m.forecast ?? 0));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Executive Dashboard"
        subtitle="Command center — everything in two clicks"
        badge="Layer 3"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard label="Total Revenue (MTD)" value="KES 8.4M" icon={<DollarCircleIcon size={22} />} subtext="+6.2% vs last month" />
        <KpiCard label="Cash Position" value="KES 2.1M" icon={<ChartHistogramIcon size={22} />} variant="success" />
        <KpiCard label="Stock Value" value="KES 12.8M" icon={<PackageIcon size={22} />} />
        <KpiCard label="Credit Risk Exposure" value="KES 1.4M" icon={<Alert01Icon size={22} />} variant="danger" subtext="3 customers near/over limit" />
      </div>

      <DashboardNotifications role="DIRECTOR" />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <SectionCard title="Revenue Trend + AI Forecast" className="xl:col-span-2">
          <div className="h-56 flex items-end gap-1.5">
            {revenueByMonth.map((m) => {
              const val = m.actual ?? m.forecast ?? 0;
              const isForecast = m.forecast !== null && m.actual === null;
              return (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className={`w-full rounded-t ${isForecast ? 'bg-brand-500/40 border-2 border-dashed border-brand-500' : 'bg-brand-500'}`}
                    style={{ height: `${(val / maxRevenue) * 180}px` }}
                    title={`${m.month}: KES ${val}M`}
                  />
                  <span className="text-[9px] text-gray-500 -rotate-45 origin-top-left mt-2 whitespace-nowrap">{m.month}</span>
                </div>
              );
            })}
          </div>
          <div className="flex gap-4 mt-4 text-xs text-gray-500">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-brand-500 rounded-sm" /> Actual</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 border-2 border-dashed border-brand-500 rounded-sm" /> AI Forecast</span>
          </div>
        </SectionCard>

        <SectionCard title="Live Field Feed">
          <div className="space-y-2 max-h-56 overflow-y-auto">
            {fieldUpdates.map((u, i) => (
              <div key={i} className="flex items-start justify-between gap-2 py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">{u.outlet}</p>
                  <p className="text-xs text-gray-500">{u.merchandiser} · {u.time}</p>
                </div>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ${flagColors[u.flag]}`}>{u.flag}</span>
              </div>
            ))}
          </div>
          <Link to="/director/field" className="text-xs text-brand-600 hover:underline mt-3 inline-block">View field intelligence →</Link>
        </SectionCard>
      </div>

      <SectionCard title="Distribution Performance">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">Region</th>
                <th className="pb-3 font-medium">Driver</th>
                <th className="pb-3 font-medium">Deliveries</th>
                <th className="pb-3 font-medium">On-Time %</th>
              </tr>
            </thead>
            <tbody>
              {distribution.map((d) => (
                <tr key={d.region} className="border-b border-gray-50">
                  <td className="py-3 font-medium text-gray-900">{d.region}</td>
                  <td className="py-3 text-gray-600">{d.driver}</td>
                  <td className="py-3 text-gray-600">{d.deliveries}</td>
                  <td className="py-3">
                    <span className={d.onTime >= 95 ? 'text-green-600 font-medium' : d.onTime >= 90 ? 'text-amber-600' : 'text-red-600'}>
                      {d.onTime}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Stock Levels', path: '/director/stock' },
          { label: 'Field Intelligence', path: '/director/field' },
          { label: 'AI Analytics', path: '/director/analytics' },
          { label: 'Reports', path: '/director/reports' },
          { label: 'Credit Risk', path: '/director/credit-risk' },
        ].map((link) => (
          <Link key={link.path} to={link.path} className="p-4 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:border-brand-500 hover:text-brand-700 text-center transition-colors">
            {link.label} →
          </Link>
        ))}
      </div>
    </div>
  );
}
