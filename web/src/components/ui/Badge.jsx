const variants = {
  success: 'bg-lightsuccess text-success-700',
  error: 'bg-lighterror text-error-700',
  warning: 'bg-lightwarning text-warning-700',
  info: 'bg-lightinfo text-info-700',
  default: 'bg-gray-100 text-gray-700',
  primary: 'bg-lightprimary text-primary-700',
  secondary: 'bg-lightsecondary text-secondary-700',
};

const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3 py-1 text-sm',
};

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  className = '',
}) {
  return (
    <span
      className={`
        inline-flex items-center font-medium rounded-full
        ${variants[variant] || variants.default}
        ${sizes[size] || sizes.md}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
