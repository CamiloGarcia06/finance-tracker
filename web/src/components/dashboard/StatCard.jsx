import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '@/utils/formatters';
import Skeleton from '@/components/ui/Skeleton';

export default function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  loading = false,
  iconBg = 'bg-lightprimary',
  iconColor = 'text-primary',
  valueColor = 'text-dark',
}) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-card border border-border p-6">
        <Skeleton height={14} width="40%" className="mb-3" />
        <Skeleton height={32} width="60%" className="mb-2" />
        <Skeleton height={14} width="30%" />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-card border border-border p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-bodytext mb-1">{title}</p>
          <h3 className={`text-2xl font-bold ${valueColor}`}>
            {formatCurrency(value)}
          </h3>
          {trend && (
            <div className="flex items-center gap-1.5 mt-2">
              {trend.isPositive ? (
                <TrendingUp className="h-4 w-4 text-success" />
              ) : (
                <TrendingDown className="h-4 w-4 text-error" />
              )}
              <span
                className={`text-xs font-medium ${
                  trend.isPositive ? 'text-success' : 'text-error'
                }`}
              >
                {trend.isPositive ? '+' : ''}{trend.value}%
              </span>
              <span className="text-xs text-bodytext">vs mes anterior</span>
            </div>
          )}
        </div>
        {Icon && (
          <div className={`p-3 rounded-xl ${iconBg}`}>
            <Icon className={`h-6 w-6 ${iconColor}`} />
          </div>
        )}
      </div>
    </div>
  );
}
