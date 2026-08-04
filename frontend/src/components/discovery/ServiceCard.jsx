import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaLocationDot, FaStar, FaCircleCheck, FaBriefcase } from 'react-icons/fa6';

export default function ServiceCard({ service }) {
  const imageUrl = service.images?.[0] || '';
  const worker = service.worker || {};
  const serviceArea = Array.isArray(service.serviceArea) ? service.serviceArea[0] : service.serviceArea || worker.serviceArea?.[0] || 'Remote';

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className="group overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-950 shadow-2xl shadow-slate-950/20 transition hover:-translate-y-1 hover:shadow-blue-500/20"
    >
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-cyan-900">
        {imageUrl ? (
          <img src={imageUrl} alt={service.serviceName} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-56 items-center justify-center text-2xl font-semibold text-white">{service.serviceName}</div>
        )}
        <div className="absolute left-4 top-4 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
          {service.category}
        </div>
        <div className="absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-900">
          {service.averageRating?.toFixed(1) || '0.0'} ★
        </div>
      </div>

      <div className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-800 text-xl font-semibold text-white shadow-lg shadow-slate-950/50">
              {worker.name?.charAt(0) || service.serviceName?.charAt(0)}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">{worker.name || service.serviceName}</h3>
              <p className="mt-1 text-sm text-slate-400">{worker.profession || 'Skilled professional'}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300">
            <FaCheckCircle className="h-3.5 w-3.5" /> Verified
          </span>
        </div>

        <p className="text-sm leading-6 text-slate-400">{service.description?.slice(0, 140) || 'Top-rated worker offering trusted services for your home and business needs.'}</p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-[1.5rem] bg-slate-900/80 p-4 text-sm text-slate-200">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Location</p>
            <p className="mt-2 font-semibold text-white"><FaLocationDot className="mr-2 inline h-4 w-4 text-cyan-300" /> {serviceArea}</p>
          </div>
          <div className="rounded-[1.5rem] bg-slate-900/80 p-4 text-sm text-slate-200">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Experience</p>
            <p className="mt-2 font-semibold text-white"><FaBriefcase className="mr-2 inline h-4 w-4 text-cyan-300" /> {worker.experience || service.experience} yrs</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Starting from</p>
            <p className="mt-1 text-2xl font-semibold text-white">₹{service.price}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to={`/services/${service._id}`} className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-600">
              View details <FaArrowRight className="h-4 w-4" />
            </Link>
            <Link to={`/services/${service._id}/book`} className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-blue-500 hover:text-blue-100">
              Book now
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
