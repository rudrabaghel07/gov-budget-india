import { IndianRupee, TrendingUp, Database, AlertCircle } from 'lucide-react';

export default function StatsSummary({ data }) {
  const totalAllocated = data.reduce((sum, d) => sum + d.allocated, 0);
  const totalSpent = data.reduce((sum, d) => sum + d.spent, 0);
  const avgUtilization = totalAllocated ? ((totalSpent / totalAllocated) * 100).toFixed(1) : '0.0';
  const totalSavings = totalAllocated - totalSpent;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-6">
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-5 sm:p-6 rounded-xl shadow-lg">
        <IndianRupee className="w-8 h-8 sm:w-10 sm:h-10 mb-2 opacity-80" />
        <h3 className="text-2xl sm:text-3xl font-bold">₹{(totalAllocated / 100000).toFixed(2)} Lakh Cr</h3>
        <p className="text-orange-100 mt-1">Total Allocated Budget</p>
      </div>
      <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-5 sm:p-6 rounded-xl shadow-lg">
        <TrendingUp className="w-8 h-8 sm:w-10 sm:h-10 mb-2 opacity-80" />
        <h3 className="text-2xl sm:text-3xl font-bold">₹{(totalSpent / 100000).toFixed(2)} Lakh Cr</h3>
        <p className="text-green-100 mt-1">Total Amount Spent</p>
      </div>
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-5 sm:p-6 rounded-xl shadow-lg">
        <Database className="w-8 h-8 sm:w-10 sm:h-10 mb-2 opacity-80" />
        <h3 className="text-2xl sm:text-3xl font-bold">{avgUtilization}%</h3>
        <p className="text-blue-100 mt-1">Average Utilization</p>
      </div>
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-5 sm:p-6 rounded-xl shadow-lg">
        <AlertCircle className="w-8 h-8 sm:w-10 sm:h-10 mb-2 opacity-80" />
        <h3 className="text-2xl sm:text-3xl font-bold">₹{(totalSavings / 100).toFixed(0)}K Cr</h3>
        <p className="text-purple-100 mt-1">Budget Surplus</p>
      </div>
    </div>
  );
}
