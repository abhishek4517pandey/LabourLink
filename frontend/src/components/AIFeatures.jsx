import { motion } from 'framer-motion';
import { FaBrain, FaBolt, FaChartLine } from 'react-icons/fa6';
import SectionHeading from './SectionHeading';

const features = [
  {
    icon: <FaBrain className="text-xl text-cyan-300" />,
    title: 'AI matching intelligence',
    text: 'The system learns from past job outcomes to surface the best-fit workers.'
  },
  {
    icon: <FaBolt className="text-xl text-cyan-300" />,
    title: 'Instant recommendations',
    text: 'Receive ranked suggestions based on availability, skills, and proximity.'
  },
  {
    icon: <FaChartLine className="text-xl text-cyan-300" />,
    title: 'Forecasting insights',
    text: 'Predict staffing demand and keep your workforce plan ahead of schedule.'
  },
];

export default function AIFeatures() {
  return (
    <section className="px-6 py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeading
          eyebrow="AI features"
          title="Bring intelligence to every hiring decision"
          description="This experience is designed to reduce guesswork and speed up every step with clear, actionable insights."
        />

        <div className="grid gap-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-6 shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB]/10">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#111827]">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#6B7280]">{feature.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
