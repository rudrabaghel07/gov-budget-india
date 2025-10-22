import { Filter } from 'lucide-react';

export default function Filters({ viewMode, setViewMode, selectedDept, setSelectedDept, budgetData, chartType, setChartType, search, setSearch, sortBy, setSortBy, sortDir, setSortDir, topN, setTopN }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 sm:p-5 border-l-4 border-orange-500">
      <div className="flex flex-col gap-3 sm:gap-4">
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <span className="font-semibold text-gray-700">View:</span>
          </div>
          <div className="grid grid-cols-2 sm:flex gap-2 w-full sm:w-auto">
            <button
              onClick={() => setViewMode('ministry')}
              className={`px-4 py-2 rounded-lg transition-colors font-semibold w-full sm:w-auto ${
                viewMode === 'ministry' ? 'bg-orange-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Ministry-wise
            </button>
            <button
              onClick={() => setViewMode('state')}
              className={`px-4 py-2 rounded-lg transition-colors font-semibold w-full sm:w-auto ${
                viewMode === 'state' ? 'bg-green-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              State-wise
            </button>
          </div>

          {viewMode === 'ministry' && (
            <>
              <div className="hidden sm:block h-8 w-px bg-gray-300 mx-2" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full sm:w-auto">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search ministry/department"
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                />
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="w-full sm:w-auto min-w-56 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                >
                  <option value="All">All Ministries</option>
                  {budgetData.map(d => (
                    <option key={d.department} value={d.department}>{d.department}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div className="flex items-center gap-2 ml-0 sm:ml-auto">
            <span className="font-semibold text-gray-700">Chart Type:</span>
            <div className="grid grid-cols-3 sm:flex gap-2 w-full sm:w-auto">
              <button onClick={() => setChartType('bar')} className={`px-4 py-2 rounded-lg transition-colors w-full sm:w-auto ${chartType === 'bar' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-700'}`}>Bar</button>
              <button onClick={() => setChartType('line')} className={`px-4 py-2 rounded-lg transition-colors w-full sm:w-auto ${chartType === 'line' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-700'}`}>Line</button>
              <button onClick={() => setChartType('pie')} className={`px-4 py-2 rounded-lg transition-colors w-full sm:w-auto ${chartType === 'pie' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-700'}`}>Pie</button>
            </div>
          </div>
        </div>

        {/* Advanced controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-700">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
            >
              <option value="allocated">Allocated</option>
              <option value="spent">Spent</option>
              <option value="utilization">Utilization %</option>
            </select>
            <button
              onClick={() => setSortDir(sortDir === 'asc' ? 'desc' : 'asc')}
              className="px-3 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-100"
              title="Toggle sort direction"
            >
              {sortDir === 'asc' ? '↑' : '↓'}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-semibold text-gray-700">Top N (Pie):</span>
            <select
              value={topN}
              onChange={(e) => setTopN(Number(e.target.value))}
              className="px-3 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
            >
              {[5, 8, 10, 12, 15].map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => { setSelectedDept('All'); setSearch(''); setSortBy('allocated'); setSortDir('desc'); }}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg font-semibold"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
