import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ROLE_HOME } from './config/navigation';
import type { UserRole } from './types';
import MainLayout from './layouts/MainLayout';
import MobileLayout from './layouts/MobileLayout';
import Login from './pages/auth/Login';
import ExecutiveDashboard from './pages/director/ExecutiveDashboard';
import StockLevels from './pages/director/StockLevels';
import FieldIntelligence from './pages/director/FieldIntelligence';
import DirectorAnalytics from './pages/director/DirectorAnalytics';
import DirectorReports from './pages/director/DirectorReports';
import CreditRisk from './pages/director/CreditRisk';
import FinanceDashboard from './pages/cfo/FinanceDashboard';
import CfoAnalytics from './pages/cfo/CfoAnalytics';
import CfoReports from './pages/cfo/CfoReports';
import CreditOverride from './pages/finance/CreditOverride';
import CreditNotes from './pages/finance/CreditNotes';
import BankReconciliation from './pages/finance/BankReconciliation';
import ExpenseApprovals from './pages/finance/ExpenseApprovals';
import PayrollDisbursement from './pages/finance/PayrollDisbursement';
import OrderEntry from './pages/sales/OrderEntry';
import NewOrder from './pages/sales/NewOrder';
import CustomerAccounts from './pages/sales/CustomerAccounts';
import CustomerStatement from './pages/sales/CustomerStatement';
import CommissionTracking from './pages/sales/CommissionTracking';
import SalesAnalytics from './pages/sales/SalesAnalytics';
import SalesReports from './pages/sales/SalesReports';
import InventoryDashboard from './pages/supply-chain/InventoryDashboard';
import SupplyChainAnalytics from './pages/supply-chain/SupplyChainAnalytics';
import SupplyChainReports from './pages/supply-chain/SupplyChainReports';
import DeliverySchedule from './pages/logistics/DeliverySchedule';
import LogisticsAnalytics from './pages/logistics/LogisticsAnalytics';
import LogisticsReports from './pages/logistics/LogisticsReports';
import MyOutlets from './pages/merchandiser/MyOutlets';
import OutletVisit from './pages/merchandiser/OutletVisit';
import EmployeeDirectory from './pages/hr/EmployeeDirectory';
import Payroll from './pages/hr/Payroll';
import ExpenseClaims from './pages/hr/ExpenseClaims';
import LeaveManagement from './pages/hr/LeaveManagement';
import StatutoryCompliance from './pages/hr/StatutoryCompliance';
import HrAnalytics from './pages/hr/HrAnalytics';
import HrReports from './pages/hr/HrReports';
import NotificationsPage from './pages/shared/Notifications';

function ProtectedRoute({ allowedRoles, children }: { allowedRoles: UserRole[]; children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(user.role)) return <Navigate to={ROLE_HOME[user.role]} replace />;
  return <>{children}</>;
}

function AuthGate({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function RoleRedirect() {
  const { user, homePath } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={homePath} replace />;
}

const ALL_DESKTOP_ROLES: UserRole[] = ['DIRECTOR', 'CFO', 'SALES_REP', 'SUPPLY_CHAIN', 'LOGISTICS', 'HR'];
const CFO_ONLY: UserRole[] = ['CFO'];
const HR_ONLY: UserRole[] = ['HR'];
const SALES_ONLY: UserRole[] = ['SALES_REP'];
const DIRECTOR_ONLY: UserRole[] = ['DIRECTOR'];
const FINANCE_VIEW: UserRole[] = ['DIRECTOR', 'CFO'];

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<RoleRedirect />} />

      <Route element={<AuthGate><MobileLayout /></AuthGate>}>
        <Route path="/merchandiser/outlets" element={<ProtectedRoute allowedRoles={['MERCHANDISER']}><MyOutlets /></ProtectedRoute>} />
        <Route path="/merchandiser/outlets/:outletId" element={<ProtectedRoute allowedRoles={['MERCHANDISER']}><OutletVisit /></ProtectedRoute>} />
      </Route>

      <Route element={<AuthGate><MainLayout /></AuthGate>}>
        {/* Director — executive scope only */}
        <Route path="/director/overview" element={<ProtectedRoute allowedRoles={DIRECTOR_ONLY}><ExecutiveDashboard /></ProtectedRoute>} />
        <Route path="/director/analytics" element={<ProtectedRoute allowedRoles={DIRECTOR_ONLY}><DirectorAnalytics /></ProtectedRoute>} />
        <Route path="/director/reports" element={<ProtectedRoute allowedRoles={DIRECTOR_ONLY}><DirectorReports /></ProtectedRoute>} />
        <Route path="/director/stock" element={<ProtectedRoute allowedRoles={DIRECTOR_ONLY}><StockLevels /></ProtectedRoute>} />
        <Route path="/director/field" element={<ProtectedRoute allowedRoles={DIRECTOR_ONLY}><FieldIntelligence /></ProtectedRoute>} />
        <Route path="/director/credit-risk" element={<ProtectedRoute allowedRoles={FINANCE_VIEW}><CreditRisk /></ProtectedRoute>} />
        <Route path="/director/forecasts" element={<Navigate to="/director/analytics" replace />} />

        {/* CFO */}
        <Route path="/finance/dashboard" element={<ProtectedRoute allowedRoles={CFO_ONLY}><FinanceDashboard /></ProtectedRoute>} />
        <Route path="/finance/analytics" element={<ProtectedRoute allowedRoles={CFO_ONLY}><CfoAnalytics /></ProtectedRoute>} />
        <Route path="/finance/reports" element={<ProtectedRoute allowedRoles={CFO_ONLY}><CfoReports /></ProtectedRoute>} />
        <Route path="/finance/credit-override" element={<ProtectedRoute allowedRoles={CFO_ONLY}><CreditOverride /></ProtectedRoute>} />
        <Route path="/finance/credit-notes" element={<ProtectedRoute allowedRoles={CFO_ONLY}><CreditNotes /></ProtectedRoute>} />
        <Route path="/finance/reconciliation" element={<ProtectedRoute allowedRoles={CFO_ONLY}><BankReconciliation /></ProtectedRoute>} />
        <Route path="/finance/expenses" element={<ProtectedRoute allowedRoles={CFO_ONLY}><ExpenseApprovals /></ProtectedRoute>} />
        <Route path="/finance/payroll" element={<ProtectedRoute allowedRoles={CFO_ONLY}><PayrollDisbursement /></ProtectedRoute>} />

        {/* Sales */}
        <Route path="/sales/orders" element={<ProtectedRoute allowedRoles={SALES_ONLY}><OrderEntry /></ProtectedRoute>} />
        <Route path="/sales/new-order" element={<ProtectedRoute allowedRoles={SALES_ONLY}><NewOrder /></ProtectedRoute>} />
        <Route path="/sales/customers" element={<ProtectedRoute allowedRoles={SALES_ONLY}><CustomerAccounts /></ProtectedRoute>} />
        <Route path="/sales/customers/:customerId/statement" element={<ProtectedRoute allowedRoles={SALES_ONLY}><CustomerStatement /></ProtectedRoute>} />
        <Route path="/sales/commission" element={<ProtectedRoute allowedRoles={SALES_ONLY}><CommissionTracking /></ProtectedRoute>} />
        <Route path="/sales/analytics" element={<ProtectedRoute allowedRoles={SALES_ONLY}><SalesAnalytics /></ProtectedRoute>} />
        <Route path="/sales/reports" element={<ProtectedRoute allowedRoles={SALES_ONLY}><SalesReports /></ProtectedRoute>} />

        {/* Supply Chain */}
        <Route path="/supply-chain/inventory" element={<ProtectedRoute allowedRoles={['SUPPLY_CHAIN']}><InventoryDashboard /></ProtectedRoute>} />
        <Route path="/supply-chain/analytics" element={<ProtectedRoute allowedRoles={['SUPPLY_CHAIN']}><SupplyChainAnalytics /></ProtectedRoute>} />
        <Route path="/supply-chain/reports" element={<ProtectedRoute allowedRoles={['SUPPLY_CHAIN']}><SupplyChainReports /></ProtectedRoute>} />

        {/* Logistics */}
        <Route path="/logistics/dispatch" element={<ProtectedRoute allowedRoles={['LOGISTICS']}><DeliverySchedule /></ProtectedRoute>} />
        <Route path="/logistics/analytics" element={<ProtectedRoute allowedRoles={['LOGISTICS']}><LogisticsAnalytics /></ProtectedRoute>} />
        <Route path="/logistics/reports" element={<ProtectedRoute allowedRoles={['LOGISTICS']}><LogisticsReports /></ProtectedRoute>} />

        {/* HR */}
        <Route path="/hr/directory" element={<ProtectedRoute allowedRoles={HR_ONLY}><EmployeeDirectory /></ProtectedRoute>} />
        <Route path="/hr/payroll" element={<ProtectedRoute allowedRoles={HR_ONLY}><Payroll /></ProtectedRoute>} />
        <Route path="/hr/expenses" element={<ProtectedRoute allowedRoles={HR_ONLY}><ExpenseClaims /></ProtectedRoute>} />
        <Route path="/hr/leave" element={<ProtectedRoute allowedRoles={HR_ONLY}><LeaveManagement /></ProtectedRoute>} />
        <Route path="/hr/compliance" element={<ProtectedRoute allowedRoles={HR_ONLY}><StatutoryCompliance /></ProtectedRoute>} />
        <Route path="/hr/analytics" element={<ProtectedRoute allowedRoles={HR_ONLY}><HrAnalytics /></ProtectedRoute>} />
        <Route path="/hr/reports" element={<ProtectedRoute allowedRoles={HR_ONLY}><HrReports /></ProtectedRoute>} />

        {/* Cross-cutting */}
        <Route path="/notifications" element={<ProtectedRoute allowedRoles={ALL_DESKTOP_ROLES}><NotificationsPage /></ProtectedRoute>} />

        <Route path="/finance/cashflow" element={<Navigate to="/finance/dashboard" replace />} />
      </Route>

      <Route path="*" element={<RoleRedirect />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
