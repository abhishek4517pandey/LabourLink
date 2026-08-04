import api from './api';

export const createReview = async (payload) => {
  const response = await api.post('/api/reviews', payload);
  return response.data;
};

export const getReviewsForWorker = async (workerId) => {
  const response = await api.get(`/api/reviews/worker/${workerId}`);
  return response.data;
};

export const getReviewsForService = async (serviceId) => {
  const response = await api.get(`/api/reviews/service/${serviceId}`);
  return response.data;
};

export const getReviewByBooking = async (bookingId) => {
  const response = await api.get(`/api/reviews/booking/${bookingId}`);
  return response.data;
};

export const updateReview = async (id, payload) => {
  const response = await api.put(`/api/reviews/${id}`, payload);
  return response.data;
};

export const deleteReview = async (id) => {
  const response = await api.delete(`/api/reviews/${id}`);
  return response.data;
};

export default {
  createReview,
  getReviewsForWorker,
  getReviewsForService,
  getReviewByBooking,
  updateReview,
  deleteReview,
};
