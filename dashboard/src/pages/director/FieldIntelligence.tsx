import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import { outlets, fieldUpdates } from '../../data/mockData';

function healthColor(score: number) {
  if (score >= 80) return 'bg-green-500';
  if (score >= 60) return 'bg-amber-500';
  return 'bg-red-500';
}

export default function FieldIntelligence() {
  return (
    <div className="space-y-6">
      <PageHeader title="Field Intelligence" subtitle="Outlet health scores and merchandiser activity" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Outlet Health Scores">
          <div className="space-y-4">
            {outlets.map((o) => (
              <div key={o.id} className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900">{o.name}</span>
                    <span className="text-sm font-bold text-gray-700">{o.health}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${healthColor(o.health)}`} style={{ width: `${o.health}%` }} />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{o.region} · Last visit: {o.lastVisit}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Recent Field Updates">
          <div className="space-y-3">
            {fieldUpdates.map((u, i) => (
              <div key={i} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between">
                  <p className="text-sm font-medium">{u.outlet}</p>
                  <span className="text-xs text-gray-500">{u.time}</span>
                </div>
                <p className="text-xs text-gray-600 mt-1">{u.merchandiser} flagged: <strong>{u.flag}</strong></p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
