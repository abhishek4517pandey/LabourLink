import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import chatService from '../../services/chat.service';
import { formatMessageTime } from './utils';

export default function Chats() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const response = await chatService.getMyChats();
        setChats(response?.data?.chats || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load chats.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const conversationList = useMemo(() => chats.filter((chat) => chat.participants?.some((participant) => participant._id !== user?._id)), [chats, user]);

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-600">Loading conversations...</div>;
  }

  if (error) {
    return <div className="flex min-h-screen items-center justify-center bg-slate-50 text-red-600">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/40">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">Messages</p>
            <h1 className="mt-2 text-3xl font-semibold">Your chats</h1>
          </div>
          <div className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">{conversationList.length} active conversations</div>
        </div>

        {conversationList.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-600">
            No conversations yet. Start a chat from an accepted booking.
          </div>
        ) : (
          <div className="space-y-3">
            {conversationList.map((chat) => {
              const peer = chat.participants.find((participant) => participant._id !== user?._id);
              return (
                <motion.button
                  key={chat._id}
                  whileHover={{ y: -2, scale: 1.01 }}
                  onClick={() => navigate(`/chats/${chat._id}`)}
                  className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-lg font-semibold text-white">
                      {peer?.name?.charAt(0) || 'U'}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">{peer?.name || 'Conversation'}</p>
                      <p className="text-sm text-slate-500">{chat.lastMessagePreview || 'No messages yet'}</p>
                    </div>
                  </div>
                  <div className="text-right text-sm text-slate-500">
                    <p>{chat.lastMessageAt ? formatMessageTime(chat.lastMessageAt) : 'New'}</p>
                    {chat.lastMessage && <span className="mt-2 inline-flex rounded-full bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white">Unread</span>}
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
