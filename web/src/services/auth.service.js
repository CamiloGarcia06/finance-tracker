import api from './api';

const authService = {
  /**
   * Inicia sesión con email y contraseña.
   * @param {string} email
   * @param {string} password
   * @returns {Promise<{ success: boolean, user?: object, error?: string }>}
   */
  async login(email, password) {
    try {
      const params = new URLSearchParams();
      params.append('username', email);
      params.append('password', password);

      const data = await api.post('/auth/login', params, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });

      localStorage.setItem('token', data.access_token);
      const user = await this.getCurrentUser();
      return { success: true, user };
    } catch (error) {
      const message =
        error.response?.data?.detail || 'Email o contraseña incorrectos';
      return { success: false, error: message };
    }
  },

  /**
   * Registra un nuevo usuario y hace login automáticamente.
   * @param {string} email
   * @param {string} password
   * @returns {Promise<{ success: boolean, user?: object, error?: string }>}
   */
  async register(email, password) {
    try {
      await api.post('/auth/register', { email, password });
      return await this.login(email, password);
    } catch (error) {
      const detail = error.response?.data?.detail;
      const message =
        typeof detail === 'string'
          ? detail
          : 'No se pudo crear la cuenta. Intenta con otro email.';
      return { success: false, error: message };
    }
  },

  /** Cierra la sesión actual. */
  logout() {
    localStorage.removeItem('token');
  },

  /**
   * Obtiene el usuario autenticado actual.
   * @returns {Promise<object|null>}
   */
  async getCurrentUser() {
    try {
      return await api.get('/auth/me');
    } catch {
      return null;
    }
  },

  /** @returns {boolean} */
  isAuthenticated() {
    return !!localStorage.getItem('token');
  },

  /** @returns {string|null} */
  getToken() {
    return localStorage.getItem('token');
  },
};

export default authService;
