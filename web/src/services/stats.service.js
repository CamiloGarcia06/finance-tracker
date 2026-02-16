import api from './api';

const statsService = {
  async getBalance() {
    return api.get('/stats/balance');
  },

  async getSummary(dateFrom, dateTo) {
    const params = new URLSearchParams();
    if (dateFrom) params.set('date_from', dateFrom);
    if (dateTo) params.set('date_to', dateTo);
    const qs = params.toString();
    return api.get(`/stats/summary${qs ? `?${qs}` : ''}`);
  },

  async getMonthlyStats(months = 6) {
    return api.get(`/stats/monthly?months=${months}`);
  },

  async getCategoryStats(type = 'egreso', dateFrom, dateTo) {
    const params = new URLSearchParams();
    params.set('type', type);
    if (dateFrom) params.set('date_from', dateFrom);
    if (dateTo) params.set('date_to', dateTo);
    return api.get(`/stats/categories?${params.toString()}`);
  },
};

export default statsService;
