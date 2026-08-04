import api from './api';

export const createBooking = async (payload) => {
  const response = await api.post('/api/bookings', payload);
  return response.data;
};

export const getMyBookings = async () => {
  const response = await api.get('/api/bookings/customer');
  return response.data;
};

export const getWorkerBookings = async () => {
  const response = await api.get('/api/bookings/worker');
  return response.data;
};

export const getBookingById = async (id) => {
  const response = await api.get(`/api/bookings/${id}`);
  return response.data;
};

export const updateBooking = async (id, payload) => {
  const response = await api.put(`/api/bookings/${id}`, payload);
  return response.data;
};

export const deleteBooking = async (id) => {
  const response = await api.delete(`/api/bookings/${id}`);
  return response.data;
};
