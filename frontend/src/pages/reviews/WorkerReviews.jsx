import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';
import { FaStar } from 'react-icons/fa6';
import reviewService from '../../services/review.service';

export default function WorkerReviews() {
  const { workerId } = useParams();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const response = await reviewService.getReviewsForWorker(workerId);
        setReviews(response?.data?.reviews || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load reviews.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [workerId]);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/40">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Reviews</p>
        <h1 className="mt-2 text-3xl font-semibold">Worker reviews</h1>

        {loading ? (
          <div className="mt-8 rounded-2xl bg-slate-50 p-8 text-slate-600">Loading reviews...</div>
        ) : error ? (
          <div className="mt-8 rounded-2xl bg-red-50 p-8 text-red-600">{error}</div>
        ) : reviews.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-slate-600">No reviews yet for this worker.</div>
        ) : (
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {reviews.map((review) => (
              <motion.article key={review._id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{review.customerId?.name || 'Customer'}</p>
                    <p className="text-sm text-slate-500">{review.serviceId?.serviceName || 'Service'}</p>
                  </div>
                  <div className="rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700">
                    {review.rating} <FaStar className="ml-1 inline h-3.5 w-3.5" />
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{review.review}</p>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
