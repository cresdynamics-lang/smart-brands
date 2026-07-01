import { Outlet, Link } from 'react-router-dom';
import { Settings01Icon, ChartHistogramIcon, ShoppingCart01Icon, Truck01Icon } from 'hugeicons-react';

export default function MainLayout() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-900">Smart Brands</h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          <Link to="/sales/orders" className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
            <ShoppingCart01Icon size={20} />
            <span>Sales & Orders</span>
          </Link>
          <Link to="/finance/cashflow" className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
            <ChartHistogramIcon size={20} />
            <span>Finance</span>
          </Link>
          <Link to="/logistics/dispatch" className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
            <Truck01Icon size={20} />
            <span>Logistics</span>
          </Link>
        </nav>
        
        <div className="p-4 border-t border-gray-200">
          <button className="flex items-center space-x-3 text-gray-600 hover:text-gray-900 w-full px-3 py-2">
            <Settings01Icon size={20} />
            <span>Settings</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center px-8">
          <h2 className="text-lg font-semibold text-gray-700">Dashboard</h2>
        </header>
        
        <div className="p-8">
          <Outlet /> {/* This renders the nested route (e.g. OrderEntry or CashFlow) */}
        </div>
      </main>
    </div>
  );
}
