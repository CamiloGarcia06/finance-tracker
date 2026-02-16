import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import ChartCard from '@/components/dashboard/ChartCard';
import { formatCurrency } from '@/utils/formatters';
import { processBalanceData, formatChartCurrency } from '@/utils/chartHelpers';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white shadow-hover rounded-lg p-3 border border-border">
      <p className="text-xs text-bodytext mb-1">{label}</p>
      <p className="text-sm font-semibold text-dark">
        {formatCurrency(payload[0].value)}
      </p>
    </div>
  );
}

export default function BalanceChart({ data = [], loading = false }) {
  const chartData = processBalanceData(data);

  return (
    <ChartCard title="Evolucion del Balance" loading={loading}>
      <div style={{ height: 300 }}>
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -10, bottom: 5 }}>
              <defs>
                <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5d87ff" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#5d87ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#dfe5ef" vertical={false} />
              <XAxis
                dataKey="date"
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
              <Area
                type="monotone"
                dataKey="balance"
                stroke="#5d87ff"
                strokeWidth={2}
                fill="url(#balanceGradient)"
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
