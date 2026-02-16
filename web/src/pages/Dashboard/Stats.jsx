import { useState, useEffect, useCallback } from 'react';
import { Wallet, TrendingUp, TrendingDown, Tag } from 'lucide-react';
import statsService from '@/services/stats.service';
import StatCard from '@/components/dashboard/StatCard';
import IncomeExpenseChart from '@/components/charts/IncomeExpenseChart';
import CategoryChart from '@/components/charts/CategoryChart';
import MonthlyTrendChart from '@/components/charts/MonthlyTrendChart';
import Button from '@/components/ui/Button';
import Alert from '@/components/ui/Alert';
import { formatCurrency } from '@/utils/formatters';

export default function Stats() {
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [summary, setSummary] = useState(null);
  const [monthlyStats, setMonthlyStats] = useState([]);
  const [egresoCategories, setEgresoCategories] = useState([]);
  const [ingresoCategories, setIngresoCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [sumData, monthData, egressCat, incomeCat] = await Promise.all([
        statsService.getSummary(dateRange.from || undefined, dateRange.to || undefined),
        statsService.getMonthlyStats(12),
        statsService.getCategoryStats('egreso', dateRange.from || undefined, dateRange.to || undefined),
        statsService.getCategoryStats('ingreso', dateRange.from || undefined, dateRange.to || undefined),
      ]);
      setSummary(sumData);
      setMonthlyStats(monthData);
      setEgresoCategories(egressCat);
      setIngresoCategories(incomeCat);
    } catch (err) {
      setError(err.response?.data?.detail || 'Error al cargar estadisticas');
    } finally {
      setLoading(false);
    }
  }, [dateRange]);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const setQuickRange = (months) => {
    const to = new Date();
    const from = new Date();
    from.setMonth(from.getMonth() - months);
    setDateRange({
      from: from.toISOString().split('T')[0],
      to: to.toISOString().split('T')[0],
    });
  };

  const topCategory = egresoCategories.length > 0 ? egresoCategories[0] : null;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark">Estadisticas</h1>
          <p className="text-sm text-bodytext mt-0.5">Analisis detallado de tus finanzas</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="ghost" size="sm" onClick={() => setQuickRange(1)}>Este mes</Button>
          <Button variant="ghost" size="sm" onClick={() => setQuickRange(3)}>3 meses</Button>
          <Button variant="ghost" size="sm" onClick={() => setQuickRange(6)}>6 meses</Button>
          <Button variant="ghost" size="sm" onClick={() => setQuickRange(12)}>1 ano</Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setDateRange({ from: '', to: '' })}
          >
            Todo
          </Button>
        </div>
      </div>

      {/* Date range */}
      <div className="flex flex-wrap items-end gap-3 bg-white rounded-xl shadow-card border border-border p-4">
        <div>
          <label className="block text-sm font-medium text-dark mb-1">Desde</label>
          <input
            type="date"
            value={dateRange.from}
            onChange={(e) => setDateRange((r) => ({ ...r, from: e.target.value }))}
            className="h-9 rounded-lg border border-border px-3 text-sm focus:outline-none focus:border-primary focus:ring-0"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-dark mb-1">Hasta</label>
          <input
            type="date"
            value={dateRange.to}
            onChange={(e) => setDateRange((r) => ({ ...r, to: e.target.value }))}
            max={new Date().toISOString().split('T')[0]}
            className="h-9 rounded-lg border border-border px-3 text-sm focus:outline-none focus:border-primary focus:ring-0"
          />
        </div>
      </div>

      {error && <Alert type="error" message={error} />}

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Balance"
          value={summary?.balance ?? 0}
          icon={Wallet}
          loading={loading}
          iconBg="bg-lightprimary"
          iconColor="text-primary"
        />
        <StatCard
          title="Total Ingresos"
          value={summary?.total_ingresos ?? 0}
          icon={TrendingUp}
          loading={loading}
          iconBg="bg-lightsuccess"
          iconColor="text-success"
          valueColor="text-success-700"
        />
        <StatCard
          title="Total Egresos"
          value={summary?.total_egresos ?? 0}
          icon={TrendingDown}
          loading={loading}
          iconBg="bg-lighterror"
          iconColor="text-error"
          valueColor="text-error-700"
        />
        <StatCard
          title="Top Categoria"
          value={topCategory?.amount ?? 0}
          icon={Tag}
          loading={loading}
          iconBg="bg-lightwarning"
          iconColor="text-warning"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MonthlyTrendChart data={monthlyStats} loading={loading} />
        <IncomeExpenseChart data={monthlyStats} loading={loading} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CategoryChart
          data={egresoCategories}
          title="Egresos por Categoria"
          loading={loading}
        />
        <CategoryChart
          data={ingresoCategories}
          title="Ingresos por Categoria"
          loading={loading}
        />
      </div>
    </div>
  );
}
