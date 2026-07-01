import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import OrderEntry from './pages/sales/OrderEntry';
import CashFlow from './pages/finance/CashFlow';

// Placeholder Auth Context & Protected Route
// In a real app, this reads the JWT token
const useAuth = () => ({ user: { role: 'DIRECTOR' } });

const ProtectedRoute = ({ allowedRoles, children }: { allowedRoles: string[], children: React.ReactNode }) => {
  const { user } = useAuth();
  
  if (!user) return <Navigate to="/login" />;
  if (!allowedRoles.includes(user.role)) return <div>Access Denied</div>;
  
  return <>{children}</>;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<div>Login Page (Coming Soon)</div>} />

        <Route element={<MainLayout />}>
          {/* Default Route */}
          <Route path="/" element={<Navigate to="/sales/orders" replace />} />

          {/* Sales Dashboard */}
          <Route 
            path="/sales/orders" 
            element={
              <ProtectedRoute allowedRoles={['DIRECTOR', 'SALES_REP']}>
                <OrderEntry />
              </ProtectedRoute>
            } 
          />

          {/* Finance Dashboard */}
          <Route 
            path="/finance/cashflow" 
            element={
              <ProtectedRoute allowedRoles={['DIRECTOR', 'CFO']}>
                <CashFlow />
              </ProtectedRoute>
            } 
          />

          {/* Other empty routes for future dashboards */}
          <Route path="/director/overview" element={<div>Director Overview (Empty)</div>} />
          <Route path="/logistics/dispatch" element={<div>Logistics Dashboard (Empty)</div>} />
          <Route path="/hr/overview" element={<div>HR Dashboard (Empty)</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
