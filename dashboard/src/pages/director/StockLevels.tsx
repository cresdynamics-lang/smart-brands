import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import { inventory } from '../../data/mockData';

function expiryColor(days: number) {
  if (days <= 14) return 'text-red-600 bg-red-50';
  if (days <= 30) return 'text-amber-600 bg-amber-50';
  return 'text-green-600 bg-green-50';
}

export default function StockLevels() {
  return (
    <div className="space-y-6">
      <PageHeader title="Stock Levels" subtitle="By SKU and warehouse — FIFO tracked" />
      <SectionCard title="Inventory by SKU / Warehouse">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">SKU</th>
                <th className="pb-3 font-medium">Product</th>
                <th className="pb-3 font-medium">Warehouse</th>
                <th className="pb-3 font-medium">Qty</th>
                <th className="pb-3 font-medium">Batch</th>
                <th className="pb-3 font-medium">Expiry</th>
                <th className="pb-3 font-medium">Days Left</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => (
                <tr key={`${item.sku}-${item.warehouse}`} className="border-b border-gray-50">
                  <td className="py-3 font-mono text-xs">{item.sku}</td>
                  <td className="py-3 font-medium">{item.name}</td>
                  <td className="py-3 text-gray-600">{item.warehouse}</td>
                  <td className="py-3">{item.qty.toLocaleString()}</td>
                  <td className="py-3 text-gray-600">{item.batch}</td>
                  <td className="py-3 text-gray-600">{item.expiry}</td>
                  <td className="py-3">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${expiryColor(item.daysToExpiry)}`}>
                      {item.daysToExpiry}d
                    </span>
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
