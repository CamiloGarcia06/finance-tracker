import api from './api';

const transactionService = {
  async getAll(filters = {}, page = 1, pageSize = 10) {
    const params = new URLSearchParams();
    params.set('page', page);
    params.set('page_size', pageSize);
    if (filters.type) params.set('type', filters.type);
    if (filters.category) params.set('category', filters.category);
    if (filters.dateFrom) params.set('date_from', filters.dateFrom);
    if (filters.dateTo) params.set('date_to', filters.dateTo);
    return api.get(`/transactions?${params.toString()}`);
  },

  async getById(id) {
    return api.get(`/transactions/${id}`);
  },

  async create(data) {
    return api.post('/transactions', data);
  },

  async update(id, data) {
    return api.put(`/transactions/${id}`, data);
  },

  async delete(id) {
    return api.delete(`/transactions/${id}`);
  },

  async createBulk(transactions) {
    return api.post('/transactions/bulk', { transactions });
  },
};

export default transactionService;
