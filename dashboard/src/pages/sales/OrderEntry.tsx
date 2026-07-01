import React from 'react';
import { ShoppingCart01Icon, PlusSignIcon } from 'hugeicons-react';

export default function OrderEntry() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sales & Orders</h1>
          <p className="text-gray-500 mt-1">Manage customer orders and dispatch queue</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 transition-colors">
          <PlusSignIcon size={20} />
          <span>New Order</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Pending Orders</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">24</h3>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
              <ShoppingCart01Icon size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">In Picking</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">12</h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Dispatched Today</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">156</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Empty State Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h3 className="font-semibold text-gray-800">Recent Orders</h3>
        </div>
        <div className="p-12 text-center text-gray-500 flex flex-col items-center">
          <ShoppingCart01Icon size={48} className="text-gray-300 mb-4" />
          <p>No orders currently in the queue.</p>
        </div>
      </div>
    </div>
  );
}
