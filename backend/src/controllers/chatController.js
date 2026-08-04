import Chat from '../models/Chat.js';
import Message from '../models/Message.js';
import Booking from '../models/Booking.js';
import User from '../models/User.js';

const createError = (message, status = 400) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const isParticipant = (chat, userId) => {
  const participantIds = chat.participants.map((participant) => participant.toString());
  return participantIds.includes(userId.toString());
};

export const getMyChats = async (req, res, next) => {
  try {
    const chats = await Chat.find({ participants: req.user._id })
      .populate('participants', 'name avatar role')
      .populate('booking', 'status service')
      .populate({ path: 'lastMessage', populate: { path: 'sender', select: 'name avatar' } })
      .sort({ lastMessageAt: -1, createdAt: -1 });

    const payload = chats.map((chat) => ({
      _id: chat._id,
      participants: chat.participants,
      booking: chat.booking,
      lastMessage: chat.lastMessage,
      lastMessageAt: chat.lastMessageAt,
      lastMessagePreview: chat.lastMessagePreview,
      createdAt: chat.createdAt,
      updatedAt: chat.updatedAt,
    }));

    res.status(200).json({ success: true, data: { chats: payload } });
  } catch (error) {
    next(error);
  }
};

export const getChatMessages = async (req, res, next) => {
  try {
    const chat = await Chat.findById(req.params.chatId).populate('participants', 'name avatar role');

    if (!chat) {
      return next(createError('Chat not found', 404));
    }

    if (!isParticipant(chat, req.user._id)) {
      return next(createError('Access denied for this chat', 403));
    }

    const messages = await Message.find({ chat: chat._id })
      .populate('sender', 'name avatar role')
      .sort({ createdAt: 1 });

    res.status(200).json({ success: true, data: { chat, messages } });
  } catch (error) {
    next(error);
  }
};

export const createOrGetChat = async (req, res, next) => {
  try {
    const { bookingId } = req.body;

    if (!bookingId) {
      return next(createError('Booking id is required', 400));
    }

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return next(createError('Booking not found', 404));
    }

    const isAllowed = [booking.customer.toString(), booking.worker.toString()].includes(req.user._id.toString());
    if (!isAllowed) {
      return next(createError('Access denied for this booking', 403));
    }

    const activeStatuses = ['Accepted', 'In Progress', 'Completed'];
    if (!activeStatuses.includes(booking.status)) {
      return next(createError('Chat is not available for this booking', 400));
    }

    let chat = await Chat.findOne({ booking: booking._id });

    if (!chat) {
      const participants = [booking.customer, booking.worker];
      chat = await Chat.create({
        participants,
        booking: booking._id,
        lastMessageAt: new Date(),
      });
    }

    const populatedChat = await Chat.findById(chat._id)
      .populate('participants', 'name avatar role')
      .populate('booking', 'status service');

    res.status(200).json({ success: true, data: { chat: populatedChat } });
  } catch (error) {
    next(error);
  }
};

export const sendMessage = async (req, res, next) => {
  try {
    const { chatId, text } = req.body;

    if (!chatId || !text?.trim()) {
      return next(createError('Chat id and message text are required', 400));
    }

    const chat = await Chat.findById(chatId);

    if (!chat) {
      return next(createError('Chat not found', 404));
    }

    if (!isParticipant(chat, req.user._id)) {
      return next(createError('Access denied for this chat', 403));
    }

    const message = await Message.create({
      chat: chat._id,
      sender: req.user._id,
      text: text.trim(),
      status: 'sent',
    });

    await Chat.findByIdAndUpdate(chat._id, {
      lastMessage: message._id,
      lastMessageAt: new Date(),
      lastMessagePreview: text.trim().slice(0, 300),
    });

    const populatedMessage = await Message.findById(message._id).populate('sender', 'name avatar role');

    res.status(201).json({ success: true, data: { message: populatedMessage } });
  } catch (error) {
    next(error);
  }
};

export const markMessagesSeen = async (req, res, next) => {
  try {
    const { chatId } = req.params;
    const chat = await Chat.findById(chatId);

    if (!chat) {
      return next(createError('Chat not found', 404));
    }

    if (!isParticipant(chat, req.user._id)) {
      return next(createError('Access denied for this chat', 403));
    }

    const messages = await Message.updateMany(
      { chat: chat._id, sender: { $ne: req.user._id }, seenBy: { $ne: req.user._id } },
      { $addToSet: { seenBy: req.user._id } }
    );

    res.status(200).json({ success: true, data: { updated: messages.modifiedCount } });
  } catch (error) {
    next(error);
  }
};

export const getUnreadCount = async (req, res, next) => {
  try {
    const chats = await Chat.find({ participants: req.user._id });
    const chatIds = chats.map((chat) => chat._id);

    const count = await Message.countDocuments({
      chat: { $in: chatIds },
      sender: { $ne: req.user._id },
      seenBy: { $ne: req.user._id },
    });

    res.status(200).json({ success: true, data: { count } });
  } catch (error) {
    next(error);
  }
};
