import Button from './Button';

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      {Icon && (
        <div className="mb-4 p-4 rounded-full bg-gray-100">
          <Icon className="h-10 w-10 text-bodytext/40" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-dark mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-bodytext mb-6 text-center max-w-sm">
          {description}
        </p>
      )}
      {action && (
        <Button variant="primary" size="sm" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
