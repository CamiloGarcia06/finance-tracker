export default function Card({
  children,
  title,
  subtitle,
  className = '',
  noPadding = false,
  hoverable = false,
}) {
  return (
    <div
      className={`
        bg-white rounded-xl shadow-card border border-gray-100
        ${hoverable ? 'hover:shadow-hover transition-shadow duration-300' : ''}
        ${noPadding ? '' : 'p-6'}
        ${className}
      `}
    >
      {(title || subtitle) && (
        <div className={`${noPadding ? 'px-6 pt-6' : ''} ${children ? 'mb-4 pb-4 border-b border-gray-100' : ''}`}>
          {title && <h3 className="text-xl font-semibold text-gray-900">{title}</h3>}
          {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
}
