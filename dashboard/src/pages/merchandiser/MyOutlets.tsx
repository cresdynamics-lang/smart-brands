import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import { outlets } from '../../data/mockData';
import { Location01Icon, ArrowRight01Icon } from 'hugeicons-react';

function healthColor(score: number) {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-amber-600';
  return 'text-red-600';
}

export default function MyOutlets() {
  return (
    <div className="space-y-4">
      <PageHeader title="My Outlets" subtitle="Tap an outlet to start your visit" />

      <div className="space-y-3">
        {outlets.map((o) => (
          <Link
            key={o.id}
            to={`/merchandiser/outlets/${o.id}`}
            className="flex items-center justify-between p-5 bg-white border border-gray-200 rounded-2xl active:bg-gray-50 transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-brand-50 text-brand-600 rounded-xl">
                <Location01Icon size={24} />
              </div>
              <div>
                <p className="text-lg font-semibold text-gray-900">{o.name}</p>
                <p className="text-sm text-gray-500">{o.region} · Last visit: {o.lastVisit}</p>
                <p className={`text-sm font-medium mt-1 ${healthColor(o.health)}`}>Health: {o.health}%</p>
              </div>
            </div>
            <ArrowRight01Icon size={22} className="text-gray-400" />
          </Link>
        ))}
      </div>
    </div>
  );
}
