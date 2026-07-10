import RoleReportsPage from '../../components/ui/RoleReportsPage';
import { roleReports } from '../../data/mockData';

export default function SupplyChainReports() {
  return (
    <RoleReportsPage
      title="Inventory Reports"
      subtitle="Stock status, expiry alerts, and purchase order tracking"
      reports={roleReports.supplyChain}
    />
  );
}
