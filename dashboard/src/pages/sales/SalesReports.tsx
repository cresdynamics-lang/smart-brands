import RoleReportsPage from '../../components/ui/RoleReportsPage';
import { roleReports } from '../../data/mockData';

export default function SalesReports() {
  return (
    <RoleReportsPage
      title="Sales Reports"
      subtitle="Orders, customer accounts, and commission reporting"
      reports={roleReports.sales}
    />
  );
}
