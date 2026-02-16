import { forwardRef } from 'react';

/**
 * Input component inspired by Tailwind Admin template.
 * @param {{ label?: string, error?: string, icon?: React.ComponentType }} props
 */
const Input = forwardRef(function Input(
  { label, type = 'text', error, icon: Icon, id, className = '', ...rest },
  ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={className}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-dark mb-2"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Icon className="h-5 w-5 text-bodytext/60" />
          </div>
        )}
        <input
          ref={ref}
          id={inputId}
          type={type}
          className={`
            flex h-10 w-full rounded-lg border bg-transparent px-3 py-2 text-sm
            placeholder:text-bodytext/50
            transition-colors duration-200
            focus:outline-none focus:border-primary focus:ring-0
            disabled:cursor-not-allowed disabled:opacity-50
            ${Icon ? 'pl-10' : ''}
            ${
              error
                ? 'border-error focus:border-error'
                : 'border-border focus:border-primary'
            }
          `}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...rest}
        />
      </div>
      {error && (
        <p
          id={`${inputId}-error`}
          className="mt-1.5 text-sm text-error"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
