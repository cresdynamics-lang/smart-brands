import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import AlertBanner from '../../components/ui/AlertBanner';
import { customers, products } from '../../data/mockData';

export default function NewOrder() {
  const navigate = useNavigate();
  const [customerId, setCustomerId] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<Record<string, number>>({});

  const customer = customers.find((c) => c.id === customerId);
  const orderTotal = Object.entries(selectedProducts).reduce((sum, [sku, qty]) => {
    const p = products.find((pr) => pr.sku === sku);
    return sum + (p?.price ?? 0) * qty;
  }, 0);

  const newBalance = customer ? customer.balance + orderTotal : 0;
  const overLimit = customer ? newBalance > customer.creditLimit : false;
  const overBy = customer ? Math.max(0, newBalance - customer.creditLimit) : 0;
  const nearLimit = customer ? customer.balance / customer.creditLimit >= 0.9 : false;

  const toggleProduct = (sku: string) => {
    setSelectedProducts((prev) => {
      const next = { ...prev };
      if (next[sku]) delete next[sku];
      else next[sku] = 1;
      return next;
    });
  };

  const handleSubmit = () => {
    if (!overLimit && customer) navigate('/sales/orders');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader title="New Order" subtitle="Real-time credit limit check on submit" />

      <SectionCard title="1. Select Customer">
        <select
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30"
        >
          <option value="">Choose a customer...</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        {customer && (
          <div className={`mt-4 p-4 rounded-lg border ${nearLimit ? 'border-amber-200 bg-amber-50' : 'border-gray-200 bg-gray-50'}`}>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Credit Limit</span>
                <p className="font-semibold">KES {customer.creditLimit.toLocaleString()}</p>
              </div>
              <div>
                <span className="text-gray-500">Current Balance</span>
                <p className={`font-semibold ${nearLimit ? 'text-amber-700' : ''}`}>KES {customer.balance.toLocaleString()}</p>
              </div>
              <div>
                <span className="text-gray-500">Available Credit</span>
                <p className="font-semibold text-green-600">KES {(customer.creditLimit - customer.balance).toLocaleString()}</p>
              </div>
              <div>
                <span className="text-gray-500">Utilization</span>
                <p className={`font-semibold ${nearLimit ? 'text-amber-700' : ''}`}>{Math.round((customer.balance / customer.creditLimit) * 100)}%</p>
              </div>
            </div>
            {nearLimit && !overLimit && (
              <p className="text-xs text-amber-700 mt-3 font-medium">⚠ Customer is near credit limit</p>
            )}
          </div>
        )}
      </SectionCard>

      <SectionCard title="2. Add Products">
        <div className="space-y-2">
          {products.map((p) => (
            <label
              key={p.sku}
              className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-colors ${
                selectedProducts[p.sku] ? 'border-brand-500 bg-brand-50' : 'border-gray-200 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <input type="checkbox" checked={!!selectedProducts[p.sku]} onChange={() => toggleProduct(p.sku)} className="rounded" />
                <div>
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-gray-500">{p.sku} · KES {p.price} · Stock: {p.stock.toLocaleString()}</p>
                </div>
              </div>
              {selectedProducts[p.sku] && (
                <input
                  type="number"
                  min={1}
                  value={selectedProducts[p.sku]}
                  onChange={(e) => setSelectedProducts((prev) => ({ ...prev, [p.sku]: Number(e.target.value) }))}
                  className="w-20 border border-gray-200 rounded px-2 py-1 text-sm text-center"
                  onClick={(e) => e.stopPropagation()}
                />
              )}
            </label>
          ))}
        </div>
      </SectionCard>

      {customer && orderTotal > 0 && (
        <div className="p-4 bg-white border border-gray-200 rounded-xl">
          <div className="flex justify-between text-sm">
            <span>Order Total</span>
            <span className="font-bold">KES {orderTotal.toLocaleString()}</span>
          </div>
        </div>
      )}

      {overLimit && customer && (
        <AlertBanner message={`This order exceeds ${customer.name}'s credit limit by KES ${overBy.toLocaleString()}. Finance approval required.`} />
      )}

      <div className="flex gap-3">
        <button
          onClick={handleSubmit}
          disabled={!customer || orderTotal === 0 || overLimit}
          className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors"
        >
          {overLimit ? 'Blocked — Finance Approval Required' : 'Submit Order → Dispatch'}
        </button>
        <button onClick={() => navigate('/sales/orders')} className="px-6 py-3 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
          Cancel
        </button>
      </div>
    </div>
  );
}
