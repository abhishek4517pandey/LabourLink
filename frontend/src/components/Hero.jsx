import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaPlay, FaStar } from 'react-icons/fa6';
import heroScreenshot from '../assets/screenshot-hero.png';
import { getAuthPath } from '../utils/routePaths';

export default function Hero() {
  const authLoginPath = `${getAuthPath('customer', 'login')}?forceLogin=1`;

  return (
    <section id="home" className="relative overflow-hidden px-6 py-20 lg:px-8 lg:py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.12),_transparent_36%),radial-gradient(circle_at_bottom_right,_rgba(249,115,22,0.12),_transparent_32%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }}>
          <p className="mb-4 inline-flex rounded-full border border-[#2563EB]/15 bg-white/70 px-3 py-1 text-sm font-medium text-[#2563EB] shadow-sm backdrop-blur">
            AI-powered workforce matching for modern sites
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-[#111827] sm:text-5xl lg:text-6xl">
            Hire trusted labour faster and manage every shift with clarity.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#6B7280]">
            LabourLink AI connects employers and workers through verified profiles, smart recommendations, and beautifully simple onboarding.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to={authLoginPath}
              state={{ redirectTo: '/customer/dashboard' }}
              className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 font-medium text-white shadow-lg shadow-[#2563EB]/20 transition hover:-translate-y-0.5 hover:bg-[#1d4ed8]"
            >
              Explore services
              <FaArrowRight />
            </Link>
            <a href="/worker/auth/login" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-5 py-3 font-medium text-[#111827] shadow-sm transition hover:-translate-y-0.5 hover:bg-white">
              <FaPlay />
              Become a worker
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-[#6B7280]">
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 shadow-sm">
              <FaStar className="text-[#F97316]" />
              Rated 4.9/5 by clients
            </div>
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 shadow-sm">
              <FaStar className="text-[#22C55E]" />
              24/7 AI support available
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.45 }}>
          <div className="rounded-[2rem] border border-slate-200/80 bg-white/70 p-4 shadow-[0_30px_80px_-30px_rgba(17,24,39,0.35)] backdrop-blur-xl">
            <div className="relative overflow-hidden rounded-[1.5rem] bg-[#F8FAFC]">
              <img
                src={heroScreenshot}
                alt="Worker attending a home service call"
                className="h-[360px] w-full object-contain"
              />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                <p className="text-sm text-[#6B7280]">Matches today</p>
                <p className="mt-1 text-2xl font-semibold text-[#111827]">128 skilled workers</p>
              </div>
              <div className="rounded-2xl border border-[#2563EB]/15 bg-gradient-to-br from-[#2563EB]/10 to-[#F97316]/10 p-4">
                <p className="text-sm text-[#2563EB]">Avg. response time</p>
                <p className="mt-1 text-2xl font-semibold text-[#111827]">8 mins</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
