import RoleReportsPage from '../../components/ui/RoleReportsPage';
import { roleReports } from '../../data/mockData';

export default function HrReports() {
  return (
    <RoleReportsPage
      title="HR Reports"
      subtitle="Payroll, leave, and statutory compliance exports"
      reports={roleReports.hr}
    />
  );
}
