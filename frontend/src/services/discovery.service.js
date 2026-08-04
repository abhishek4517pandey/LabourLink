import api from './api';

export const getDiscoveryServices = async (params = {}) => {
  const response = await api.get('/api/discovery/services', { params });
  return response.data.data;
};

export const getDiscoveryServiceById = async (id) => {
  const response = await api.get(`/api/discovery/services/${id}`);
  return response.data.data;
};

export const getDiscoveryWorkerProfile = async (id) => {
  const response = await api.get(`/api/discovery/workers/${id}/profile`);
  return response.data.data;
};
