import express from 'express';
import { protect } from '../middleware/auth.middleware.js';
import {
  createOrGetChat,
  getMyChats,
  getChatMessages,
  sendMessage,
  markMessagesSeen,
  getUnreadCount,
} from '../controllers/chatController.js';

const router = express.Router();

router.get('/', protect, getMyChats);
router.get('/unread', protect, getUnreadCount);
router.post('/create', protect, createOrGetChat);
router.get('/:chatId/messages', protect, getChatMessages);
router.post('/messages', protect, sendMessage);
router.post('/:chatId/seen', protect, markMessagesSeen);

export default router;
