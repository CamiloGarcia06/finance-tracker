import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const config = {
  success: {
    bg: 'bg-success-50 border-success-500',
    text: 'text-success-700',
    Icon: CheckCircle,
  },
  error: {
    bg: 'bg-error-50 border-error-500',
    text: 'text-error-700',
    Icon: XCircle,
  },
  warning: {
    bg: 'bg-warning-50 border-warning-500',
    text: 'text-warning-700',
    Icon: AlertTriangle,
  },
  info: {
    bg: 'bg-blue-50 border-blue-500',
    text: 'text-blue-700',
    Icon: Info,
  },
};

export default function Alert({ type = 'info', message, onClose, className = '' }) {
  const { bg, text, Icon } = config[type];

  if (!message) return null;

  return (
    <div
      className={`flex items-center gap-3 rounded-lg border-l-4 p-4 ${bg} ${text} ${className}`}
      role="alert"
    >
      <Icon className="h-5 w-5 flex-shrink-0" />
      <p className="flex-1 text-sm">{message}</p>
      {onClose && (
        <button onClick={onClose} className="flex-shrink-0 hover:opacity-70 transition-opacity">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
