import RoleReportsPage from '../../components/ui/RoleReportsPage';
import { roleReports } from '../../data/mockData';

export default function CfoReports() {
  return (
    <RoleReportsPage
      title="Finance Reports"
      subtitle="Cash flow, receivables, margins, and compliance exports"
      reports={roleReports.cfo}
    />
  );
}
