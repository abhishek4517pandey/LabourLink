import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaLocationDot, FaStar, FaCalendarDay, FaUserTie, FaShieldHalved, FaWallet } from 'react-icons/fa6';
import { getDiscoveryServiceById } from '../services/discovery.service';

export default function ServiceDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadService = async () => {
      try {
        const response = await getDiscoveryServiceById(id);
        setService(response?.service || null);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load the service.');
      } finally {
        setLoading(false);
      }
    };

    loadService();
  }, [id]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <button type="button" onClick={() => navigate(-1)} className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">
          <FaArrowLeft /> Back
        </button>

        {loading ? (
          <div className="mt-6 rounded-[2rem] border border-slate-800 bg-slate-900 p-10 text-sm text-slate-400 shadow-xl shadow-slate-950/40">Loading premium service details...</div>
        ) : error ? (
          <div className="mt-6 rounded-[2rem] border border-rose-700 bg-rose-950/20 p-10 text-sm text-rose-200 shadow-xl shadow-rose-950/20">{error}</div>
        ) : service ? (
          <div className="space-y-8">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }} className="overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900 shadow-2xl shadow-slate-950/40">
              <div className="grid gap-0 lg:grid-cols-[1.1fr_0.85fr]">
                <div className="h-96 bg-slate-950">
                  {service.images?.[0] ? <img src={service.images[0]} alt={service.serviceName} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center text-3xl font-semibold text-slate-100">{service.serviceName}</div>}
                </div>
                <div className="p-10">
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-blue-200 shadow-sm shadow-blue-950/20">{service.category}</div>
                  <h1 className="mt-6 text-4xl font-semibold text-white">{service.serviceName}</h1>
                  <p className="mt-5 text-base leading-8 text-slate-300">{service.description}</p>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950/90 p-5 text-sm text-slate-300">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Service area</p>
                      <p className="mt-2 text-lg font-semibold text-white">{Array.isArray(service.serviceArea) ? service.serviceArea.join(', ') : service.serviceArea}</p>
                    </div>
                    <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950/90 p-5 text-sm text-slate-300">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Availability</p>
                      <p className="mt-2 text-lg font-semibold text-white">{service.availability}</p>
                    </div>
                    <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950/90 p-5 text-sm text-slate-300">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Experience</p>
                      <p className="mt-2 text-lg font-semibold text-white">{service.experience} years</p>
                    </div>
                    <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950/90 p-5 text-sm text-slate-300">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Price</p>
                      <p className="mt-2 text-lg font-semibold text-white">₹{service.price}</p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link to={`/services/${service._id}/book`} className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                      Book this service
                    </Link>
                    <button type="button" onClick={() => navigate(`/workers/${service.worker?._id}`)} className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300">
                      View worker profile
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="grid gap-6 xl:grid-cols-[0.95fr_0.95fr]">
              <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: 0.05 }} className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8 shadow-2xl shadow-slate-950/40">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Provider</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">{service.worker?.name || 'Verified professional'}</h2>
                  </div>
                  <div className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-200">{service.worker?.profession || 'Expert service provider'}</div>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.75rem] bg-slate-950/70 p-5 text-sm text-slate-300">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Rating</p>
                    <p className="mt-2 text-2xl font-semibold text-white"><FaStar className="mr-2 inline h-5 w-5 text-amber-400" />{service.worker?.rating?.toFixed(1) || '0.0'}</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-slate-950/70 p-5 text-sm text-slate-300">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Jobs completed</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{service.worker?.totalJobs || 0}</p>
                  </div>
                </div>
                <div className="mt-6 space-y-4 text-sm text-slate-300">
                  <p>{service.worker?.bio || 'This worker is committed to delivering premium service with attention to detail and fast, dependable results.'}</p>
                  <div className="flex flex-wrap gap-3">
                    {service.worker?.skills?.slice(0, 6).map((skill) => (
                      <span key={skill} className="rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1 text-slate-200">{skill}</span>
                    ))}
                  </div>
                </div>
              </motion.section>

              <motion.aside initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: 0.08 }} className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8 shadow-2xl shadow-slate-950/40">
                <h2 className="text-2xl font-semibold text-white">Quick summary</h2>
                <div className="mt-6 space-y-4 text-sm text-slate-300">
                  <div className="rounded-[1.75rem] bg-slate-950/70 p-5">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Area covered</p>
                    <p className="mt-2 text-base font-semibold text-white">{Array.isArray(service.worker?.serviceArea) ? service.worker.serviceArea.join(', ') : service.worker?.serviceArea}</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-slate-950/70 p-5">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Verification</p>
                    <p className="mt-2 flex items-center gap-2 text-base font-semibold text-white"><FaShieldCheck className="h-4 w-4 text-cyan-400" /> Verified profile</p>
                  </div>
                  <div className="rounded-[1.75rem] bg-slate-950/70 p-5">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Payment</p>
                    <p className="mt-2 flex items-center gap-2 text-base font-semibold text-white"><FaWallet className="h-4 w-4 text-cyan-400" /> Secure checkout</p>
                  </div>
                </div>
              </motion.aside>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
