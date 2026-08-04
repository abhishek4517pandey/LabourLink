import api from './api';

export const getMyChats = async () => {
  const response = await api.get('/api/chats');
  return response.data;
};

export const getChatMessages = async (chatId) => {
  const response = await api.get(`/api/chats/${chatId}/messages`);
  return response.data;
};

export const createOrGetChat = async (bookingId) => {
  const response = await api.post('/api/chats/create', { bookingId });
  return response.data;
};

export const sendChatMessage = async (payload) => {
  const response = await api.post('/api/chats/messages', payload);
  return response.data;
};

export const markMessagesSeen = async (chatId) => {
  const response = await api.post(`/api/chats/${chatId}/seen`);
  return response.data;
};

export const getUnreadCount = async () => {
  const response = await api.get('/api/chats/unread');
  return response.data;
};

export default {
  getMyChats,
  getChatMessages,
  createOrGetChat,
  sendChatMessage,
  markMessagesSeen,
  getUnreadCount,
};
