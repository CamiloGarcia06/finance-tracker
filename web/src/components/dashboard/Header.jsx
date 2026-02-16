import { Menu, User, LogOut, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import Dropdown from '@/components/ui/Dropdown';

export default function Header({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const userInitial = user?.email?.[0]?.toUpperCase() || 'U';

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Left: hamburger + breadcrumb */}
        <div className="flex items-center gap-3">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-lg hover:bg-gray-100 lg:hidden transition-colors"
          >
            <Menu className="h-5 w-5 text-bodytext" />
          </button>
        </div>

        {/* Right: user menu */}
        <Dropdown
          position="right"
          trigger={
            <button className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-sm font-medium text-white">{userInitial}</span>
              </div>
              <span className="hidden sm:block text-sm font-medium text-dark">
                {user?.email}
              </span>
            </button>
          }
          items={[
            { label: user?.email || '', icon: User },
            { divider: true },
            { label: 'Cerrar sesion', icon: LogOut, onClick: handleLogout },
          ]}
        />
      </div>
    </header>
  );
}
