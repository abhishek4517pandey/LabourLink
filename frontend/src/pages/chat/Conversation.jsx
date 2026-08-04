import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';
import { useAuth } from '../../hooks/useAuth';
import chatService from '../../services/chat.service';
import { formatMessageTime } from './utils';

const socket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000', {
  withCredentials: true,
});

export default function Conversation() {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [chat, setChat] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState('');
  const [typingUsers, setTypingUsers] = useState([]);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const response = await chatService.getChatMessages(chatId);
        setChat(response?.data?.chat || null);
        setMessages(response?.data?.messages || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load conversation.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [chatId]);

  useEffect(() => {
    const loadUnread = async () => {
      try {
        const response = await chatService.getUnreadCount();
        setUnreadCount(response?.data?.count || 0);
      } catch (error) {
        console.error(error);
      }
    };

    loadUnread();
    socket.emit('join-chat', chatId);
    socket.emit('message-seen', { chatId });
    socket.on('receive-message', (message) => {
      setMessages((prev) => [...prev, message]);
    });
    socket.on('user-typing', ({ userId }) => {
      setTypingUsers((prev) => (prev.includes(userId) ? prev : [...prev, userId]));
    });
    socket.on('user-stop-typing', ({ userId }) => {
      setTypingUsers((prev) => prev.filter((entry) => entry !== userId));
    });
    socket.on('online-users', (ids) => setOnlineUsers(ids));
    socket.on('chat-error', ({ message }) => setError(message));

    return () => {
      socket.emit('leave-chat', chatId);
      socket.off('receive-message');
      socket.off('user-typing');
      socket.off('user-stop-typing');
      socket.off('online-users');
      socket.off('chat-error');
    };
  }, [chatId]);

  useEffect(() => {
    containerRef.current?.scrollTo({ top: containerRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const peer = useMemo(() => chat?.participants?.find((participant) => participant._id !== user?._id), [chat, user]);

  const sendMessage = async (event) => {
    event.preventDefault();
    if (!draft.trim()) return;
    socket.emit('send-message', { chatId, text: draft });
    setDraft('');
    socket.emit('stop-typing', { chatId });
  };

  const handleTyping = () => {
    socket.emit('typing', { chatId });
  };

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-600">Loading conversation...</div>;
  }

  if (error) {
    return <div className="flex min-h-screen items-center justify-center bg-slate-50 text-red-600">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-[82vh] max-w-6xl flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/40">
        <header className="flex items-center justify-between border-b border-slate-200 bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 text-white">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/chats')} className="rounded-full bg-white/15 px-3 py-2 text-sm">← Back</button>
            <div>
              <p className="font-semibold">{peer?.name || 'Conversation'}</p>
              <p className="text-sm text-blue-100">{onlineUsers.includes(peer?._id) ? 'Online now' : 'Away'}</p>
            </div>
          </div>
          <div className="rounded-full bg-white/15 px-3 py-2 text-sm">{unreadCount > 0 ? `${unreadCount} unread` : 'Ready'}</div>
        </header>

        <div ref={containerRef} className="flex-1 space-y-4 overflow-y-auto bg-slate-50 px-6 py-6">
          {messages.map((message) => {
            const isMine = message.sender?._id === user?._id || message.sender === user?._id;
            return (
              <motion.div
                key={message._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[70%] rounded-3xl px-4 py-3 shadow-sm ${isMine ? 'bg-blue-600 text-white' : 'bg-white text-slate-800'}`}>
                  <p className="text-sm leading-6">{message.text}</p>
                  <p className={`mt-2 text-[11px] ${isMine ? 'text-blue-100' : 'text-slate-400'}`}>{formatMessageTime(message.createdAt)}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <form onSubmit={sendMessage} className="border-t border-slate-200 bg-white p-4">
          <div className="mb-2 text-sm text-slate-500">{typingUsers.length > 0 ? `${typingUsers.length} user typing...` : 'Type a message'}</div>
          <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-4 py-3">
            <input
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value);
                handleTyping();
              }}
              onBlur={() => socket.emit('stop-typing', { chatId })}
              className="flex-1 bg-transparent text-sm outline-none"
              placeholder="Type your message"
            />
            <button type="submit" className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Send</button>
          </div>
        </form>
      </div>
    </div>
  );
}
