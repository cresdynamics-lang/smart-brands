import { useParams, Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import { customers, customerStatements } from '../../data/mockData';

export default function CustomerStatement() {
  const { customerId } = useParams();
  const customer = customers.find((c) => c.id === customerId);
  const transactions = customerId ? customerStatements[customerId] ?? [] : [];

  if (!customer) {
    return (
      <div className="space-y-4">
        <PageHeader title="Customer Statement" subtitle="Select a customer" />
        <div className="grid gap-2">
          {customers.map((c) => (
            <Link key={c.id} to={`/sales/customers/${c.id}/statement`} className="p-4 border rounded-xl hover:border-brand-500">{c.name}</Link>
          ))}
        </div>
      </div>
    );
  }

  const utilization = Math.round((customer.balance / customer.creditLimit) * 100);

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Account Statement — ${customer.name}`}
        subtitle="Read-only view for informed client conversations"
        action={<Link to="/sales/customers" className="text-sm text-brand-600 hover:underline">← All customers</Link>}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white border rounded-xl"><p className="text-xs text-gray-500">Credit Limit</p><p className="text-lg font-bold">KES {customer.creditLimit.toLocaleString()}</p></div>
        <div className="p-4 bg-white border rounded-xl"><p className="text-xs text-gray-500">Outstanding</p><p className={`text-lg font-bold ${utilization > 90 ? 'text-red-600' : ''}`}>KES {customer.balance.toLocaleString()}</p></div>
        <div className="p-4 bg-white border rounded-xl"><p className="text-xs text-gray-500">Available</p><p className="text-lg font-bold text-green-600">KES {(customer.creditLimit - customer.balance).toLocaleString()}</p></div>
        <div className="p-4 bg-white border rounded-xl"><p className="text-xs text-gray-500">Utilization</p><p className={`text-lg font-bold ${utilization > 90 ? 'text-red-600' : ''}`}>{utilization}%</p></div>
      </div>

      <SectionCard title="Transaction History">
        {transactions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Type</th>
                  <th className="pb-3 font-medium">Ref</th>
                  <th className="pb-3 font-medium">Debit</th>
                  <th className="pb-3 font-medium">Credit</th>
                  <th className="pb-3 font-medium">Balance</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t, i) => (
                  <tr key={i} className="border-b border-gray-50">
                    <td className="py-3">{t.date}</td>
                    <td className="py-3">{t.type}</td>
                    <td className="py-3 font-mono text-xs">{t.ref}</td>
                    <td className="py-3">{t.debit ? `KES ${t.debit.toLocaleString()}` : '—'}</td>
                    <td className="py-3">{t.credit ? `KES ${t.credit.toLocaleString()}` : '—'}</td>
                    <td className="py-3 font-medium">KES {t.balance.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-gray-500 py-8 text-center">No transactions on file for this customer</p>
        )}
      </SectionCard>
    </div>
  );
}
