import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import KpiCard from '../../components/ui/KpiCard';
import SectionCard from '../../components/ui/SectionCard';
import DashboardNotifications from '../../components/ui/DashboardNotifications';
import { ChartHistogramIcon, DollarCircleIcon, Alert01Icon, CheckmarkCircle01Icon } from 'hugeicons-react';
import {
  overdueInvoices, cashFlowForecast, supplierPayables, grossMarginByLine, budgetVsActual,
} from '../../data/mockData';

const financeActions = [
  { label: 'Credit Override', path: '/finance/credit-override', desc: 'Approve over-limit orders' },
  { label: 'Credit Notes', path: '/finance/credit-notes', desc: 'Refunds & adjustments' },
  { label: 'Bank Reconciliation', path: '/finance/reconciliation', desc: 'M-Pesa & bank matching' },
  { label: 'Expense Approvals', path: '/finance/expenses', desc: 'HR-routed claims' },
  { label: 'Payroll Disbursement', path: '/finance/payroll', desc: 'Confirm & pay payroll' },
];

export default function FinanceDashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Finance Dashboard"
        subtitle="Predictive cash flow, payables, margins, and compliance"
        badge="Layer 1"
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KpiCard label="Cash In (This Week)" value="KES 1.8M" icon={<DollarCircleIcon size={22} />} variant="success" />
        <KpiCard label="Cash Out (This Week)" value="KES 1.2M" icon={<ChartHistogramIcon size={22} />} />
        <KpiCard label="Receivables Outstanding" value="KES 4.2M" icon={<Alert01Icon size={22} />} variant="warning" />
        <KpiCard label="Payables Due (30d)" value="KES 1.17M" icon={<Alert01Icon size={22} />} />
      </div>

      <DashboardNotifications role="CFO" />

      <SectionCard title="Cash Flow Forecast — Predictive Position">
        <p className="text-xs text-gray-500 mb-4">Based on confirmed receivables and known payables</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cashFlowForecast.map((f) => (
            <div key={f.horizon} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
              <p className="text-sm font-semibold text-gray-900">{f.horizon}</p>
              <div className="mt-3 space-y-1.5 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Inflow</span><span className="text-green-600 font-medium">+{(f.inflow / 1e6).toFixed(1)}M</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Outflow</span><span className="text-red-600 font-medium">-{(f.outflow / 1e6).toFixed(1)}M</span></div>
                <div className="flex justify-between pt-2 border-t border-gray-200"><span className="font-medium">Projected Cash</span><span className="font-bold text-brand-700">KES {(f.projected / 1e6).toFixed(1)}M</span></div>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Receivables Aging">
          <div className="h-40 flex items-end gap-4 px-2">
            {[
              { label: '0-30', amount: '2.8M', pct: 80, color: 'bg-green-400' },
              { label: '31-60', amount: '900K', pct: 40, color: 'bg-yellow-400' },
              { label: '61-90', amount: '350K', pct: 20, color: 'bg-orange-400' },
              { label: '90+', amount: '850K', pct: 10, color: 'bg-red-500' },
            ].map((b) => (
              <div key={b.label} className="flex-1 flex flex-col items-center">
                <span className="text-xs font-medium text-gray-600 mb-1">{b.amount}</span>
                <div className={`w-full ${b.color} rounded-t`} style={{ height: `${b.pct * 1.2}px` }} />
                <span className={`mt-1 text-xs font-medium ${b.label === '90+' ? 'text-red-600' : 'text-gray-600'}`}>{b.label}d</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Supplier Payables">
          <div className="space-y-3">
            {supplierPayables.map((p) => (
              <div key={p.invoice} className="flex justify-between items-start p-3 bg-gray-50 rounded-lg text-sm">
                <div>
                  <p className="font-medium">{p.supplier}</p>
                  <p className="text-xs text-gray-500">{p.invoice} · Due {p.dueDate}</p>
                  {p.discount && <p className="text-xs text-green-600 mt-1">{p.discount}</p>}
                </div>
                <span className="font-semibold">KES {p.amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Gross Margin by Product Line">
          <div className="space-y-3">
            {grossMarginByLine.map((g) => (
              <div key={g.line} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">{g.line}</span>
                  <span className={`font-bold ${g.trend === 'eroding' ? 'text-red-600' : 'text-gray-900'}`}>{g.margin}% margin</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Revenue: KES {(g.revenue / 1e6).toFixed(1)}M</span>
                  <span>COGS: KES {(g.cogs / 1e6).toFixed(1)}M</span>
                  {g.trend === 'eroding' && <span className="text-red-500 font-medium">⚠ Eroding</span>}
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Budget vs Actual">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="pb-2 font-medium">Department</th>
                  <th className="pb-2 font-medium">Budget</th>
                  <th className="pb-2 font-medium">Actual</th>
                  <th className="pb-2 font-medium">Variance</th>
                </tr>
              </thead>
              <tbody>
                {budgetVsActual.map((b) => (
                  <tr key={b.department} className="border-b border-gray-50">
                    <td className="py-2.5 font-medium">{b.department}</td>
                    <td className="py-2.5">{(b.budget / 1000).toFixed(0)}K</td>
                    <td className="py-2.5">{(b.actual / 1000).toFixed(0)}K</td>
                    <td className={`py-2.5 font-medium ${b.variance > 15 ? 'text-red-600' : b.variance > 5 ? 'text-amber-600' : 'text-green-600'}`}>
                      {b.variance > 0 ? '+' : ''}{b.variance}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Payment Status & Actions">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">Customer</th>
                <th className="pb-3 font-medium">Invoice</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Overdue</th>
                <th className="pb-3 font-medium">AI Risk</th>
                <th className="pb-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {overdueInvoices.map((inv) => (
                <tr key={inv.invoice} className="border-b border-gray-50">
                  <td className="py-3 font-medium">{inv.customer}</td>
                  <td className="py-3 font-mono text-xs">{inv.invoice}</td>
                  <td className="py-3">KES {inv.amount.toLocaleString()}</td>
                  <td className={`py-3 font-medium ${inv.daysOverdue > 60 ? 'text-red-600' : 'text-amber-600'}`}>{inv.daysOverdue}d</td>
                  <td className="py-3"><span className={`text-xs font-bold px-2 py-0.5 rounded ${inv.riskScore > 70 ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>{inv.riskScore}%</span></td>
                  <td className="py-3"><button className="text-xs font-medium text-brand-600 hover:underline">Send reminder</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="KRA Compliance">
          <div className="space-y-4">
            <div className="flex justify-between"><span className="text-sm text-gray-600">VAT Collected</span><span className="font-bold">KES 1.26M</span></div>
            <div className="flex justify-between"><span className="text-sm text-gray-600">ETR Sync</span><span className="flex items-center gap-1 text-green-600 text-sm font-medium"><CheckmarkCircle01Icon size={16} /> Synced</span></div>
            <button className="w-full py-2.5 bg-brand-600 text-white text-sm font-medium rounded-lg">Export VAT Return</button>
          </div>
        </SectionCard>

        <SectionCard title="Finance Actions">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {financeActions.map((a) => (
              <Link key={a.path} to={a.path} className="p-3 border border-gray-200 rounded-lg hover:border-brand-500 hover:bg-brand-50/50 transition-colors">
                <p className="text-sm font-medium text-gray-900">{a.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{a.desc}</p>
              </Link>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
