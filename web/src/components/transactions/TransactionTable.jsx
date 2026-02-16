import { FileText } from 'lucide-react';
import TransactionRow from './TransactionRow';
import EmptyState from '@/components/ui/EmptyState';
import { SkeletonTable } from '@/components/ui/Skeleton';

export default function TransactionTable({
  transactions = [],
  onEdit,
  onDelete,
  loading = false,
  onAddClick,
}) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-card border border-border overflow-hidden">
        <div className="p-4">
          <SkeletonTable rows={5} />
        </div>
      </div>
    );
  }

  if (!transactions.length) {
    return (
      <div className="bg-white rounded-xl shadow-card border border-border">
        <EmptyState
          icon={FileText}
          title="No hay transacciones"
          description="Comienza agregando tu primera transaccion"
          action={onAddClick ? { label: 'Agregar transaccion', onClick: onAddClick } : undefined}
        />
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-card border border-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-gray-50/50">
              <th className="px-4 py-3 text-left text-xs font-medium text-bodytext uppercase tracking-wider">Fecha</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-bodytext uppercase tracking-wider">Tipo</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-bodytext uppercase tracking-wider">Concepto</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-bodytext uppercase tracking-wider">Categoria</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-bodytext uppercase tracking-wider">Monto</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-bodytext uppercase tracking-wider">Balance</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-bodytext uppercase tracking-wider w-20">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {transactions.map((t) => (
              <TransactionRow
                key={t.id}
                transaction={t}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
