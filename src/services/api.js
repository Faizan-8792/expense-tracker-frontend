import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' }
});

// response interceptor (optional - central error format)
api.interceptors.response.use(
  res => res,
  err => {
    // Normalize error for frontend usage
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      'Unexpected error';
    return Promise.reject({ message, status: err?.response?.status || 500, original: err });
  }
);

export const getStatus = async () => {
  const res = await api.get('/');
  return res.data;
};

export const getUsers = async () => {
  const res = await api.get('/api/users');
  return res.data;
};

export const createUser = async (payload) => {
  const res = await api.post('/api/users', payload);
  return res.data;
};

export const getExpenses = async () => {
  const res = await api.get('/api/expenses');
  return res.data;
};

export const createExpense = async (payload) => {
  const res = await api.post('/api/expenses', payload);
  return res.data;
};

export const updateExpense = async (id, payload) => {
  const res = await api.put(`/api/expenses/${id}`, payload);
  return res.data;
};

export const deleteExpense = async (id) => {
  const res = await api.delete(`/api/expenses/${id}`);
  return res.data;
};

export const deleteUser = async (id) => {
  const res = await api.delete(`/api/users/${id}`);
  return res.data;
};

export default api;
