import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import KpiCard from '../../components/ui/KpiCard';
import { payrollRun, employees } from '../../data/mockData';

export default function Payroll() {
  return (
    <div className="space-y-6">
      <PageHeader title="Payroll" subtitle="Salary runs flow directly to finance as payables" badge="HR → Finance" action={
        <Link to="/finance/payroll" className="text-sm text-brand-600 hover:underline">Finance disbursement →</Link>
      } />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Employees" value={String(employees.length)} />
        <KpiCard label="Gross Payroll" value={`KES ${(payrollRun.grossTotal / 1000).toFixed(0)}K`} />
        <KpiCard label="Net Payable" value={`KES ${(payrollRun.netTotal / 1000).toFixed(0)}K`} />
        <KpiCard label="Status" value={payrollRun.status.split(' ')[0]} variant="warning" />
      </div>

      <SectionCard title="Current Payroll Run">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">Employee</th>
                <th className="pb-3 font-medium">Department</th>
                <th className="pb-3 font-medium">Gross Salary</th>
                <th className="pb-3 font-medium">Est. Net</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((e) => (
                <tr key={e.id} className="border-b border-gray-50">
                  <td className="py-3 font-medium">{e.name}</td>
                  <td className="py-3 text-gray-600">{e.department}</td>
                  <td className="py-3">KES {e.salary.toLocaleString()}</td>
                  <td className="py-3">KES {Math.round(e.salary * 0.82).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button className="mt-4 px-4 py-2 bg-brand-600 text-white text-sm font-medium rounded-lg">Submit to Finance for Disbursement</button>
      </SectionCard>

      <SectionCard title="Statutory Deductions Summary">
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="p-3 bg-gray-50 rounded-lg"><p className="text-gray-500">PAYE</p><p className="font-bold">KES {payrollRun.deductions.paye.toLocaleString()}</p></div>
          <div className="p-3 bg-gray-50 rounded-lg"><p className="text-gray-500">NHIF/SHIF</p><p className="font-bold">KES {payrollRun.deductions.nhif.toLocaleString()}</p></div>
          <div className="p-3 bg-gray-50 rounded-lg"><p className="text-gray-500">NSSF</p><p className="font-bold">KES {payrollRun.deductions.nssf.toLocaleString()}</p></div>
        </div>
      </SectionCard>
    </div>
  );
}
