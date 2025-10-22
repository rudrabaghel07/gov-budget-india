import { Download } from 'lucide-react';
import { downloadCsv } from '../utils/csv';

export default function DownloadReportButton({ data, fileName }) {
  return (
    <button
      className="flex items-center gap-2 bg-gradient-to-r from-orange-600 to-green-600 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg hover:shadow-xl transition-all shadow-md font-semibold"
      onClick={() => downloadCsv(data, fileName)}
    >
      <Download className="w-5 h-5" />
      Download Report
    </button>
  );
}
