/**
 * Card component inspired by Tailwind Admin template.
 */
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
        bg-white rounded-xl shadow-card border border-border
        ${hoverable ? 'hover:shadow-hover transition-shadow duration-300' : ''}
        ${noPadding ? '' : 'p-6'}
        ${className}
      `}
    >
      {(title || subtitle) && (
        <div
          className={`${noPadding ? 'px-6 pt-6' : ''} ${
            children ? 'mb-4 pb-4 border-b border-border' : ''
          }`}
        >
          {title && (
            <h3 className="text-lg font-semibold text-dark">{title}</h3>
          )}
          {subtitle && (
            <p className="mt-1 text-sm text-bodytext">{subtitle}</p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
