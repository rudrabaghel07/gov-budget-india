export default function Insights() {
  return (
    <div className="bg-gradient-to-r from-orange-100 via-white to-green-100 rounded-xl shadow-lg p-6 sm:p-8 border border-orange-200">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-5 flex items-center gap-2">
        <span className="text-orange-600">ℹ</span>
        Key Insights & Analysis (मुख्य अंतर्दृष्टि)
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white p-5 sm:p-6 rounded-xl shadow-md border-l-4 border-green-500">
          <h3 className="font-bold text-green-600 mb-2 text-lg">✓ Best Performing</h3>
          <p className="text-gray-700 font-semibold">Home Affairs</p>
          <p className="text-sm text-gray-600 mt-1">95.4% budget utilization - Excellent performance</p>
        </div>
        <div className="bg-white p-5 sm:p-6 rounded-xl shadow-md border-l-4 border-orange-500">
          <h3 className="font-bold text-orange-600 mb-2 text-lg">⚠ Needs Attention</h3>
          <p className="text-gray-700 font-semibold">Road Transport & Highways</p>
          <p className="text-sm text-gray-600 mt-1">89.9% utilization - Project delays possible</p>
        </div>
        <div className="bg-white p-5 sm:p-6 rounded-xl shadow-md border-l-4 border-blue-500">
          <h3 className="font-bold text-blue-600 mb-2 text-lg">📊 Overall Status</h3>
          <p className="text-gray-700 font-semibold">On Track</p>
          <p className="text-sm text-gray-600 mt-1">93.8% average utilization across all ministries</p>
        </div>
      </div>
    </div>
  );
}
