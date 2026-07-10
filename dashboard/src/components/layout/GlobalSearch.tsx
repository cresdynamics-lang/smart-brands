import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search01Icon } from 'hugeicons-react';
import { customers, orders, products } from '../../data/mockData';

export default function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const q = query.toLowerCase().trim();
  const results = q.length < 2 ? [] : [
    ...orders.filter((o) => o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q)).map((o) => ({ type: 'Order', label: `${o.id} — ${o.customer}`, path: '/sales/orders' })),
    ...customers.filter((c) => c.name.toLowerCase().includes(q)).map((c) => ({ type: 'Customer', label: c.name, path: '/sales/customers' })),
    ...products.filter((p) => p.sku.toLowerCase().includes(q) || p.name.toLowerCase().includes(q)).map((p) => ({ type: 'SKU', label: `${p.sku} — ${p.name}`, path: '/supply-chain/inventory' })),
  ].slice(0, 8);

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <Search01Icon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="search"
          placeholder="Search orders, customers, SKUs..."
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
        />
      </div>
      {open && results.length > 0 && (
        <div className="absolute top-full mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
          {results.map((r, i) => (
            <Link
              key={`${r.type}-${i}`}
              to={r.path}
              className="flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 text-sm"
            >
              <span className="text-gray-900">{r.label}</span>
              <span className="text-xs text-gray-400">{r.type}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
