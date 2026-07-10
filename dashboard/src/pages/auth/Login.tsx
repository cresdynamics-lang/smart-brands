import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROLE_HOME, ROLE_LABELS } from '../../config/navigation';
import type { UserRole } from '../../types';

const ROLES: UserRole[] = ['DIRECTOR', 'CFO', 'SALES_REP', 'SUPPLY_CHAIN', 'LOGISTICS', 'MERCHANDISER', 'HR'];

const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  DIRECTOR: 'Executive command center — KPIs, forecasts, field feed',
  CFO: 'Cash flow, receivables aging, KRA compliance',
  SALES_REP: 'Orders, credit checks, customer accounts',
  SUPPLY_CHAIN: 'Inventory, expiry alerts, purchase orders',
  LOGISTICS: 'Dispatch scheduling, driver assignment, delivery tracking',
  MERCHANDISER: 'Mobile outlet visits — shelf counts, flags',
  HR: 'Employee directory, leave & expense approvals',
};

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role: UserRole) => {
    login(role);
    navigate(ROLE_HOME[role]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-brand-900 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white">Smart Brands</h1>
          <p className="text-gray-300 mt-2">Unified operations platform — select your role to continue</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ROLES.map((role) => (
            <button
              key={role}
              onClick={() => handleLogin(role)}
              className="text-left p-5 bg-white/10 backdrop-blur border border-white/20 rounded-xl hover:bg-white/20 hover:border-brand-500/50 transition-all group"
            >
              <h2 className="text-lg font-semibold text-white group-hover:text-brand-100">{ROLE_LABELS[role]}</h2>
              <p className="text-sm text-gray-400 mt-1 leading-snug">{ROLE_DESCRIPTIONS[role]}</p>
            </button>
          ))}
        </div>

        <p className="text-center text-xs text-gray-500 mt-8">
          Demo mode — each role lands on their dedicated dashboard with role-gated navigation
        </p>
      </div>
    </div>
  );
}
