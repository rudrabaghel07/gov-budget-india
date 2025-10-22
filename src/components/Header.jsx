import { Database } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-orange-600 via-white to-green-600 shadow-xl border-b-4 border-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex flex-wrap items-center gap-4 mb-3">
          <div className="bg-white p-2 sm:p-3 rounded-full shadow-lg">
            <Database className="w-10 h-10 sm:w-12 sm:h-12 text-orange-600" />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 leading-tight">भारत सरकार बजट पारदर्शिता पोर्टल</h1>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-700 mt-1">Government of India Budget Transparency Portal</h2>
            <p className="text-gray-600 mt-2 flex flex-wrap items-center gap-2">
              <span className="bg-orange-100 px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">Union Budget 2024-25</span>
              <span className="text-sm">Real-time Budget Allocation vs Actual Expenditure Analysis</span>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
