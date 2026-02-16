import { Pencil, Trash2 } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { formatCurrency, formatDate, formatTime, getTransactionSign } from '@/utils/formatters';

export default function TransactionRow({ transaction, onEdit, onDelete }) {
  const isIncome = transaction.type === 'ingreso';

  return (
    <tr className="hover:bg-gray-50 transition-colors group">
      <td className="px-4 py-3">
        <div className="text-sm text-dark">{formatDate(transaction.date)}</div>
        <div className="text-xs text-bodytext">{formatTime(transaction.date)}</div>
      </td>
      <td className="px-4 py-3">
        <Badge variant={isIncome ? 'success' : 'error'} size="sm">
          {isIncome ? 'Ingreso' : 'Egreso'}
        </Badge>
      </td>
      <td className="px-4 py-3">
        <span className="text-sm text-dark truncate block max-w-[200px]" title={transaction.concept}>
          {transaction.concept || '-'}
        </span>
      </td>
      <td className="px-4 py-3">
        {transaction.category ? (
          <Badge variant="default" size="sm">{transaction.category}</Badge>
        ) : (
          <span className="text-xs text-bodytext/60">Sin categoria</span>
        )}
      </td>
      <td className="px-4 py-3">
        <span className={`text-sm font-medium ${isIncome ? 'text-success-700' : 'text-error-700'}`}>
          {getTransactionSign(transaction.type)}{formatCurrency(transaction.amount)}
        </span>
      </td>
      <td className="px-4 py-3">
        <span className="text-sm text-dark">{formatCurrency(transaction.balance)}</span>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity sm:opacity-100">
          <button
            onClick={() => onEdit(transaction)}
            className="p-1.5 rounded-lg hover:bg-lightprimary text-bodytext hover:text-primary transition-colors"
            title="Editar"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(transaction)}
            className="p-1.5 rounded-lg hover:bg-lighterror text-bodytext hover:text-error transition-colors"
            title="Eliminar"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </td>
    </tr>
  );
}
