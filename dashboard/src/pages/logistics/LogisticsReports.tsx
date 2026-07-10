import RoleReportsPage from '../../components/ui/RoleReportsPage';
import { roleReports } from '../../data/mockData';

export default function LogisticsReports() {
  return (
    <RoleReportsPage
      title="Logistics Reports"
      subtitle="Dispatch schedules and route performance"
      reports={roleReports.logistics}
    />
  );
}
