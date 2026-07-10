import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import DashboardNotifications from '../../components/ui/DashboardNotifications';
import { aiAnalytics } from '../../data/mockData';

const data = aiAnalytics.cfo;

export default function CfoAnalytics() {
  return (
    <div className="space-y-6">
      <PageHeader title="AI Analytics" subtitle="Predictive cash flow, default risk, and margin intelligence" badge="CFO Only" />

      <DashboardNotifications role="CFO" />

      <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm">
        <strong>Cash Flow Prediction:</strong> {data.cashFlowPrediction}
      </div>

      <SectionCard title="Invoice Default Risk (AI-Scored)">
        <div className="space-y-3">
          {data.invoiceRisk.map((i) => (
            <div key={i.invoice} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg text-sm">
              <div>
                <p className="font-medium">{i.customer} — {i.invoice}</p>
                <p className="text-xs text-gray-500">Avg pay: {i.avgPayDays} days · KES {i.amount.toLocaleString()}</p>
              </div>
              <span className={`text-sm font-bold px-2 py-1 rounded ${i.predictedDefault > 70 ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>{i.predictedDefault}% risk</span>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Margin Erosion Alerts">
        <div className="space-y-3">
          {data.marginErosion.map((m) => (
            <div key={m.line} className="p-4 bg-red-50 border border-red-100 rounded-lg text-sm">
              <p className="font-semibold text-red-800">{m.line}: {m.marginDrop} over {m.monthsShrinking} months</p>
              <p className="text-xs text-red-700 mt-1">{m.cause}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Payables Forecast & Discount Opportunities">
        <div className="space-y-2">
          {data.payablesForecast.map((p) => (
            <div key={p.week} className="flex justify-between p-3 bg-gray-50 rounded-lg text-sm">
              <span className="font-medium">{p.week}</span>
              <span>KES {p.due.toLocaleString()} due</span>
              {p.discountOpportunity > 0 && <span className="text-green-600 text-xs">Save KES {p.discountOpportunity.toLocaleString()}</span>}
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
