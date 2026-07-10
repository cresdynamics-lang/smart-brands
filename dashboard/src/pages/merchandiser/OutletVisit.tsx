import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MobileBack } from '../../layouts/MobileLayout';
import { outlets, products, visitHistory } from '../../data/mockData';
import { CheckmarkCircle01Icon, Camera01Icon } from 'hugeicons-react';

export default function OutletVisit() {
  const { outletId } = useParams();
  const navigate = useNavigate();
  const outlet = outlets.find((o) => o.id === outletId);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [sold, setSold] = useState<Record<string, number>>({});
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!outlet) return <p className="text-gray-500">Outlet not found</p>;

  const adjust = (sku: string, field: 'counts' | 'sold', delta: number) => {
    const setter = field === 'counts' ? setCounts : setSold;
    setter((prev) => ({ ...prev, [sku]: Math.max(0, (prev[sku] ?? 0) + delta) }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => navigate('/merchandiser/outlets'), 1500);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <CheckmarkCircle01Icon size={64} className="text-green-500 mb-4" />
        <h2 className="text-xl font-bold text-gray-900">Visit Submitted</h2>
        <p className="text-sm text-gray-500 mt-2">GPS geotagged · {new Date().toLocaleString()}</p>
      </div>
    );
  }

  return (
    <div className="space-y-5 pb-8">
      <MobileBack to="/merchandiser/outlets" label="My Outlets" />
      <h1 className="text-2xl font-bold text-gray-900">{outlet.name}</h1>
      <p className="text-sm text-gray-500">Quick tap counters — minimal typing required</p>

      <div className="space-y-4">
        {products.slice(0, 4).map((p) => (
          <div key={p.sku} className="bg-white border border-gray-200 rounded-2xl p-4">
            <p className="font-semibold text-gray-900">{p.name}</p>
            <p className="text-xs text-gray-500 mb-3">{p.sku}</p>

            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">On shelf</span>
              <div className="flex items-center gap-3">
                <button onClick={() => adjust(p.sku, 'counts', -1)} className="w-12 h-12 bg-gray-100 rounded-xl text-xl font-bold active:bg-gray-200">−</button>
                <span className="w-8 text-center text-lg font-bold">{counts[p.sku] ?? 0}</span>
                <button onClick={() => adjust(p.sku, 'counts', 1)} className="w-12 h-12 bg-brand-100 text-brand-700 rounded-xl text-xl font-bold active:bg-brand-200">+</button>
              </div>
            </div>

            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">Sold since last visit</span>
              <div className="flex items-center gap-3">
                <button onClick={() => adjust(p.sku, 'sold', -1)} className="w-10 h-10 bg-gray-100 rounded-lg text-lg font-bold">−</button>
                <span className="w-6 text-center font-medium">{sold[p.sku] ?? 0}</span>
                <button onClick={() => adjust(p.sku, 'sold', 1)} className="w-10 h-10 bg-gray-100 rounded-lg text-lg font-bold">+</button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={flags[p.sku] ?? false}
                onChange={() => setFlags((prev) => ({ ...prev, [p.sku]: !prev[p.sku] }))}
                className="w-5 h-5 rounded"
              />
              <span className="text-red-600 font-medium">Damaged / Expired</span>
              <Camera01Icon size={18} className="text-gray-400 ml-auto" />
            </label>
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        className="w-full py-5 bg-brand-600 hover:bg-brand-700 text-white text-lg font-bold rounded-2xl active:scale-[0.98] transition-transform sticky bottom-4 shadow-lg"
      >
        Submit Visit
      </button>

      <div className="mt-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Visit History</h3>
        <div className="space-y-2">
          {visitHistory.map((v) => (
            <div key={v.date} className="p-3 bg-white border border-gray-100 rounded-xl text-sm">
              <p className="font-medium text-gray-900">{v.date}</p>
              <p className="text-gray-500 mt-0.5">{v.notes}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
