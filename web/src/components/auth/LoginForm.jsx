import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ROUTES } from '@/utils/constants';
import { validateEmail, validateRequired } from '@/utils/validators';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Alert from '@/components/ui/Alert';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    const newErrors = {};
    if (!validateRequired(email)) newErrors.email = 'El email es requerido';
    else if (!validateEmail(email)) newErrors.email = 'Ingresa un email valido';
    if (!validateRequired(password))
      newErrors.password = 'La contrasena es requerida';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);
    try {
      const result = await login(email, password);
      if (result.success) {
        navigate(ROUTES.DASHBOARD);
      } else {
        setApiError(result.error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-dark">Iniciar Sesion</h1>
        <p className="mt-2 text-bodytext">Ingresa a tu cuenta para continuar</p>
      </div>

      {apiError && (
        <Alert
          type="error"
          message={apiError}
          onClose={() => setApiError('')}
          className="mb-6"
        />
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email"
          type="email"
          icon={Mail}
          placeholder="tu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          autoComplete="email"
        />
        <Input
          label="Contrasena"
          type="password"
          icon={Lock}
          placeholder="********"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="current-password"
        />

        <div className="flex justify-end">
          <a
            href="#"
            className="text-sm text-primary hover:text-primary-700 font-medium"
          >
            Olvidaste tu contrasena?
          </a>
        </div>

        <Button type="submit" variant="primary" fullWidth isLoading={isLoading}>
          Iniciar Sesion
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-bodytext">
        No tienes cuenta?{' '}
        <Link
          to={ROUTES.REGISTER}
          className="text-primary hover:text-primary-700 font-semibold"
        >
          Registrate
        </Link>
      </p>
    </div>
  );
}
