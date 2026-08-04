import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa6';

export default function BecomeWorker() {
  return (
    <section id="become-worker" className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white/80 shadow-[0_30px_80px_-30px_rgba(17,24,39,0.3)] lg:grid lg:grid-cols-[1.1fr_0.9fr]">
        <div className="p-8 lg:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#2563EB]">Become a worker</p>
          <h2 className="mt-3 text-3xl font-semibold text-[#111827] sm:text-4xl">
            Build a profile and start getting matched with real opportunities.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[#6B7280]">
            Create your profile, share your skills, and let the platform help you find the next job that fits your goals.
          </p>
          <a href="#home" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 font-medium text-white shadow-lg shadow-[#2563EB]/20 transition hover:-translate-y-0.5 hover:bg-[#1d4ed8]">
            Get started
            <FaArrowRight />
          </a>
        </div>
        <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4 }} className="bg-gradient-to-br from-[#2563EB]/10 via-white to-[#F97316]/10 p-8 lg:p-12">
          <div className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-6 shadow-sm">
            <p className="text-sm text-[#6B7280]">Suggested profile completion</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <span className="text-sm text-[#111827]">Upload ID</span>
                <span className="text-sm font-semibold text-[#2563EB]">Complete</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <span className="text-sm text-[#111827]">Skills & experience</span>
                <span className="text-sm font-semibold text-[#2563EB]">75%</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <span className="text-sm text-[#111827]">Availability</span>
                <span className="text-sm font-semibold text-[#F97316]">Pending</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
