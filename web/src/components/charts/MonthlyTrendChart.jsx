import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import ChartCard from '@/components/dashboard/ChartCard';
import { formatCurrency } from '@/utils/formatters';
import { processMonthlyData, formatChartCurrency } from '@/utils/chartHelpers';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const value = payload[0].value;
  return (
    <div className="bg-white shadow-hover rounded-lg p-3 border border-border">
      <p className="text-xs text-bodytext mb-1">{label}</p>
      <p className={`text-sm font-semibold ${value >= 0 ? 'text-success-700' : 'text-error-700'}`}>
        {formatCurrency(value)}
      </p>
    </div>
  );
}

export default function MonthlyTrendChart({ data = [], loading = false }) {
  const chartData = processMonthlyData(data);
  const avgNet = chartData.length
    ? chartData.reduce((sum, d) => sum + d.net, 0) / chartData.length
    : 0;
  const isPositive = avgNet >= 0;

  return (
    <ChartCard title="Tendencia Mensual Neta" loading={loading}>
      <div style={{ height: 300 }}>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor={isPositive ? '#13deb9' : '#ef4444'}
                    stopOpacity={0.15}
                  />
                  <stop
                    offset="95%"
                    stopColor={isPositive ? '#13deb9' : '#ef4444'}
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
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
              <ReferenceLine y={0} stroke="#dfe5ef" strokeDasharray="3 3" />
              <Area
                type="monotone"
                dataKey="net"
                stroke={isPositive ? '#13deb9' : '#ef4444'}
                strokeWidth={2}
                fill="url(#trendGradient)"
              />
            </AreaChart>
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
