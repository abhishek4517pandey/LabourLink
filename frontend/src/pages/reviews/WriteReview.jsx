import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { FaStar } from 'react-icons/fa6';
import reviewService from '../../services/review.service';
import { useAuth } from '../../hooks/useAuth';

const ratingOptions = [5, 4, 3, 2, 1];

export default function WriteReview() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [images, setImages] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const canSubmit = useMemo(() => review.trim().length >= 10, [review]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const payload = {
        bookingId,
        rating,
        review,
        images: images.split(/\n|,/).map((item) => item.trim()).filter(Boolean),
      };
      await reviewService.createReview(payload);
      setSuccess('Review submitted successfully.');
      setTimeout(() => navigate('/customer/bookings'), 800);
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to submit review.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/40">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Reviews</p>
        <h1 className="mt-2 text-3xl font-semibold">Write a review</h1>
        <p className="mt-3 text-slate-600">Share your experience for this completed booking and help other customers make confident decisions.</p>

        <motion.form initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Your rating</label>
            <div className="flex gap-2">
              {ratingOptions.map((option) => (
                <button key={option} type="button" onClick={() => setRating(option)} className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${rating === option ? 'border-blue-600 bg-blue-600 text-white' : 'border-slate-200 bg-slate-50 text-slate-600'}`}>
                  {option} <FaStar className="ml-1 inline h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Review</label>
            <textarea value={review} onChange={(event) => setReview(event.target.value)} rows="6" placeholder="Describe the quality, punctuality, professionalism, and overall experience." className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500" />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Image URLs (optional)</label>
            <textarea value={images} onChange={(event) => setImages(event.target.value)} rows="3" placeholder="Paste image URLs separated by commas or new lines" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500" />
          </div>

          {error ? <p className="rounded-2xl bg-red-50 p-3 text-sm text-red-600">{error}</p> : null}
          {success ? <p className="rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-600">{success}</p> : null}

          <button type="submit" disabled={loading || !canSubmit} className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? 'Submitting...' : 'Submit review'}
          </button>
        </motion.form>
      </div>
    </div>
  );
}
