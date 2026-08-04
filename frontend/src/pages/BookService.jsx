import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { FaArrowLeft, FaCalendarDay, FaLocationDot } from 'react-icons/fa6';
import { getDiscoveryServiceById } from '../services/discovery.service';
import { createBooking } from '../services/booking.service';

const initialState = {
  bookingDate: '',
  bookingTime: '',
  address: '',
  notes: '',
  price: '',
};

export default function BookService() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const loadService = async () => {
      try {
        const response = await getDiscoveryServiceById(id);
        setService(response.data?.service || null);
        setForm((current) => ({ ...current, price: response.data?.service?.price || '' }));
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load the service.');
      } finally {
        setLoading(false);
      }
    };

    loadService();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!form.bookingDate || !form.bookingTime || !form.address.trim()) {
      setError('Date, time, and address are required.');
      return;
    }

    setSubmitting(true);
    try {
      await createBooking({
        serviceId: id,
        workerId: service?.worker?._id,
        bookingDate: form.bookingDate,
        bookingTime: form.bookingTime,
        address: form.address,
        notes: form.notes,
        price: form.price,
      });
      setSuccess('Booking request submitted successfully.');
      setTimeout(() => navigate('/customer/bookings'), 800);
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to create the booking.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <button type="button" onClick={() => navigate(-1)} className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
          <FaArrowLeft /> Back
        </button>

        {loading ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-sm text-slate-600 shadow-sm">Loading service details...</div>
        ) : error && !service ? (
          <div className="rounded-[2rem] border border-red-200 bg-red-50 p-10 text-sm text-red-600 shadow-sm">{error}</div>
        ) : service ? (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Book service</p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-900">{service.serviceName}</h1>
              <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
              <div className="mt-6 space-y-3 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
                <p><span className="font-semibold text-slate-900">Provider:</span> {service.worker?.name}</p>
                <p><span className="font-semibold text-slate-900">Category:</span> {service.category}</p>
                <p><span className="font-semibold text-slate-900">Starting price:</span> ₹{service.price}</p>
                <p><span className="font-semibold text-slate-900">Service area:</span> {Array.isArray(service.serviceArea) ? service.serviceArea.join(', ') : service.serviceArea}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              {error ? <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div> : null}
              {success ? <div className="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-600">{success}</div> : null}

              <div className="grid gap-6 md:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-slate-700">
                  Booking date
                  <input type="date" name="bookingDate" value={form.bookingDate} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500" />
                </label>
                <label className="space-y-2 text-sm font-medium text-slate-700">
                  Booking time
                  <input type="time" name="bookingTime" value={form.bookingTime} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500" />
                </label>
              </div>

              <label className="mt-6 block space-y-2 text-sm font-medium text-slate-700">
                Service address
                <textarea name="address" value={form.address} onChange={handleChange} rows="4" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500" />
              </label>

              <label className="mt-6 block space-y-2 text-sm font-medium text-slate-700">
                Notes
                <textarea name="notes" value={form.notes} onChange={handleChange} rows="4" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500" placeholder="Share any specific details for the worker" />
              </label>

              <label className="mt-6 block space-y-2 text-sm font-medium text-slate-700">
                Price
                <input type="number" name="price" value={form.price} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500" />
              </label>

              <div className="mt-8 flex flex-wrap gap-3">
                <button type="submit" disabled={submitting} className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70">
                  {submitting ? 'Submitting...' : 'Confirm booking'}
                </button>
                <button type="button" onClick={() => navigate('/customer/bookings')} className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700">View bookings</button>
              </div>
            </form>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}
