import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import Chat from '../models/Chat.js';
import Message from '../models/Message.js';
import User from '../models/User.js';

const onlineUsers = new Map();

const getTokenFromCookie = (cookieHeader = '') => {
  const cookies = cookieHeader.split(';').map((item) => item.trim());
  const tokenCookie = cookies.find((item) => item.startsWith('token='));
  return tokenCookie ? tokenCookie.split('=')[1] : null;
};

export const initializeSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: env.FRONTEND_URL,
      credentials: true,
    },
  });

  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization?.replace('Bearer ', '') || getTokenFromCookie(socket.handshake.headers.cookie || '');
      if (!token) {
        return next(new Error('Authentication error'));
      }

      const decoded = jwt.verify(token, env.JWT_SECRET);
      const user = await User.findById(decoded.id).select('-password');
      if (!user) {
        return next(new Error('User not found'));
      }

      socket.user = user;
      next();
    } catch (error) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    const userId = socket.user._id.toString();
    onlineUsers.set(userId, socket.id);
    socket.join(`user:${userId}`);
    io.emit('online-users', Array.from(onlineUsers.keys()));

    socket.on('join-chat', async (chatId) => {
      socket.join(chatId);
      socket.emit('joined-chat', { chatId });
    });

    socket.on('leave-chat', (chatId) => {
      socket.leave(chatId);
    });

    socket.on('send-message', async ({ chatId, text }) => {
      try {
        if (!chatId || !text?.trim()) return;
        const chat = await Chat.findById(chatId);
        if (!chat) return;
        const message = await Message.create({ chat: chat._id, sender: userId, text: text.trim(), status: 'sent' });
        const populated = await Message.findById(message._id).populate('sender', 'name avatar role');
        await Chat.findByIdAndUpdate(chat._id, {
          lastMessage: message._id,
          lastMessageAt: new Date(),
          lastMessagePreview: text.trim().slice(0, 300),
        });
        io.to(chatId).emit('receive-message', populated);
      } catch (error) {
        socket.emit('chat-error', { message: 'Unable to send message' });
      }
    });

    socket.on('typing', ({ chatId }) => {
      socket.to(chatId).emit('user-typing', { chatId, userId });
    });

    socket.on('stop-typing', ({ chatId }) => {
      socket.to(chatId).emit('user-stop-typing', { chatId, userId });
    });

    socket.on('message-seen', async ({ chatId }) => {
      try {
        await Message.updateMany({ chat: chatId, sender: { $ne: userId } }, { $addToSet: { seenBy: userId } });
        io.to(chatId).emit('message-seen', { chatId, userId });
      } catch (error) {
        socket.emit('chat-error', { message: 'Unable to mark message as seen' });
      }
    });

    socket.on('disconnect', () => {
      onlineUsers.delete(userId);
      io.emit('online-users', Array.from(onlineUsers.keys()));
    });
  });

  return io;
};
