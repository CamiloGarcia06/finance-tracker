export default function Skeleton({
  width,
  height,
  className = '',
  variant = 'rectangular',
}) {
  const style = {};
  if (width) style.width = typeof width === 'number' ? `${width}px` : width;
  if (height) style.height = typeof height === 'number' ? `${height}px` : height;

  return (
    <div
      className={`
        animate-pulse bg-gray-200
        ${variant === 'circular' ? 'rounded-full' : 'rounded-lg'}
        ${className}
      `}
      style={style}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl shadow-card border border-border p-6">
      <Skeleton height={14} width="40%" className="mb-3" />
      <Skeleton height={32} width="60%" className="mb-2" />
      <Skeleton height={14} width="30%" />
    </div>
  );
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} height={48} className="w-full" />
      ))}
    </div>
  );
}

export function SkeletonChart() {
  return <Skeleton height={300} className="w-full" />;
}
