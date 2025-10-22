export default function StateTable({ stateData }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-5 sm:p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">State-wise Budget Allocation (राज्य-वार बजट आवंटन)</h2>

      {/* Mobile cards */}
      <div className="md:hidden grid grid-cols-1 gap-4">
        {stateData.map((state, index) => (
          <div key={index} className="rounded-lg border p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-800">{state.state}</h3>
              <span className="text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-700 font-medium">
                {((state.spent / state.allocated) * 100).toFixed(1)}%
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="text-gray-500">Allocated</p>
                <p className="font-semibold">₹{(state.allocated / 100).toFixed(0)}K</p>
              </div>
              <div>
                <p className="text-gray-500">Spent</p>
                <p className="font-semibold text-green-600">₹{(state.spent / 100).toFixed(0)}K</p>
              </div>
              <div>
                <p className="text-gray-500">Remaining</p>
                <p className="font-semibold text-orange-600">₹{((state.allocated - state.spent) / 100).toFixed(0)}K</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-orange-500 to-green-500 text-white">
            <tr>
              <th className="px-6 py-3 text-left">State / Union Territory</th>
              <th className="px-6 py-3 text-right">Allocated (₹ Cr)</th>
              <th className="px-6 py-3 text-right">Spent (₹ Cr)</th>
              <th className="px-6 py-3 text-right">Utilization %</th>
              <th className="px-6 py-3 text-right">Remaining (₹ Cr)</th>
            </tr>
          </thead>
          <tbody>
            {stateData.map((state, index) => (
              <tr key={index} className="border-b hover:bg-orange-50 transition-colors">
                <td className="px-6 py-4 font-semibold">{state.state}</td>
                <td className="px-6 py-4 text-right">₹{(state.allocated / 100).toFixed(0)}K</td>
                <td className="px-6 py-4 text-right text-green-600">₹{(state.spent / 100).toFixed(0)}K</td>
                <td className="px-6 py-4 text-right font-bold">{((state.spent / state.allocated) * 100).toFixed(1)}%</td>
                <td className="px-6 py-4 text-right text-orange-600">₹{((state.allocated - state.spent) / 100).toFixed(0)}K</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
