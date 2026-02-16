import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Wallet, TrendingUp, TrendingDown, Plus, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import useStats from '@/hooks/useStats';
import useTransactions from '@/hooks/useTransactions';
import StatCard from '@/components/dashboard/StatCard';
import BalanceChart from '@/components/charts/BalanceChart';
import IncomeExpenseChart from '@/components/charts/IncomeExpenseChart';
import TransactionTable from '@/components/transactions/TransactionTable';
import TransactionModal from '@/components/transactions/TransactionModal';
import Button from '@/components/ui/Button';
import { formatCurrency } from '@/utils/formatters';

export default function DashboardHome() {
  const { user } = useAuth();
  const { balance, summary, monthlyStats, loading: statsLoading } = useStats();
  const {
    transactions,
    loading: txLoading,
    createTransaction,
  } = useTransactions({}, 1, 5);

  const [modalOpen, setModalOpen] = useState(false);

  const handleCreate = async (data) => {
    await createTransaction(data);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-dark">Dashboard</h1>
          <p className="text-sm text-bodytext mt-0.5">
            Bienvenido de nuevo, {user?.email?.split('@')[0]}
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" />
          Nueva transaccion
        </Button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          title="Balance Actual"
          value={balance?.balance ?? 0}
          icon={Wallet}
          loading={statsLoading}
          iconBg="bg-lightprimary"
          iconColor="text-primary"
        />
        <StatCard
          title="Total Ingresos"
          value={summary?.total_ingresos ?? 0}
          icon={TrendingUp}
          loading={statsLoading}
          iconBg="bg-lightsuccess"
          iconColor="text-success"
          valueColor="text-success-700"
        />
        <StatCard
          title="Total Egresos"
          value={summary?.total_egresos ?? 0}
          icon={TrendingDown}
          loading={statsLoading}
          iconBg="bg-lighterror"
          iconColor="text-error"
          valueColor="text-error-700"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BalanceChart data={transactions} loading={txLoading} />
        <IncomeExpenseChart data={monthlyStats} loading={statsLoading} />
      </div>

      {/* Recent transactions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-dark">Ultimas Transacciones</h2>
          <Link
            to="/dashboard/transactions"
            className="flex items-center gap-1 text-sm text-primary hover:text-primary-700 font-medium transition-colors"
          >
            Ver todas
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <TransactionTable
          transactions={transactions}
          loading={txLoading}
          onEdit={() => {}}
          onDelete={() => {}}
          onAddClick={() => setModalOpen(true)}
        />
      </div>

      {/* Create modal */}
      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreate}
        mode="create"
      />
    </div>
  );
}
