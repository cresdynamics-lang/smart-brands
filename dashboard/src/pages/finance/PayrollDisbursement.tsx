import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import KpiCard from '../../components/ui/KpiCard';
import { payrollRun } from '../../data/mockData';

export default function PayrollDisbursement() {
  const [disbursed, setDisbursed] = useState(false);

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader
        title="Payroll Disbursement"
        subtitle="Confirm funds and mark payroll as paid"
        badge="HR → Finance"
        action={<Link to="/hr/payroll" className="text-sm text-brand-600 hover:underline">View in HR →</Link>}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Gross Payroll" value={`KES ${(payrollRun.grossTotal / 1000).toFixed(0)}K`} />
        <KpiCard label="Deductions" value={`KES ${((payrollRun.deductions.paye + payrollRun.deductions.nhif + payrollRun.deductions.nssf) / 1000).toFixed(0)}K`} />
        <KpiCard label="Net Payable" value={`KES ${(payrollRun.netTotal / 1000).toFixed(0)}K`} variant="warning" />
        <KpiCard label="Employees" value={String(payrollRun.employeeCount)} />
      </div>

      <SectionCard title={`Payroll Run — ${payrollRun.period}`}>
        <div className="space-y-4 text-sm">
          <div className="flex justify-between"><span className="text-gray-500">Status</span><span className="font-medium">{disbursed ? 'Disbursed' : payrollRun.status}</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Submitted by</span><span>{payrollRun.submittedBy}</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Submitted</span><span>{payrollRun.submittedAt}</span></div>
          <div className="p-4 bg-gray-50 rounded-lg space-y-2">
            <div className="flex justify-between"><span>PAYE</span><span>KES {payrollRun.deductions.paye.toLocaleString()}</span></div>
            <div className="flex justify-between"><span>NHIF/SHIF</span><span>KES {payrollRun.deductions.nhif.toLocaleString()}</span></div>
            <div className="flex justify-between"><span>NSSF</span><span>KES {payrollRun.deductions.nssf.toLocaleString()}</span></div>
            <div className="flex justify-between pt-2 border-t font-bold"><span>Net Disbursement</span><span>KES {payrollRun.netTotal.toLocaleString()}</span></div>
          </div>
          <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-800">
            Cash position check: KES 2.1M available — sufficient for disbursement
          </div>
          {!disbursed ? (
            <button onClick={() => setDisbursed(true)} className="w-full py-3 bg-brand-600 text-white font-medium rounded-lg">Confirm & Mark Disbursement Complete</button>
          ) : (
            <p className="text-center text-green-600 font-medium py-3">✓ Payroll disbursed — employees notified</p>
          )}
        </div>
      </SectionCard>
    </div>
  );
}
