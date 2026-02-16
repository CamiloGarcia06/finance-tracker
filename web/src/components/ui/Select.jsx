import { ChevronDown } from 'lucide-react';

export default function Select({
  label,
  options = [],
  value,
  onChange,
  placeholder = 'Seleccionar...',
  error,
  disabled = false,
  className = '',
  id,
}) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className={className}>
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-dark mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className={`
            flex h-10 w-full rounded-lg border bg-transparent px-3 py-2 text-sm
            appearance-none pr-10
            transition-colors duration-200
            focus:outline-none focus:ring-0
            disabled:cursor-not-allowed disabled:opacity-50
            ${error
              ? 'border-error focus:border-error'
              : 'border-border focus:border-primary'
            }
          `}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-bodytext/60" />
      </div>
      {error && (
        <p className="mt-1.5 text-sm text-error" role="alert">{error}</p>
      )}
    </div>
  );
}
