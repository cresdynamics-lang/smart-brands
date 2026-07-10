import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import KpiCard from '../../components/ui/KpiCard';
import DashboardNotifications from '../../components/ui/DashboardNotifications';
import { aiAnalytics } from '../../data/mockData';

const data = aiAnalytics.logistics;

export default function LogisticsAnalytics() {
  return (
    <div className="space-y-6">
      <PageHeader title="AI Analytics" subtitle="Route efficiency, driver performance, and dispatch forecasting" badge="Logistics Only" />

      <KpiCard label="Tomorrow's Load" value={`${data.dispatchForecast.tomorrowLoad}/${data.dispatchForecast.capacity}`} subtext={data.dispatchForecast.bottleneck} variant="warning" />

      <DashboardNotifications role="LOGISTICS" />

      <SectionCard title="Route Efficiency Scores">
        <div className="space-y-3">
          {data.routeEfficiency.map((r) => (
            <div key={r.route} className="p-3 bg-gray-50 rounded-lg">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{r.route}</span>
                <span className={r.score < 80 ? 'text-amber-600 font-bold' : 'text-green-600 font-bold'}>{r.score}%</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Avg {r.avgDeliveryMins} min (target {r.target})</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Driver Performance (AI-Rated)">
        <div className="space-y-3">
          {data.driverPerformance.map((d) => (
            <div key={d.driver} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg text-sm">
              <div>
                <p className="font-medium">{d.driver}</p>
                <p className="text-xs text-gray-500">{d.deliveries} deliveries · {d.onTime}% on-time</p>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${d.aiRating === 'Excellent' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{d.aiRating}</span>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Return Risk Signals">
        <div className="space-y-2">
          {data.returnRisk.map((r) => (
            <div key={r.customer} className="p-3 bg-red-50 border border-red-100 rounded-lg text-sm">
              <p className="font-medium">{r.customer} — {r.returnRate} return rate</p>
              <p className="text-xs text-red-700 mt-1">{r.signal}</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
