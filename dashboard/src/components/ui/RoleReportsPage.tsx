import PageHeader from '../../components/ui/PageHeader';
import SectionCard from '../../components/ui/SectionCard';
import DownloadReportButton, { type ReportItem } from '../../components/ui/DownloadReportButton';

export default function RoleReportsPage({
  title,
  subtitle,
  reports,
}: {
  title: string;
  subtitle: string;
  reports: ReportItem[];
}) {
  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle={subtitle} badge="Reports" />

      <div className="space-y-4">
        {reports.map((report) => (
          <SectionCard key={report.id} title={report.title}>
            <div className="flex flex-wrap justify-between items-start gap-4">
              <div>
                <p className="text-sm text-gray-600">{report.description}</p>
                <div className="flex gap-3 mt-2 text-xs text-gray-500">
                  <span>Period: {report.period}</span>
                  <span className="font-medium text-brand-700">{report.status}</span>
                </div>
              </div>
              <DownloadReportButton report={report} />
            </div>
          </SectionCard>
        ))}
      </div>
    </div>
  );
}
