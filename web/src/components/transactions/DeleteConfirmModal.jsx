import { AlertTriangle } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { formatCurrency, formatDate } from '@/utils/formatters';

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  transaction,
  isLoading = false,
}) {
  if (!transaction) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Eliminar transaccion"
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancelar
          </Button>
          <Button variant="error" onClick={onConfirm} isLoading={isLoading}>
            Eliminar
          </Button>
        </>
      }
    >
      <div className="text-center">
        <div className="mx-auto mb-4 p-3 rounded-full bg-lighterror w-fit">
          <AlertTriangle className="h-8 w-8 text-error" />
        </div>
        <p className="text-sm text-bodytext mb-4">
          Estas seguro que quieres eliminar esta transaccion? Esta accion no se puede deshacer.
        </p>
        <div className="bg-gray-50 rounded-lg p-3 text-left space-y-1">
          <p className="text-sm text-dark font-medium">{transaction.concept || 'Sin concepto'}</p>
          <p className="text-sm text-bodytext">
            {formatCurrency(transaction.amount)} &middot; {formatDate(transaction.date)}
          </p>
        </div>
      </div>
    </Modal>
  );
}
