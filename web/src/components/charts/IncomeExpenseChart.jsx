import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import ChartCard from '@/components/dashboard/ChartCard';
import { formatCurrency } from '@/utils/formatters';
import { processMonthlyData, formatChartCurrency } from '@/utils/chartHelpers';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white shadow-hover rounded-lg p-3 border border-border">
      <p className="text-xs text-bodytext mb-2">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-sm" style={{ color: entry.color }}>
          <span className="font-medium">{entry.name === 'ingresos' ? 'Ingresos' : 'Egresos'}:</span>{' '}
          {formatCurrency(entry.value)}
        </p>
      ))}
    </div>
  );
}

export default function IncomeExpenseChart({ data = [], loading = false }) {
  const chartData = processMonthlyData(data);

  return (
    <ChartCard title="Ingresos vs Egresos" loading={loading}>
      <div style={{ height: 300 }}>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#dfe5ef" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: '#5a6a85' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={formatChartCurrency}
                tick={{ fontSize: 12, fill: '#5a6a85' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                formatter={(value) => (value === 'ingresos' ? 'Ingresos' : 'Egresos')}
                wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
              />
              <Bar dataKey="ingresos" fill="#13deb9" radius={[4, 4, 0, 0]} barSize={20} />
              <Bar dataKey="egresos" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-sm text-bodytext">
            Sin datos para mostrar
          </div>
        )}
      </div>
    </ChartCard>
  );
}
