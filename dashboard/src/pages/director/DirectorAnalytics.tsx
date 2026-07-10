import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import KpiCard from '../../components/ui/KpiCard';
import StatusPill from '../../components/ui/StatusPill';
import DashboardNotifications from '../../components/ui/DashboardNotifications';
import { aiAnalytics } from '../../data/mockData';

const data = aiAnalytics.director;

export default function DirectorAnalytics() {
  return (
    <div className="space-y-6">
      <PageHeader title="AI Analytics" subtitle="Strategic intelligence for executive decision-making" badge="Director Only" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KpiCard label="Revenue MTD" value={data.revenueOutlook.mtd} subtext={data.revenueOutlook.trend} />
        <KpiCard label="Q3 Forecast" value={data.revenueOutlook.forecastQ3} subtext={`${data.revenueOutlook.confidence}% confidence`} variant="success" />
        <KpiCard label="Strategic Risks" value={String(data.strategicRisks.length)} variant="danger" subtext="Require attention" />
      </div>

      <DashboardNotifications role="DIRECTOR" />

      <SectionCard title="Strategic Risk Signals">
        <div className="space-y-3">
          {data.strategicRisks.map((r) => (
            <div key={r.area} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="font-semibold">{r.area}</p>
                <p className="text-sm text-gray-600 mt-1">{r.signal}</p>
              </div>
              <StatusPill status={r.severity} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Regional Performance Outlook">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-gray-500 border-b"><th className="pb-2">Region</th><th className="pb-2">Revenue Trend</th><th className="pb-2">Health Score</th></tr></thead>
            <tbody>
              {data.regionPerformance.map((r) => (
                <tr key={r.region} className="border-b border-gray-50">
                  <td className="py-3 font-medium">{r.region}</td>
                  <td className={`py-3 font-medium ${r.revenue.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>{r.revenue}</td>
                  <td className="py-3"><span className={r.health < 80 ? 'text-amber-600 font-bold' : 'text-green-600'}>{r.health}%</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard title="Recommended Executive Actions">
        <ul className="space-y-2">
          {data.executiveActions.map((a) => (
            <li key={a} className="flex items-start gap-2 text-sm"><span className="text-brand-600">→</span>{a}</li>
          ))}
        </ul>
      </SectionCard>
    </div>
  );
}
