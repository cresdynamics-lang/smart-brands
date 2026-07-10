import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import DashboardNotifications from '../../components/ui/DashboardNotifications';
import { employees } from '../../data/mockData';

const hrLinks = [
  { label: 'Payroll', path: '/hr/payroll', desc: 'Runs flow to Finance' },
  { label: 'Expense Claims', path: '/hr/expenses', desc: 'Route to Finance after approval' },
  { label: 'Leave Management', path: '/hr/leave', desc: 'Auto-adjusts payroll' },
  { label: 'Statutory Compliance', path: '/hr/compliance', desc: 'PAYE, NHIF, NSSF exports' },
];

export default function EmployeeDirectory() {
  return (
    <div className="space-y-6">
      <PageHeader title="Employee Directory" subtitle="HR hub — connected to Finance via payroll and expenses" badge="HR → Finance" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {hrLinks.map((l) => (
          <Link key={l.path} to={l.path} className="p-4 border border-gray-200 rounded-xl hover:border-brand-500 transition-colors">
            <p className="text-sm font-medium">{l.label}</p>
            <p className="text-xs text-gray-500 mt-1">{l.desc}</p>
          </Link>
        ))}
      </div>

      <DashboardNotifications role="HR" />

      <SectionCard title="Employees">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Department</th>
                <th className="pb-3 font-medium">Role</th>
                <th className="pb-3 font-medium">Salary</th>
                <th className="pb-3 font-medium">Pending</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((e) => (
                <tr key={e.id} className="border-b border-gray-50">
                  <td className="py-3 font-medium">{e.name}</td>
                  <td className="py-3 text-gray-600">{e.department}</td>
                  <td className="py-3 text-gray-600">{e.role}</td>
                  <td className="py-3">KES {e.salary.toLocaleString()}</td>
                  <td className="py-3 text-xs">
                    {e.leavePending && <span className="text-amber-600">Leave </span>}
                    {e.expensePending && <span className="text-blue-600">Expense</span>}
                    {!e.leavePending && !e.expensePending && <span className="text-gray-400">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>
    </div>
  );
}
