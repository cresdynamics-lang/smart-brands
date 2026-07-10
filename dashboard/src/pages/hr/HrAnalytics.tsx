import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import StatusPill from '../../components/ui/StatusPill';
import DashboardNotifications from '../../components/ui/DashboardNotifications';
import { aiAnalytics } from '../../data/mockData';

const data = aiAnalytics.hr;

export default function HrAnalytics() {
  return (
    <div className="space-y-6">
      <PageHeader title="AI Analytics" subtitle="Workforce planning, turnover signals, and payroll sustainability" badge="HR Only" />

      <DashboardNotifications role="HR" />

      <SectionCard title="Leave Usage Patterns">
        <div className="space-y-3">
          {data.leavePatterns.map((l) => (
            <div key={l.department} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg text-sm">
              <div>
                <p className="font-medium">{l.department}</p>
                <p className="text-xs text-gray-500">Avg {l.avgLeaveDays} days vs benchmark {l.benchmark}</p>
              </div>
              <StatusPill status={l.risk.includes('High') ? 'High' : 'Low'} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Payroll Cost vs Revenue Growth">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="p-3 bg-gray-50 rounded-lg"><p className="text-gray-500">Payroll Growth</p><p className="font-bold text-lg">{data.payrollVsRevenue.payrollGrowth}%</p></div>
          <div className="p-3 bg-gray-50 rounded-lg"><p className="text-gray-500">Revenue Growth</p><p className="font-bold text-lg text-green-600">{data.payrollVsRevenue.revenueGrowth}%</p></div>
          <div className="p-3 bg-gray-50 rounded-lg"><p className="text-gray-500">Headcount Cost</p><p className="font-bold text-lg">{data.payrollVsRevenue.headcountCostPct}%</p></div>
          <div className="p-3 bg-green-50 rounded-lg"><p className="text-gray-500">Sustainable?</p><p className="font-bold text-lg text-green-700">{data.payrollVsRevenue.sustainable ? 'Yes' : 'No'}</p></div>
        </div>
      </SectionCard>

      <SectionCard title="Turnover Risk Signals">
        <div className="space-y-3">
          {data.turnoverRisk.map((t) => (
            <div key={t.department} className="p-3 bg-gray-50 rounded-lg text-sm">
              <div className="flex justify-between"><span className="font-medium">{t.department}</span><StatusPill status={t.risk} /></div>
              <p className="text-xs text-gray-600 mt-1">{t.signal}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Staffing Forecast">
        <div className="space-y-3">
          {data.staffingForecast.map((s) => (
            <div key={s.department} className="p-3 border border-gray-200 rounded-lg text-sm">
              <p className="font-medium">{s.department}</p>
              <p className="text-gray-600 mt-1">{s.recommendation}</p>
              <p className="text-xs text-gray-400 mt-1">{s.confidence}% confidence</p>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
