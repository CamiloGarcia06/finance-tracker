export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export const APP_NAME = import.meta.env.VITE_APP_NAME || 'Finance Tracker';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  TRANSACTIONS: '/dashboard/transactions',
  STATS: '/dashboard/stats',
};

export const MESSAGES = {
  LOGIN_SUCCESS: 'Inicio de sesión exitoso',
  REGISTER_SUCCESS: 'Cuenta creada exitosamente',
  LOGIN_ERROR: 'Email o contraseña incorrectos',
  REGISTER_ERROR: 'No se pudo crear la cuenta',
  NETWORK_ERROR: 'Error de conexión. Verifica tu internet.',
  SERVER_ERROR: 'Error del servidor. Intenta más tarde.',
  SESSION_EXPIRED: 'Tu sesión ha expirado. Inicia sesión nuevamente.',
};
