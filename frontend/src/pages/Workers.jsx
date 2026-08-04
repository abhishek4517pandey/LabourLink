import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMapLocation, FaStar, FaHeart } from 'react-icons/fa6';
import Breadcrumbs from '../components/Breadcrumbs';

const workers = [
  { id: '650000000000000000000001', name: 'Ayesha Khan', service: 'Home Cleaning Expert', rating: 4.9, reviews: 132, location: 'Bangalore', price: '₹450/hr' },
  { id: '650000000000000000000002', name: 'Rohit Mehra', service: 'Electrical Repair Specialist', rating: 4.8, reviews: 98, location: 'Pune', price: '₹520/hr' },
  { id: '650000000000000000000003', name: 'Priya Sharma', service: 'Plumbing Pro', rating: 4.9, reviews: 110, location: 'Delhi', price: '₹480/hr' },
  { id: '650000000000000000000004', name: 'Neha Gupta', service: 'Interior Painter', rating: 4.7, reviews: 89, location: 'Mumbai', price: '₹575/hr' },
];

export default function Workers() {
  const navigate = useNavigate();
  const highlight = useMemo(
    () => ({ background: 'bg-gradient-to-r from-slate-950 to-slate-900' }),
    []
  );

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <Breadcrumbs />

        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Saved workers</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">Trusted professionals near you</h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">Browse top-rated workers, view their profiles, and book the right specialist for your next home job.</p>
            </div>
            <button type="button" onClick={() => navigate('/services')} className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
              Browse services
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {workers.map((worker) => (
            <button
              key={worker.id}
              type="button"
              onClick={() => navigate(`/workers/${worker.id}`)}
              className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">{worker.service}</p>
                  <h2 className="mt-3 text-xl font-semibold text-slate-900">{worker.name}</h2>
                </div>
                <span className="rounded-3xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">{worker.price}</span>
              </div>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <p className="flex items-center gap-2"><FaMapMarkerAlt className="h-4 w-4 text-blue-600" /> {worker.location}</p>
                <p className="flex items-center gap-2"><FaStar className="h-4 w-4 text-amber-500" /> {worker.rating} rating</p>
                <p className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-slate-700"><FaHeart className="h-3.5 w-3.5" /> {worker.reviews} reviews</p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm font-semibold text-blue-600">View profile</span>
                <span className="text-sm font-medium text-slate-900">→</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
