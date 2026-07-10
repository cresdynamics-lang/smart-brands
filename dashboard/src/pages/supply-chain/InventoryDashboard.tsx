import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import AlertBanner from '../../components/ui/AlertBanner';
import DashboardNotifications from '../../components/ui/DashboardNotifications';
import { inventory, purchaseOrders, suppliers } from '../../data/mockData';

function expiryColor(days: number) {
  if (days <= 14) return 'text-red-600 bg-red-50';
  if (days <= 30) return 'text-amber-600 bg-amber-50';
  return 'text-green-600 bg-green-50';
}

export default function InventoryDashboard() {
  const belowReorder = inventory.filter((i) => i.qty < i.reorderThreshold).length;
  const expiringSoon = inventory.filter((i) => i.daysToExpiry <= 14).length;

  return (
    <div className="space-y-6">
      <PageHeader title="Inventory Dashboard" subtitle="FIFO logic, reorder alerts, expiry flags" badge="Layer 1" />

      <div className="space-y-3">
        <AlertBanner message={`${belowReorder} products below reorder threshold`} variant="warning" />
        <AlertBanner message={`${expiringSoon} batches expiring within 14 days with low sell-through`} variant="danger" />
      </div>

      <DashboardNotifications role="SUPPLY_CHAIN" />

      <SectionCard title="Stock Table">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">SKU</th>
                <th className="pb-3 font-medium">Product</th>
                <th className="pb-3 font-medium">Qty</th>
                <th className="pb-3 font-medium">Batch</th>
                <th className="pb-3 font-medium">Expiry</th>
                <th className="pb-3 font-medium">Days to Expiry</th>
                <th className="pb-3 font-medium">Reorder</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => (
                <tr key={item.sku} className="border-b border-gray-50">
                  <td className="py-3 font-mono text-xs">{item.sku}</td>
                  <td className="py-3 font-medium">{item.name}</td>
                  <td className={`py-3 font-medium ${item.qty < item.reorderThreshold ? 'text-red-600' : ''}`}>{item.qty.toLocaleString()}</td>
                  <td className="py-3 text-gray-600">{item.batch}</td>
                  <td className="py-3 text-gray-600">{item.expiry}</td>
                  <td className="py-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${expiryColor(item.daysToExpiry)}`}>{item.daysToExpiry}d</span>
                  </td>
                  <td className="py-3">
                    {item.qty < item.reorderThreshold ? (
                      <span className="text-xs font-medium text-red-600">Below threshold</span>
                    ) : (
                      <span className="text-xs text-green-600">OK</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Purchase Orders" action={<button className="text-xs font-medium text-brand-600 hover:underline">+ Create PO</button>}>
          <div className="space-y-3">
            {purchaseOrders.map((po) => (
              <div key={po.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">{po.id} — {po.supplier}</p>
                  <p className="text-xs text-gray-500">{po.items} items · ETA {po.eta}</p>
                </div>
                <span className="text-xs font-medium px-2 py-1 bg-blue-100 text-blue-700 rounded-full">{po.status}</span>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Supplier Performance">
          <div className="space-y-3">
            {suppliers.map((s) => (
              <div key={s.name} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium">{s.name}</p>
                  <p className="text-xs text-gray-500">On-time delivery: {s.onTime}%</p>
                </div>
                {s.qualityFlags > 0 ? (
                  <span className="text-xs font-medium text-red-600">{s.qualityFlags} quality flags</span>
                ) : (
                  <span className="text-xs text-green-600">No flags</span>
                )}
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
