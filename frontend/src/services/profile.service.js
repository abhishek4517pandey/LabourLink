import api from './api';

export const createCustomerProfile = async (payload) => {
  const response = await api.post('/api/profile/customer', payload);
  return response.data;
};

export const getCustomerProfile = async () => {
  const response = await api.get('/api/profile/customer');
  return response.data;
};

export const updateCustomerProfile = async (payload) => {
  const response = await api.put('/api/profile/customer', payload);
  return response.data;
};

export const createWorkerProfile = async (payload) => {
  const response = await api.post('/api/profile/worker', payload);
  return response.data;
};

export const getWorkerProfile = async () => {
  const response = await api.get('/api/profile/worker');
  return response.data;
};

export const updateWorkerProfile = async (payload) => {
  const response = await api.put('/api/profile/worker', payload);
  return response.data;
};
