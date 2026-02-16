import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const config = {
  success: {
    bg: 'bg-lightsuccess',
    text: 'text-success',
    Icon: CheckCircle,
  },
  error: {
    bg: 'bg-lighterror',
    text: 'text-error',
    Icon: XCircle,
  },
  warning: {
    bg: 'bg-lightwarning',
    text: 'text-warning',
    Icon: AlertTriangle,
  },
  info: {
    bg: 'bg-lightinfo',
    text: 'text-info',
    Icon: Info,
  },
};

/**
 * Alert component inspired by Tailwind Admin template.
 * @param {{ type?: 'success'|'error'|'warning'|'info', message?: string, onClose?: () => void }} props
 */
export default function Alert({
  type = 'info',
  message,
  onClose,
  className = '',
}) {
  const { bg, text, Icon } = config[type] || config.info;

  if (!message) return null;

  return (
    <div
      className={`flex items-center gap-3 rounded-lg p-4 ${bg} ${text} ${className}`}
      role="alert"
    >
      <Icon className="h-5 w-5 flex-shrink-0" />
      <p className="flex-1 text-sm font-medium">{message}</p>
      {onClose && (
        <button
          onClick={onClose}
          className="flex-shrink-0 hover:opacity-70 transition-opacity"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
