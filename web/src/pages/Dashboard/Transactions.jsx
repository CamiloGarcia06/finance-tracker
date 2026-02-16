import { useState } from 'react';
import { Plus } from 'lucide-react';
import useTransactions from '@/hooks/useTransactions';
import TransactionTable from '@/components/transactions/TransactionTable';
import TransactionFilters from '@/components/transactions/TransactionFilters';
import TransactionModal from '@/components/transactions/TransactionModal';
import DeleteConfirmModal from '@/components/transactions/DeleteConfirmModal';
import Pagination from '@/components/transactions/Pagination';
import Button from '@/components/ui/Button';
import Alert from '@/components/ui/Alert';

export default function Transactions() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const {
    transactions,
    loading,
    error,
    total,
    currentPage,
    pageSize,
    filters,
    applyFilters,
    setPage,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  } = useTransactions({}, 1, 10);

  const totalPages = Math.ceil(total / pageSize);

  const handleCreate = () => {
    setSelectedTransaction(null);
    setModalMode('create');
    setModalOpen(true);
  };

  const handleEdit = (transaction) => {
    setSelectedTransaction(transaction);
    setModalMode('edit');
    setModalOpen(true);
  };

  const handleDelete = (transaction) => {
    setSelectedTransaction(transaction);
    setDeleteModalOpen(true);
  };

  const handleSubmit = async (data) => {
    if (modalMode === 'create') {
      await createTransaction(data);
    } else {
      await updateTransaction(selectedTransaction.id, data);
    }
  };

  const handleConfirmDelete = async () => {
    setDeleteLoading(true);
    try {
      await deleteTransaction(selectedTransaction.id);
      setDeleteModalOpen(false);
      setSelectedTransaction(null);
    } catch {
      // Error handled by hook
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark">Transacciones</h1>
          <p className="text-sm text-bodytext mt-0.5">
            {total} transaccion{total !== 1 ? 'es' : ''} en total
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={handleCreate}>
          <Plus className="h-4 w-4" />
          Nueva transaccion
        </Button>
      </div>

      {error && <Alert type="error" message={error} />}

      {/* Filters */}
      <TransactionFilters filters={filters} onFilterChange={applyFilters} />

      {/* Table */}
      <TransactionTable
        transactions={transactions}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAddClick={handleCreate}
      />

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setPage}
        totalItems={total}
        itemsPerPage={pageSize}
      />

      {/* Modals */}
      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        transaction={selectedTransaction}
        mode={modalMode}
      />
      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        transaction={selectedTransaction}
        isLoading={deleteLoading}
      />
    </div>
  );
}
