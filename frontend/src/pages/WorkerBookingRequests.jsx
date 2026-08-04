import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaCheck, FaXmark, FaCalendarDay, FaLocationDot, FaMoneyBillWave } from 'react-icons/fa6';
import { getWorkerBookings, updateBooking } from '../services/booking.service';

export default function WorkerBookingRequests() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [savingId, setSavingId] = useState('');

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const response = await getWorkerBookings();
        setBookings(response.data?.bookings || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load booking requests.');
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, []);

  const updateStatus = async (bookingId, status) => {
    setSavingId(bookingId);
    try {
      await updateBooking(bookingId, { status });
      setBookings((current) => current.map((booking) => booking._id === bookingId ? { ...booking, status } : booking));
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to update booking.');
    } finally {
      setSavingId('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Bookings</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Worker booking requests</h1>
        </div>

        {loading ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-sm text-slate-600 shadow-sm">Loading requests...</div>
        ) : error ? (
          <div className="rounded-[2rem] border border-red-200 bg-red-50 p-10 text-sm text-red-600 shadow-sm">{error}</div>
        ) : bookings.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600 shadow-sm">No booking requests at the moment.</div>
        ) : (
          <div className="grid gap-6">
            {bookings.map((booking) => (
              <motion.article key={booking._id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">{booking.service?.category}</p>
                    <h2 className="mt-2 text-2xl font-semibold text-slate-900">{booking.service?.serviceName}</h2>
                    <p className="mt-3 text-sm text-slate-600">Customer: {booking.customer?.name}</p>
                  </div>
                  <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">{booking.status}</div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                    <p className="flex items-center gap-2 font-semibold text-slate-900"><FaCalendarDay className="text-blue-600" /> Schedule</p>
                    <p className="mt-2">{new Date(booking.bookingDate).toLocaleDateString()}</p>
                    <p className="mt-1">{booking.bookingTime}</p>
                  </div>
                  <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                    <p className="flex items-center gap-2 font-semibold text-slate-900"><FaLocationDot className="text-blue-600" /> Address</p>
                    <p className="mt-2">{booking.address}</p>
                  </div>
                  <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
                    <p className="flex items-center gap-2 font-semibold text-slate-900"><FaMoneyBillWave className="text-blue-600" /> Price</p>
                    <p className="mt-2">₹{booking.price}</p>
                    <p className="mt-1">{booking.paymentStatus}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" disabled={savingId === booking._id} onClick={() => updateStatus(booking._id, 'Accepted')} className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70">
                    <span className="inline-flex items-center gap-2"><FaCheck /> Accept</span>
                  </button>
                  <button type="button" disabled={savingId === booking._id} onClick={() => updateStatus(booking._id, 'Rejected')} className="rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70">
                    <span className="inline-flex items-center gap-2"><FaXmark /> Reject</span>
                  </button>
                  <button type="button" onClick={() => navigate(`/bookings/${booking._id}`)} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">View details</button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
