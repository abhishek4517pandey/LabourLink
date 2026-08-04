import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { FaArrowLeft, FaCalendarDay, FaLocationDot, FaMoneyBillWave, FaUserTie } from 'react-icons/fa6';
import { getBookingById, updateBooking } from '../services/booking.service';
import chatService from '../services/chat.service';

const statusOptions = ['Pending', 'Accepted', 'Rejected', 'In Progress', 'Completed', 'Cancelled'];
const paymentStatusOptions = ['Pending', 'Paid', 'Failed', 'Refunded'];

export default function BookingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [chatLoading, setChatLoading] = useState(false);
  const [error, setError] = useState('');
  const [chatMessage, setChatMessage] = useState('');
  const [form, setForm] = useState({ status: '', paymentStatus: '', notes: '' });

  useEffect(() => {
    const loadBooking = async () => {
      try {
        const response = await getBookingById(id);
        const currentBooking = response.data?.booking;
        setBooking(currentBooking);
        setForm({
          status: currentBooking?.status || '',
          paymentStatus: currentBooking?.paymentStatus || '',
          notes: currentBooking?.notes || '',
        });
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load booking.');
      } finally {
        setLoading(false);
      }
    };

    loadBooking();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await updateBooking(id, form);
      setBooking(response.data?.booking || booking);
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to update the booking.');
    } finally {
      setSaving(false);
    }
  };

  const handleOpenChat = async () => {
    try {
      setChatLoading(true);
      setChatMessage('');
      const response = await chatService.createOrGetChat(id);
      navigate(`/chats/${response?.data?.chat?._id}`);
    } catch (err) {
      setChatMessage(err?.response?.data?.message || 'Unable to open chat.');
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <button type="button" onClick={() => navigate(-1)} className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
          <FaArrowLeft /> Back
        </button>

        {loading ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-sm text-slate-600 shadow-sm">Loading booking details...</div>
        ) : error ? (
          <div className="rounded-[2rem] border border-red-200 bg-red-50 p-10 text-sm text-red-600 shadow-sm">{error}</div>
        ) : booking ? (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Booking details</p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900">{booking.service?.serviceName}</h1>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                  <p className="flex items-center gap-2 font-semibold text-slate-900"><FaCalendarDay className="text-blue-600" /> Schedule</p>
                  <p className="mt-2">{new Date(booking.bookingDate).toLocaleDateString()}</p>
                  <p className="mt-1">{booking.bookingTime}</p>
                </div>
                <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                  <p className="flex items-center gap-2 font-semibold text-slate-900"><FaMoneyBillWave className="text-blue-600" /> Price</p>
                  <p className="mt-2">₹{booking.price}</p>
                  <p className="mt-1">{booking.paymentStatus}</p>
                </div>
              </div>
              <div className="mt-6 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                <p className="flex items-center gap-2 font-semibold text-slate-900"><FaLocationDot className="text-blue-600" /> Address</p>
                <p className="mt-2">{booking.address}</p>
              </div>
              <div className="mt-6 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                <p className="flex items-center gap-2 font-semibold text-slate-900"><FaUserTie className="text-blue-600" /> Participants</p>
                <p className="mt-2">Customer: {booking.customer?.name}</p>
                <p className="mt-1">Worker: {booking.worker?.name}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <div className="space-y-6">
                <label className="block space-y-2 text-sm font-medium text-slate-700">
                  Status
                  <select name="status" value={form.status} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500">
                    {statusOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                </label>

                <label className="block space-y-2 text-sm font-medium text-slate-700">
                  Payment status
                  <select name="paymentStatus" value={form.paymentStatus} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500">
                    {paymentStatusOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                </label>

                <label className="block space-y-2 text-sm font-medium text-slate-700">
                  Notes
                  <textarea name="notes" value={form.notes} onChange={handleChange} rows="5" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500" />
                </label>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button type="submit" disabled={saving} className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70">
                  {saving ? 'Saving...' : 'Update booking'}
                </button>
                <button type="button" disabled={chatLoading || !booking?._id} onClick={handleOpenChat} className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-60">
                  {chatLoading ? 'Opening chat...' : 'Open chat'}
                </button>
              </div>
              {chatMessage ? <p className="mt-3 text-sm text-red-600">{chatMessage}</p> : null}
            </form>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}
