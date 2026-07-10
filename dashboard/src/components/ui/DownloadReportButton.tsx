import { Download01Icon } from 'hugeicons-react';
import { downloadReport } from '../../utils/notifications';

interface ReportItem {
  id: string;
  title: string;
  description: string;
  period: string;
  status: string;
  rows: string[][];
}

export default function DownloadReportButton({ report }: { report: ReportItem }) {
  const handleDownload = () => {
    downloadReport(`${report.id}-${report.period.replace(/\s/g, '-')}.csv`, report.rows);
  };

  return (
    <button
      onClick={handleDownload}
      className="inline-flex items-center gap-2 px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium rounded-lg transition-colors"
    >
      <Download01Icon size={16} />
      Download Report
    </button>
  );
}

export type { ReportItem };
