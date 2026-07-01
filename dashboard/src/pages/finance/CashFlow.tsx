import React from 'react';
import { ChartHistogramIcon, DollarCircleIcon, Alert01Icon } from 'hugeicons-react';

export default function CashFlow() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Finance Dashboard</h1>
          <p className="text-gray-500 mt-1">Real-time cash flow and receivables tracking</p>
        </div>
        <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          Last Updated: Just now
        </div>
      </div>

      {/* Finance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Total Receivables</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">KES 4.2M</h3>
            </div>
            <div className="p-3 bg-green-50 text-green-600 rounded-lg">
              <DollarCircleIcon size={24} />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl border border-red-200 bg-red-50 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-red-600">Overdue (&gt;60 Days)</p>
              <h3 className="text-3xl font-bold text-red-700 mt-2">KES 850K</h3>
            </div>
            <div className="p-3 bg-red-100 text-red-600 rounded-lg">
              <Alert01Icon size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500">Invoices Generated Today</p>
              <h3 className="text-3xl font-bold text-gray-900 mt-2">45</h3>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
              <ChartHistogramIcon size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* AR Aging Summary */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h3 className="font-semibold text-gray-800">Accounts Receivable Aging</h3>
        </div>
        <div className="p-6">
          <div className="h-64 flex items-end space-x-8 px-8 border-b border-gray-200 pb-4">
            {/* Simple CSS Bar Chart Mockup */}
            <div className="flex flex-col items-center w-1/4">
              <div className="w-full bg-green-400 rounded-t-sm" style={{ height: '80%' }}></div>
              <span className="mt-2 text-sm text-gray-600">0-30 Days</span>
            </div>
            <div className="flex flex-col items-center w-1/4">
              <div className="w-full bg-yellow-400 rounded-t-sm" style={{ height: '40%' }}></div>
              <span className="mt-2 text-sm text-gray-600">31-60 Days</span>
            </div>
            <div className="flex flex-col items-center w-1/4">
              <div className="w-full bg-orange-400 rounded-t-sm" style={{ height: '20%' }}></div>
              <span className="mt-2 text-sm text-gray-600">61-90 Days</span>
            </div>
            <div className="flex flex-col items-center w-1/4">
              <div className="w-full bg-red-500 rounded-t-sm" style={{ height: '10%' }}></div>
              <span className="mt-2 text-sm text-gray-600">90+ Days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
