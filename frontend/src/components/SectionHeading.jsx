import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, description, center = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#2563EB]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-lg leading-8 text-[#6B7280]">{description}</p>
    </motion.div>
  );
}
