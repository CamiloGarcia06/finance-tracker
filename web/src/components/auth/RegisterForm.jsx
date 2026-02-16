import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ROUTES } from '@/utils/constants';
import {
  validateEmail,
  validatePassword,
  validateRequired,
} from '@/utils/validators';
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
    else if (!validateEmail(email))
      newErrors.email = 'Ingresa un email valido';

    const passCheck = validatePassword(password);
    if (!validateRequired(password))
      newErrors.password = 'La contrasena es requerida';
    else if (!passCheck.valid) newErrors.password = passCheck.message;

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Las contrasenas no coinciden';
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
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-dark">Crear Cuenta</h1>
        <p className="mt-2 text-bodytext">
          Registrate para gestionar tus finanzas
        </p>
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
          placeholder="Minimo 8 caracteres"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          autoComplete="new-password"
        />
        <Input
          label="Confirmar Contrasena"
          type="password"
          icon={Lock}
          placeholder="Repite tu contrasena"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        <Button type="submit" variant="primary" fullWidth isLoading={isLoading}>
          Registrarse
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-bodytext">
        Ya tienes cuenta?{' '}
        <Link
          to={ROUTES.LOGIN}
          className="text-primary hover:text-primary-700 font-semibold"
        >
          Inicia sesion
        </Link>
      </p>
    </div>
  );
}
