import { Outlet, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft01Icon, Logout01Icon } from 'hugeicons-react';
import { useAuth } from '../context/AuthContext';

export default function MobileLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-lg mx-auto">
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="text-lg font-bold text-gray-900">Smart Brands</h1>
          <p className="text-xs text-gray-500">Field Visit — {user.name}</p>
        </div>
        <button onClick={handleLogout} className="p-2 text-gray-500 hover:text-red-600">
          <Logout01Icon size={20} />
        </button>
      </header>
      <div className="flex-1 p-4">
        <Outlet />
      </div>
    </div>
  );
}

export function MobileBack({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="inline-flex items-center gap-1 text-sm text-brand-600 font-medium mb-4">
      <ArrowLeft01Icon size={18} />
      {label}
    </Link>
  );
}
