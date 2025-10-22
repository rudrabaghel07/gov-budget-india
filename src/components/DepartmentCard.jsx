import { TrendingUp, TrendingDown, IndianRupee } from 'lucide-react';

export default function DepartmentCard({ dept }) {
  const variance = ((dept.spent / dept.allocated) * 100).toFixed(1);
  const isUnderBudget = dept.spent <= dept.allocated;

  return (
    <div className="bg-white rounded-xl shadow-md p-5 sm:p-6 hover:shadow-xl transition-shadow border border-orange-100">
      <div className="flex items-start justify-between mb-4">
        <div className="space-y-1">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800">{dept.department}</h3>
          <p className="text-xs text-gray-500">{dept.ministry}</p>
          <p className="text-sm text-orange-600 font-semibold">Utilization: {variance}%</p>
        </div>
        {isUnderBudget ? (
          <TrendingDown className="w-6 h-6 text-green-500" />
        ) : (
          <TrendingUp className="w-6 h-6 text-red-500" />
        )}
      </div>
      <div className="space-y-3 mt-2">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Allocated</span>
          <span className="font-semibold text-blue-600 flex items-center gap-1">
            <IndianRupee className="w-4 h-4" />
            {(dept.allocated / 100).toFixed(0)}K Cr
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Spent</span>
          <span className="font-semibold text-green-600 flex items-center gap-1">
            <IndianRupee className="w-4 h-4" />
            {(dept.spent / 100).toFixed(0)}K Cr
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-600">Remaining</span>
          <span className={`font-semibold flex items-center gap-1 ${isUnderBudget ? 'text-green-600' : 'text-red-600'}`}>
            <IndianRupee className="w-4 h-4" />
            {Math.abs((dept.allocated - dept.spent) / 100).toFixed(0)}K Cr
          </span>
        </div>
      </div>
      <div className="mt-4">
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all ${
              dept.percentage > 95 ? 'bg-gradient-to-r from-red-500 to-red-600' :
              dept.percentage > 85 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
              'bg-gradient-to-r from-green-500 to-green-600'
            }`}
            style={{ width: `${Math.min(dept.percentage, 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
