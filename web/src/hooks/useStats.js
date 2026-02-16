import { useState, useEffect, useCallback } from 'react';
import statsService from '@/services/stats.service';

export default function useStats() {
  const [balance, setBalance] = useState(null);
  const [summary, setSummary] = useState(null);
  const [monthlyStats, setMonthlyStats] = useState([]);
  const [categoryStats, setCategoryStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBalance = useCallback(async () => {
    try {
      const data = await statsService.getBalance();
      setBalance(data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al cargar balance');
    }
  }, []);

  const fetchSummary = useCallback(async (dateFrom, dateTo) => {
    try {
      const data = await statsService.getSummary(dateFrom, dateTo);
      setSummary(data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al cargar resumen');
    }
  }, []);

  const fetchMonthlyStats = useCallback(async (months = 6) => {
    try {
      const data = await statsService.getMonthlyStats(months);
      setMonthlyStats(data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al cargar estadisticas mensuales');
    }
  }, []);

  const fetchCategoryStats = useCallback(async (type = 'egreso', dateFrom, dateTo) => {
    try {
      const data = await statsService.getCategoryStats(type, dateFrom, dateTo);
      setCategoryStats(data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al cargar categorias');
    }
  }, []);

  const refetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    await Promise.all([
      fetchBalance(),
      fetchSummary(),
      fetchMonthlyStats(6),
      fetchCategoryStats('egreso'),
    ]);
    setLoading(false);
  }, [fetchBalance, fetchSummary, fetchMonthlyStats, fetchCategoryStats]);

  useEffect(() => {
    refetchAll();
  }, [refetchAll]);

  return {
    balance,
    summary,
    monthlyStats,
    categoryStats,
    loading,
    error,
    fetchBalance,
    fetchSummary,
    fetchMonthlyStats,
    fetchCategoryStats,
    refetchAll,
  };
}
