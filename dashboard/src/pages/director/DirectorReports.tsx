import RoleReportsPage from '../../components/ui/RoleReportsPage';
import { roleReports } from '../../data/mockData';

export default function DirectorReports() {
  return (
    <RoleReportsPage
      title="Executive Reports"
      subtitle="Strategic performance summaries — download for board meetings"
      reports={roleReports.director}
    />
  );
}
