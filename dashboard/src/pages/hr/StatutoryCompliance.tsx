import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import { statutoryReports } from '../../data/mockData';

export default function StatutoryCompliance() {
  return (
    <div className="space-y-6">
      <PageHeader title="Statutory Compliance" subtitle="NHIF, NSSF, PAYE remittance reports — same layer as KRA VAT" badge="Compliance" />

      <SectionCard title="Remittance Reports">
        <div className="space-y-3">
          {statutoryReports.map((r) => (
            <div key={r.type} className="flex flex-wrap justify-between items-center gap-3 p-4 border border-gray-200 rounded-xl">
              <div>
                <p className="font-semibold">{r.type}</p>
                <p className="text-sm text-gray-500">Period: {r.period} · Due: {r.dueDate}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold">KES {r.amount.toLocaleString()}</span>
                <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 rounded-full">{r.status}</span>
                <button className="px-3 py-1.5 bg-brand-600 text-white text-xs font-medium rounded-lg">Export</button>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
