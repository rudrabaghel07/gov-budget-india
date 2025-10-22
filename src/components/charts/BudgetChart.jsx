import { ResponsiveContainer, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { IndianRupee } from 'lucide-react';
import { formatThousandsOfCr, formatKCr, truncateLabel } from '../../utils/format';

const COLORS = ['#FF6B35', '#004E89', '#F77F00', '#06A77D', '#7B2D26', '#3A86FF', '#8338EC', '#FB5607'];

export default function BudgetChart({ chartType, displayData, monthlyData, viewMode, topN = 8 }) {
  const pieData = Array.isArray(displayData)
    ? displayData.slice(0, topN).map(d => ({ name: d.department || d.state, value: d.spent }))
    : [];

  return (
    <div className="bg-white rounded-xl shadow-lg p-5 sm:p-6 border-t-4 border-orange-500">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-5 flex items-center gap-2">
        <IndianRupee className="w-6 h-6 text-orange-600" />
        {viewMode === 'ministry' ? 'Ministry-wise Budget Analysis' : 'State-wise Budget Allocation'}
      </h2>
      <ResponsiveContainer width="100%" height={400}>
        {chartType === 'bar' ? (
          <BarChart data={Array.isArray(displayData) ? displayData : []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey={viewMode === 'ministry' ? 'department' : 'state'}
              angle={-45}
              textAnchor="end"
              height={120}
              interval={0}
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => truncateLabel(v, 18)}
            />
            <YAxis tickFormatter={(v) => formatThousandsOfCr(v, 0)} />
            <Tooltip formatter={(v, name) => [formatThousandsOfCr(v, 2), name === 'allocated' ? 'Allocated Budget' : name === 'spent' ? 'Actual Spent' : name]} />
            <Legend />
            <Bar dataKey="allocated" fill="#FF6B35" name="Allocated Budget" />
            <Bar dataKey="spent" fill="#06A77D" name="Actual Spent" />
          </BarChart>
        ) : chartType === 'line' ? (
          <LineChart data={Array.isArray(monthlyData) ? monthlyData : []}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tickFormatter={(v) => formatKCr(v, 0)} />
            <Tooltip formatter={(v, name) => [formatKCr(v, 2), name]} />
            <Legend />
            <Line type="monotone" dataKey="allocated" stroke="#FF6B35" strokeWidth={3} name="Allocated" />
            <Line type="monotone" dataKey="spent" stroke="#06A77D" strokeWidth={3} name="Spent" />
          </LineChart>
        ) : (
          <PieChart>
            <Pie
              data={Array.isArray(pieData) ? pieData : []}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${truncateLabel(name, 14)}: ${(percent * 100).toFixed(0)}%`}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(v) => [formatThousandsOfCr(v, 2), 'Spent']} />
          </PieChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
