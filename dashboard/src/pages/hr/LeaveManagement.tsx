import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import { leaveRequests } from '../../data/mockData';

export default function LeaveManagement() {
  return (
    <div className="space-y-6">
      <PageHeader title="Leave Management" subtitle="Leave impacts payroll automatically — no manual month-end adjustments" badge="HR → Payroll" />

      <SectionCard title="Leave Requests">
        <div className="space-y-3">
          {leaveRequests.map((l) => (
            <div key={l.id} className="p-4 border border-gray-200 rounded-xl">
              <div className="flex flex-wrap justify-between gap-2">
                <div>
                  <p className="font-medium">{l.employee}</p>
                  <p className="text-sm text-gray-500">{l.type} · {l.days} days from {l.from}</p>
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-amber-100 text-amber-800 rounded-full h-fit">{l.status}</span>
              </div>
              <div className="mt-3 p-3 bg-gray-50 rounded-lg text-sm">
                <span className="text-gray-500">Payroll impact: </span>
                <span className={`font-medium ${l.payrollImpact.includes('deduction') ? 'text-red-600' : 'text-green-600'}`}>{l.payrollImpact}</span>
              </div>
              <div className="mt-3 flex gap-2">
                <button className="px-3 py-1.5 bg-green-600 text-white text-xs rounded-lg">Approve</button>
                <button className="px-3 py-1.5 border text-xs rounded-lg">Reject</button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
