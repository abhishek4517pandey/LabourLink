import api from './api';

export const registerUser = async (payload) => {
  const response = await api.post('/api/auth/register', payload);
  return response.data?.data || response.data;
};

export const loginUser = async (payload) => {
  const response = await api.post('/api/auth/login', payload);
  return response.data?.data || response.data;
};

export const requestPasswordReset = async (payload) => {
  const response = await api.post('/api/auth/forgot-password', payload);
  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post('/api/auth/logout');
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get('/api/auth/me');
  return response.data?.data || response.data;
};

export default {
  registerUser,
  loginUser,
  requestPasswordReset,
  logoutUser,
  getCurrentUser,
};
