import { Link } from 'react-router-dom';
import { Wallet } from 'lucide-react';
import RegisterForm from '@/components/auth/RegisterForm';
import { ROUTES } from '@/utils/constants';

export default function Register() {
  return (
    <div className="min-h-screen flex">
      {/* Left panel - decorative */}
      <div className="hidden lg:flex lg:w-1/2 gradient-primary relative items-center justify-center p-12">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-secondary/10 blur-3xl" />
        </div>
        <div className="relative text-center max-w-md">
          <div className="inline-flex items-center gap-3 mb-8">
            <Wallet className="h-10 w-10 text-white" />
            <span className="text-3xl font-bold text-white">
              Finance Tracker
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Comienza tu viaje financiero
          </h2>
          <p className="text-white/60 leading-relaxed">
            Crea tu cuenta gratuita y toma el control de tus finanzas personales
            desde hoy.
          </p>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-white">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <Link to={ROUTES.HOME} className="inline-flex items-center gap-2">
              <Wallet className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold gradient-text">
                Finance Tracker
              </span>
            </Link>
          </div>
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
