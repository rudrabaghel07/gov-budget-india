import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { formatKCr } from '../../utils/format';

export default function MonthlyTrend({ monthlyData }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-5 sm:p-6 border-t-4 border-green-600">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-5">Monthly Expenditure Trend (FY 2024-25)</h2>
      <p className="text-sm text-gray-600 mb-4">Amount in Thousand Crores</p>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={Array.isArray(monthlyData) ? monthlyData : []}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tickFormatter={(v) => formatKCr(v, 0)} />
          <Tooltip formatter={(v, name) => [formatKCr(v, 2), name]} />
          <Legend />
          <Line type="monotone" dataKey="allocated" stroke="#FF6B35" strokeWidth={3} name="Budget Allocated" dot={{ fill: '#FF6B35', r: 6 }} />
          <Line type="monotone" dataKey="spent" stroke="#06A77D" strokeWidth={3} name="Actually Spent" dot={{ fill: '#06A77D', r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
