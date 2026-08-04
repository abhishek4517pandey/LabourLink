import { motion } from 'framer-motion';

const stats = [
  { value: '10k+', label: 'Jobs posted' },
  { value: '98%', label: 'Verified workforce' },
  { value: '4.9/5', label: 'Client satisfaction' },
  { value: '300+', label: 'Active regions' },
];

export default function Stats() {
  return (
    <section aria-label="Platform stats" className="px-6 py-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-[0_20px_60px_-30px_rgba(17,24,39,0.3)] backdrop-blur sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            whileHover={{ y: -4, scale: 1.01 }}
            className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 text-center"
          >
            <p className="text-3xl font-semibold text-[#111827]">{stat.value}</p>
            <p className="mt-2 text-sm text-[#6B7280]">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
