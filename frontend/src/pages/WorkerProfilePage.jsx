import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaLocationDot, FaBriefcase, FaStar, FaUserTie, FaBookOpen, FaShieldHalved } from 'react-icons/fa6';
import { getDiscoveryServices, getDiscoveryWorkerProfile } from '../services/discovery.service';

export default function WorkerProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await getDiscoveryWorkerProfile(id);
        setProfile(response?.profile || null);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load worker profile.');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [id]);

  useEffect(() => {
    const loadServices = async () => {
      setServicesLoading(true);
      try {
        const response = await getDiscoveryServices({ workerId: id, page: 1, limit: 6, sortBy: 'recent' });
        setServices(response?.services || []);
      } catch {
        setServices([]);
      } finally {
        setServicesLoading(false);
      }
    };

    loadServices();
  }, [id]);

  const firstService = services[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <button type="button" onClick={() => navigate(-1)} className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">
          <FaArrowLeft /> Back
        </button>

        {loading ? (
          <div className="mt-6 rounded-[2rem] border border-slate-800 bg-slate-900 p-10 text-sm text-slate-400 shadow-xl shadow-slate-950/40">Loading worker profile...</div>
        ) : error ? (
          <div className="mt-6 rounded-[2rem] border border-rose-700 bg-rose-950/20 p-10 text-sm text-rose-200 shadow-xl shadow-rose-950/20">{error}</div>
        ) : profile ? (
          <div className="space-y-8">
            <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }} className="overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900 shadow-2xl shadow-slate-950/40">
              <div className="bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900 p-10 text-white">
                <div className="grid gap-8 lg:grid-cols-[0.95fr_0.75fr] lg:items-end">
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 text-4xl font-bold text-white shadow-lg shadow-slate-950/40">
                        {profile.user?.name?.charAt(0) || 'W'}
                      </div>
                      <div>
                        <p className="text-sm uppercase tracking-[0.28em] text-cyan-200">Professional worker</p>
                        <h1 className="mt-2 text-4xl font-semibold">{profile.user?.name}</h1>
                        <p className="mt-1 text-lg text-slate-200">{profile.profession}</p>
                      </div>
                    </div>
                    <p className="max-w-3xl text-sm leading-7 text-slate-300">{profile.bio || 'Trusted local professional with verified credentials, strong experience, and customer-first service.'}</p>
                  </div>
                  <div className="space-y-4 rounded-[1.75rem] border border-slate-800 bg-slate-950/80 p-6 text-sm text-slate-300">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-slate-500 uppercase tracking-[0.24em]">Rating</span>
                      <span className="text-white font-semibold">{profile.rating?.toFixed(1) || '0.0'} ★</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-slate-500 uppercase tracking-[0.24em]">Reviews</span>
                      <span className="text-white font-semibold">{profile.totalReviews || 0}</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-slate-500 uppercase tracking-[0.24em]">Experience</span>
                      <span className="text-white font-semibold">{profile.experience} yrs</span>
                    </div>
                    <Link to={`/workers/${profile.user?._id || profile.user}/reviews`} className="inline-flex w-full items-center justify-center rounded-full bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Read reviews</Link>
                  </div>
                </div>
              </div>

              <div className="grid gap-6 p-8 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-6">
                  <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950/90 p-6 text-slate-200">
                    <h2 className="text-2xl font-semibold text-white">About this worker</h2>
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-[1.5rem] bg-slate-900 p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Service area</p>
                        <p className="mt-3 font-semibold text-white">{profile.serviceArea?.join(', ')}</p>
                      </div>
                      <div className="rounded-[1.5rem] bg-slate-900 p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Availability</p>
                        <p className="mt-3 font-semibold text-white">{profile.availability}</p>
                      </div>
                      <div className="rounded-[1.5rem] bg-slate-900 p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Hourly rate</p>
                        <p className="mt-3 font-semibold text-white">₹{profile.hourlyRate}</p>
                      </div>
                      <div className="rounded-[1.5rem] bg-slate-900 p-4">
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Completed jobs</p>
                        <p className="mt-3 font-semibold text-white">{profile.totalJobs}</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950/90 p-6 text-slate-200">
                    <h2 className="text-2xl font-semibold text-white">Skills & expertise</h2>
                    <div className="mt-5 flex flex-wrap gap-3">
                      {profile.skills?.map((skill) => (
                        <span key={skill} className="rounded-full border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-slate-200">{skill}</span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950/90 p-6 text-slate-200">
                    <h2 className="text-2xl font-semibold text-white">Portfolio</h2>
                    {profile.portfolioImages?.length ? (
                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        {profile.portfolioImages.map((image) => (
                          <img key={image} src={image} alt="Portfolio item" className="h-44 w-full rounded-[1.5rem] object-cover" />
                        ))}
                      </div>
                    ) : (
                      <p className="mt-5 text-sm leading-7 text-slate-400">No portfolio images are available yet. Book now to experience their work firsthand.</p>
                    )}
                  </div>
                </div>

                <aside className="space-y-6">
                  <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950/90 p-6 text-slate-200">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Ready to hire?</p>
                        <h2 className="mt-2 text-2xl font-semibold text-white">Book the worker</h2>
                      </div>
                      <FaBookOpen className="h-8 w-8 text-cyan-400" />
                    </div>
                    <p className="mt-5 text-sm leading-7 text-slate-400">Choose a service and confirm a booking with this worker directly from the platform.</p>
                    <div className="mt-6 space-y-3">
                      {firstService ? (
                        <Link to={`/services/${firstService._id}/book`} className="block rounded-full bg-cyan-500 px-5 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Book {firstService.serviceName}</Link>
                      ) : (
                        <button type="button" disabled className="block rounded-full bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-500">No service available</button>
                      )}
                      <Link to="/services" className="block rounded-full border border-slate-700 px-5 py-3 text-center text-sm font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300">Browse similar workers</Link>
                    </div>
                  </div>

                  <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950/90 p-6 text-slate-200">
                    <h2 className="text-2xl font-semibold text-white">Verified credentials</h2>
                    <div className="mt-5 flex items-center gap-3 text-slate-300">
                      <FaShieldCheck className="h-5 w-5 text-cyan-400" />
                      <p>Profile verified with service history and quality checks.</p>
                    </div>
                  </div>
                </aside>
              </div>
            </motion.section>

            <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: 0.05 }} className="rounded-[2rem] border border-slate-800 bg-slate-900 p-8 shadow-2xl shadow-slate-950/40">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Services offered</p>
                  <h2 className="mt-2 text-3xl font-semibold text-white">Available services</h2>
                </div>
                <p className="text-sm text-slate-400">{services.length} matching service{services.length === 1 ? '' : 's'}</p>
              </div>

              {servicesLoading ? (
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {[...Array(4)].map((_, index) => (
                    <div key={index} className="h-44 rounded-[1.75rem] bg-slate-950/80 p-6 animate-pulse" />
                  ))}
                </div>
              ) : services.length === 0 ? (
                <div className="mt-8 rounded-[1.75rem] border border-slate-800 bg-slate-950/80 p-10 text-slate-400">No published services found for this worker.</div>
              ) : (
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {services.map((serviceItem) => (
                    <Link key={serviceItem._id} to={`/services/${serviceItem._id}`} className="group rounded-[1.75rem] border border-slate-800 bg-slate-950/80 p-6 transition hover:border-cyan-400 hover:bg-slate-900">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">{serviceItem.category}</p>
                          <h3 className="mt-3 text-xl font-semibold text-white">{serviceItem.serviceName}</h3>
                        </div>
                        <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">₹{serviceItem.price}</span>
                      </div>
                      <p className="mt-4 text-sm leading-6 text-slate-400">{serviceItem.description?.slice(0, 110)}{serviceItem.description?.length > 110 ? '…' : ''}</p>
                      <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-400">
                        <span className="rounded-full bg-slate-950/70 px-3 py-1">{serviceItem.experience} yrs exp</span>
                        <span className="rounded-full bg-slate-950/70 px-3 py-1">{Array.isArray(serviceItem.serviceArea) ? serviceItem.serviceArea[0] : serviceItem.serviceArea}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </motion.section>
          </div>
        ) : null}
      </div>
    </div>
  );
}
