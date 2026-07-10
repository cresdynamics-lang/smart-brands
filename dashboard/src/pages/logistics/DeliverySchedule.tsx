import { useState } from 'react';
import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import StatusPill from '../../components/ui/StatusPill';
import KpiCard from '../../components/ui/KpiCard';
import DashboardNotifications from '../../components/ui/DashboardNotifications';
import { dispatches, drivers, vehicles, distribution } from '../../data/mockData';

export default function DeliverySchedule() {
  const [assignments, setAssignments] = useState(
    Object.fromEntries(dispatches.map((d) => [d.id, { driver: d.driver, vehicle: d.vehicle }]))
  );

  const updateAssignment = (id: string, field: 'driver' | 'vehicle', value: string) => {
    setAssignments((prev) => ({
      ...prev,
      [id]: { ...prev[id], [field]: value },
    }));
  };

  const todayDispatches = dispatches;

  return (
    <div className="space-y-6">
      <PageHeader title="Delivery Schedule" subtitle="Today's dispatches — assign driver and vehicle" badge="Layer 1" />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KpiCard label="Today's Dispatches" value={String(todayDispatches.length)} />
        <KpiCard label="In Transit" value={String(todayDispatches.filter((d) => d.status === 'In Transit').length)} />
        <KpiCard label="Delivered" value={String(todayDispatches.filter((d) => d.status === 'Delivered').length)} />
        <KpiCard label="Pending Assignment" value={String(todayDispatches.filter((d) => d.status === 'Pending Assignment').length)} variant="warning" />
      </div>

      <DashboardNotifications role="LOGISTICS" />

      <SectionCard title="Today's Dispatches">
        <div className="space-y-4">
          {todayDispatches.map((d) => (
            <div key={d.id} className="p-4 border border-gray-200 rounded-xl">
              <div className="flex flex-wrap justify-between items-start gap-3 mb-3">
                <div>
                  <p className="font-semibold text-gray-900">{d.id} — {d.destination}</p>
                  <p className="text-sm text-gray-500">{d.customer} · {d.items} items</p>
                </div>
                <StatusPill status={d.status} />
              </div>

              {d.status === 'Pending Assignment' || d.status === 'Assigned' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <select
                    value={assignments[d.id]?.driver ?? ''}
                    onChange={(e) => updateAssignment(d.id, 'driver', e.target.value)}
                    className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="">Assign driver...</option>
                    {drivers.filter((dr) => dr !== 'Unassigned').map((dr) => (
                      <option key={dr} value={dr}>{dr}</option>
                    ))}
                  </select>
                  <select
                    value={assignments[d.id]?.vehicle ?? ''}
                    onChange={(e) => updateAssignment(d.id, 'vehicle', e.target.value)}
                    className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="">Assign vehicle...</option>
                    {vehicles.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
              ) : d.status === 'In Transit' ? (
                <button className="mt-2 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700">
                  Mark Delivered
                </button>
              ) : null}
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Returns / Damaged Goods">
          <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm">
              <option>Select dispatch...</option>
              {dispatches.map((d) => <option key={d.id} value={d.id}>{d.id}</option>)}
            </select>
            <select className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm">
              <option>Reason: Damaged</option>
              <option>Reason: Expired</option>
              <option>Reason: Customer Return</option>
            </select>
            <input type="number" placeholder="Quantity" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
            <button className="w-full py-2.5 bg-gray-800 text-white text-sm font-medium rounded-lg hover:bg-gray-900">
              Log Return → Auto-flow to Inventory
            </button>
          </form>
        </SectionCard>

        <SectionCard title="Performance by Route / Driver">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="pb-3 font-medium">Region</th>
                  <th className="pb-3 font-medium">Driver</th>
                  <th className="pb-3 font-medium">Deliveries</th>
                  <th className="pb-3 font-medium">On-Time</th>
                </tr>
              </thead>
              <tbody>
                {distribution.map((d) => (
                  <tr key={d.region} className="border-b border-gray-50">
                    <td className="py-3">{d.region}</td>
                    <td className="py-3">{d.driver}</td>
                    <td className="py-3">{d.deliveries}</td>
                    <td className="py-3 font-medium text-green-600">{d.onTime}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
