import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ROUTES } from '@/utils/constants';
import Layout from '@/components/layout/Layout';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate(ROUTES.HOME);
  };

  return (
    <Layout>
      <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="mt-1 text-gray-500">Bienvenido, {user?.email}</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Cerrar sesión
          </Button>
        </div>

        <Card className="text-center py-16">
          <LayoutDashboard className="h-16 w-16 text-primary-300 mx-auto mb-6" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Dashboard en construcción
          </h2>
          <p className="text-gray-500 max-w-md mx-auto">
            El dashboard completo con gráficos, estadísticas y gestión de transacciones
            se desarrollará en la siguiente fase.
          </p>
        </Card>
      </div>
    </Layout>
  );
}
