import type { ReactNode } from 'react';

interface KpiCardProps {
  label: string;
  value: string;
  icon?: ReactNode;
  variant?: 'default' | 'danger' | 'success' | 'warning';
  subtext?: string;
}

const variants = {
  default: 'border-gray-200 bg-white',
  danger: 'border-red-200 bg-red-50',
  success: 'border-green-200 bg-green-50',
  warning: 'border-amber-200 bg-amber-50',
};

const valueVariants = {
  default: 'text-gray-900',
  danger: 'text-red-700',
  success: 'text-green-700',
  warning: 'text-amber-700',
};

export default function KpiCard({ label, value, icon, variant = 'default', subtext }: KpiCardProps) {
  return (
    <div className={`p-5 rounded-xl border shadow-sm ${variants[variant]}`}>
      <div className="flex justify-between items-start">
        <div>
          <p className={`text-sm font-medium ${variant === 'danger' ? 'text-red-600' : 'text-gray-500'}`}>{label}</p>
          <h3 className={`text-2xl font-bold mt-1 ${valueVariants[variant]}`}>{value}</h3>
          {subtext && <p className="text-xs text-gray-500 mt-1">{subtext}</p>}
        </div>
        {icon && <div className="p-2.5 rounded-lg bg-white/80 text-gray-600">{icon}</div>}
      </div>
    </div>
  );
}
