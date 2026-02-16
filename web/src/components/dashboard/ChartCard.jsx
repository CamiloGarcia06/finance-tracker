import { SkeletonChart } from '@/components/ui/Skeleton';

export default function ChartCard({
  title,
  subtitle,
  children,
  actions,
  loading = false,
  className = '',
}) {
  return (
    <div className={`bg-white rounded-xl shadow-card border border-border p-6 ${className}`}>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-dark">{title}</h3>
          {subtitle && <p className="text-sm text-bodytext mt-0.5">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
      {loading ? <SkeletonChart /> : children}
    </div>
  );
}
