import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaCalendarDay, FaLocationDot, FaClock, FaMoneyBillWave } from 'react-icons/fa6';
import { getMyBookings } from '../services/booking.service';

export default function MyBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const response = await getMyBookings();
        setBookings(response.data?.bookings || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load bookings.');
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Bookings</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">My bookings</h1>
          </div>
          <button type="button" onClick={() => navigate('/services')} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">Browse services</button>
        </div>

        {loading ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-sm text-slate-600 shadow-sm">Loading bookings...</div>
        ) : error ? (
          <div className="rounded-[2rem] border border-red-200 bg-red-50 p-10 text-sm text-red-600 shadow-sm">{error}</div>
        ) : bookings.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-600 shadow-sm">You have no bookings yet.</div>
        ) : (
          <div className="grid gap-6">
            {bookings.map((booking) => (
              <motion.article key={booking._id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">{booking.service?.category}</p>
                    <h2 className="mt-2 text-2xl font-semibold text-slate-900">{booking.service?.serviceName}</h2>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{booking.notes || 'No notes provided.'}</p>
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
                    <p className="flex items-center gap-2 font-semibold text-slate-900"><FaMoneyBillWave className="text-blue-600" /> Payment</p>
                    <p className="mt-2">₹{booking.price}</p>
                    <p className="mt-1">{booking.paymentStatus}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" onClick={() => navigate(`/customer/bookings/${booking._id}`)} className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white">View details</button>
                  <button type="button" onClick={() => navigate(`/services/${booking.service?._id}`)} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">View service</button>
                  {booking.status === 'Completed' ? <button type="button" onClick={() => navigate(`/reviews/write/${booking._id}`)} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">Write review</button> : null}
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
