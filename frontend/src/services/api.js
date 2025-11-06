import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const userId = localStorage.getItem('userId');
  if (userId) {
    config.headers['user-id'] = userId;
  }
  return config;
});

// ==================== AUTH ====================
export const register = async (userData) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  if (response.data.user) {
    localStorage.setItem('userId', response.data.user.id);
    localStorage.setItem('user', JSON.stringify(response.data.user));
  }
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('userId');
  localStorage.removeItem('user');
};

export const getProfile = async () => {
  const response = await api.get('/auth/profile');
  return response.data;
};

// ==================== TRANSACCIONES ====================
export const transfer = async (data) => {
  const response = await api.post('/transactions/transfer', data);
  return response.data;
};

export const deposit = async (data) => {
  const response = await api.post('/transactions/deposit', data);
  return response.data;
};

export const withdraw = async (data) => {
  const response = await api.post('/transactions/withdraw', data);
  return response.data;
};

export const getTransactions = async () => {
  const response = await api.get('/transactions');
  return response.data;
};

// ==================== PRÉSTAMOS ====================
export const requestLoan = async (data) => {
  const response = await api.post('/loans/request', data);
  return response.data;
};

export const getLoans = async () => {
  const response = await api.get('/loans');
  return response.data;
};

// ==================== REPORTES ====================
export const getReports = async () => {
  const response = await api.get('/reports');
  return response.data;
};

export default api;
