import { motion } from 'framer-motion';
import { FaMagnifyingGlass, FaUsers, FaRocket } from 'react-icons/fa6';
import SectionHeading from './SectionHeading';

const steps = [
  {
    icon: <FaMagnifyingGlass className="text-xl text-cyan-300" />,
    title: 'Describe the role',
    text: 'Share your requirements, location, and timeline so the right candidates appear fast.'
  },
  {
    icon: <FaUsers className="text-xl text-cyan-300" />,
    title: 'Review smart matches',
    text: 'Compare ranked workers with skill fit, availability, and profile confidence.'
  },
  {
    icon: <FaRocket className="text-xl text-cyan-300" />,
    title: 'Launch confidently',
    text: 'Confirm the team, start work, and keep communication flowing without friction.'
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/80 to-slate-800/60 p-8 lg:p-12">
        <SectionHeading
          eyebrow="How it works"
          title="A simple process built for busy teams"
          description="The journey is intentionally short so hiring decisions are made in minutes rather than days."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.07 }}
              className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-6 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB]/10">
                {step.icon}
              </div>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#2563EB]">0{index + 1}</p>
              <h3 className="mt-2 text-xl font-semibold text-[#111827]">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#6B7280]">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
