import { Alert01Icon } from 'hugeicons-react';

export default function AlertBanner({ message, variant = 'danger' }: { message: string; variant?: 'danger' | 'warning' | 'info' }) {
  const styles = {
    danger: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-lg border ${styles[variant]}`}>
      <Alert01Icon size={20} />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}
