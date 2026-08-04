import api from './api';

export const createService = async (payload) => {
  const response = await api.post('/api/services', payload);
  return response.data;
};

export const getMyServices = async () => {
  const response = await api.get('/api/services');
  return response.data;
};

export const getServiceById = async (id) => {
  const response = await api.get(`/api/services/${id}`);
  return response.data;
};

export const updateService = async (id, payload) => {
  const response = await api.put(`/api/services/${id}`, payload);
  return response.data;
};

export const deleteService = async (id) => {
  const response = await api.delete(`/api/services/${id}`);
  return response.data;
};
