import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-700 shadow-btn',
  secondary: 'bg-secondary text-white hover:bg-secondary-700 shadow-btn',
  success: 'bg-success text-white hover:bg-success-700 shadow-btn',
  warning: 'bg-warning text-white hover:bg-warning-700 shadow-btn',
  error: 'bg-error text-white hover:bg-error-700 shadow-btn',
  info: 'bg-info text-white hover:bg-info-700 shadow-btn',
  outline:
    'border border-primary text-primary bg-transparent hover:bg-primary hover:text-white',
  ghost: 'text-primary hover:bg-lightprimary',
  lightprimary: 'bg-lightprimary text-primary hover:bg-primary hover:text-white',
  lightsecondary: 'bg-lightsecondary text-secondary hover:bg-secondary hover:text-white',
  lightsuccess: 'bg-lightsuccess text-success hover:bg-success hover:text-white',
};

const sizes = {
  sm: 'h-9 px-3 text-sm rounded-md',
  md: 'h-10 px-5 py-2 text-sm rounded-md',
  lg: 'h-11 px-8 text-base rounded-md',
};

/**
 * Button component inspired by Tailwind Admin template.
 * @param {{ variant?: string, size?: string, fullWidth?: boolean, isLoading?: boolean }} props
 */
const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    disabled = false,
    isLoading = false,
    type = 'button',
    className = '',
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      className={`
        inline-flex items-center justify-center gap-2 whitespace-nowrap
        font-medium transition-colors duration-200
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2
        disabled:pointer-events-none disabled:opacity-50
        active:scale-[0.98]
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...rest}
    >
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
});

export default Button;
