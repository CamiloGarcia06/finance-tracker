import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ROUTES } from '@/utils/constants';
import { validateEmail, validatePassword, validateRequired } from '@/utils/validators';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Alert from '@/components/ui/Alert';

export default function RegisterForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    const newErrors = {};
    if (!validateRequired(email)) newErrors.email = 'El email es requerido';
    else if (!validateEmail(email)) newErrors.email = 'Ingresa un email válido';

    const passCheck = validatePassword(password);
    if (!validateRequired(password)) newErrors.password = 'La contraseña es requerida';
    else if (!passCheck.valid) newErrors.password = passCheck.message;

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);
    try {
      const result = await register(email, password);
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
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Crear Cuenta</h1>
        <p className="mt-2 text-gray-500">Regístrate para comenzar a gestionar tus finanzas</p>
      </div>

      {apiError && (
        <Alert type="error" message={apiError} onClose={() => setApiError('')} className="mb-6" />
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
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
          label="Contraseña"
          type="password"
          icon={Lock}
          placeholder="Mínimo 8 caracteres"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="new-password"
        />
        <Input
          label="Confirmar Contraseña"
          type="password"
          icon={Lock}
          placeholder="Repite tu contraseña"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        <Button type="submit" variant="primary" fullWidth isLoading={isLoading}>
          Registrarse
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-500">
        ¿Ya tienes cuenta?{' '}
        <Link to={ROUTES.LOGIN} className="text-primary-600 hover:text-primary-700 font-semibold">
          Inicia sesión
        </Link>
      </p>
    </div>
  );
}
