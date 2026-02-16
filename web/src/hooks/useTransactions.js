import { useState, useEffect, useCallback } from 'react';
import transactionService from '@/services/transaction.service';

export default function useTransactions(initialFilters = {}, initialPage = 1, pageSize = 10) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [filters, setFilters] = useState(initialFilters);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await transactionService.getAll(filters, currentPage, pageSize);
      setTransactions(data.transactions);
      setTotal(data.total);
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al cargar transacciones');
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  }, [filters, currentPage, pageSize]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const createTransaction = async (data) => {
    const result = await transactionService.create(data);
    await fetchTransactions();
    return result;
  };

  const updateTransaction = async (id, data) => {
    const result = await transactionService.update(id, data);
    await fetchTransactions();
    return result;
  };

  const deleteTransaction = async (id) => {
    await transactionService.delete(id);
    await fetchTransactions();
  };

  const setPage = (page) => setCurrentPage(page);

  const applyFilters = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  return {
    transactions,
    loading,
    error,
    total,
    currentPage,
    pageSize,
    fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
    setPage,
    filters,
    applyFilters,
  };
}
