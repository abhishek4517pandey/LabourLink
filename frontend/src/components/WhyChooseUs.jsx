import { motion } from 'framer-motion';
import { FaCircleCheck, FaGlobe, FaHandshake } from 'react-icons/fa6';
import SectionHeading from './SectionHeading';

const points = [
  {
    icon: <FaCircleCheck className="text-xl text-cyan-300" />,
    title: 'Quality-first matching',
    text: 'Only vetted profiles with relevant experience appear in top recommendations.'
  },
  {
    icon: <FaGlobe className="text-xl text-cyan-300" />,
    title: 'Wide regional coverage',
    text: 'Support teams across cities, industrial zones, and remote construction hubs.'
  },
  {
    icon: <FaHandshake className="text-xl text-cyan-300" />,
    title: 'Human-centered support',
    text: 'Real people help resolve onboarding issues while the AI handles the repetitive tasks.'
  },
];

export default function WhyChooseUs() {
  return (
    <section className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-cyan-400/20 bg-cyan-500/10 p-8 lg:p-12">
        <SectionHeading
          eyebrow="Why choose us"
          title="Designed for fast-moving hiring teams"
          description="Our platform keeps hiring simple, fair, and scalable without adding more admin work."
          center
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {points.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB]/10">
                {point.icon}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#111827]">{point.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#6B7280]">{point.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
