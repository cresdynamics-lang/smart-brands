import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import KpiCard from '../../components/ui/KpiCard';
import DashboardNotifications from '../../components/ui/DashboardNotifications';
import { aiAnalytics } from '../../data/mockData';

const data = aiAnalytics.sales;

export default function SalesAnalytics() {
  return (
    <div className="space-y-6">
      <PageHeader title="AI Analytics" subtitle="Pipeline forecast, customer payment risk, and commission projection" badge="Sales Only" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <KpiCard label="Pipeline Forecast" value={`KES ${(data.pipelineForecast.expectedClose / 1000).toFixed(0)}K`} subtext={`${data.pipelineForecast.confidence}% confidence`} />
        <KpiCard label="At-Risk Deals" value={String(data.pipelineForecast.atRiskDeals)} variant="warning" />
        <KpiCard label="Commission Projection" value={`KES ${data.commissionProjection.projected.toLocaleString()}`} subtext={`${data.commissionProjection.targetPct}% of target`} variant="success" />
      </div>

      <DashboardNotifications role="SALES_REP" />

      <SectionCard title="Customer Payment Risk — Before Your Visit">
        <div className="space-y-3">
          {data.customerPaymentRisk.map((c) => (
            <div key={c.customer} className={`p-4 rounded-xl border ${c.visitRisk === 'High' ? 'bg-red-50 border-red-200' : 'bg-amber-50 border-amber-200'}`}>
              <div className="flex justify-between">
                <p className="font-semibold">{c.customer}</p>
                <span className={`text-xs font-bold ${c.visitRisk === 'High' ? 'text-red-700' : 'text-amber-700'}`}>{c.visitRisk} visit risk</span>
              </div>
              {c.overdue > 0 && <p className="text-sm text-red-600 mt-1">Overdue: KES {c.overdue.toLocaleString()}</p>}
              <p className="text-xs text-gray-600 mt-2">→ {c.recommendation}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Top Opportunities (AI-Ranked)">
        <div className="space-y-2">
          {data.topOpportunities.map((o) => (
            <div key={o.customer} className="flex justify-between p-3 bg-gray-50 rounded-lg text-sm">
              <span className="font-medium">{o.customer}</span>
              <span>KES {o.potential.toLocaleString()} · {o.probability}% likely</span>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
