import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import ChartCard from '@/components/dashboard/ChartCard';
import { formatCurrency, formatPercentage } from '@/utils/formatters';
import { processCategoryData, CHART_COLORS } from '@/utils/chartHelpers';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value, percentage } = payload[0].payload;
  return (
    <div className="bg-white shadow-hover rounded-lg p-3 border border-border">
      <p className="text-sm font-medium text-dark">{name}</p>
      <p className="text-sm text-bodytext">{formatCurrency(value)}</p>
      <p className="text-xs text-bodytext">{formatPercentage(percentage)}</p>
    </div>
  );
}

function CustomLegend({ payload }) {
  return (
    <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-4">
      {payload?.map((entry) => (
        <div key={entry.value} className="flex items-center gap-1.5">
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-xs text-bodytext">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function CategoryChart({
  data = [],
  title = 'Gastos por Categoria',
  loading = false,
}) {
  const chartData = processCategoryData(data);

  return (
    <ChartCard title={title} loading={loading}>
      <div style={{ height: 300 }}>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="45%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
              >
                {chartData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend content={<CustomLegend />} />
            </PieChart>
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
