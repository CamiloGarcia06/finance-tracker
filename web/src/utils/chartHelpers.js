/**
 * Helpers for processing API data into Recharts-compatible formats.
 */

export function processBalanceData(transactions) {
  if (!transactions?.length) return [];
  return transactions
    .map((t) => ({
      date: new Date(t.date).toLocaleDateString('es-CO', {
        day: '2-digit',
        month: 'short',
      }),
      balance: Number(t.balance),
    }))
    .reverse();
}

export function processMonthlyData(monthlyStats) {
  if (!monthlyStats?.length) return [];
  return monthlyStats.map((m) => ({
    month: m.month,
    ingresos: Number(m.ingresos),
    egresos: Number(m.egresos),
    net: Number(m.net),
  }));
}

export function processCategoryData(categoryStats) {
  if (!categoryStats?.length) return [];
  return categoryStats
    .map((c) => ({
      name: c.category || 'Sin categoria',
      value: Number(c.amount),
      percentage: c.percentage,
      count: c.count,
    }))
    .sort((a, b) => b.value - a.value);
}

export const CHART_COLORS = [
  '#5d87ff',
  '#49beff',
  '#13deb9',
  '#f6b51e',
  '#8754ec',
  '#ef4444',
  '#748ffc',
  '#72cfff',
  '#66e1c3',
  '#f9d566',
];

export function formatChartCurrency(value) {
  if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `$${(value / 1_000).toFixed(0)}K`;
  return `$${value}`;
}
