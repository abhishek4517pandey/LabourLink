import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa6';
import SectionHeading from './SectionHeading';

const testimonials = [
  {
    quote: 'We filled our site crew in less than a day. The matching experience felt effortless.',
    name: 'Mina Patel',
    role: 'Operations Lead, Northstar Build'
  },
  {
    quote: 'The dashboard makes it simple to monitor workers and keep everyone aligned.',
    name: 'Daniel Cruz',
    role: 'Project Manager, Urban Works'
  },
  {
    quote: 'As a worker, I received relevant opportunities that actually matched my availability.',
    name: 'Sofia Ahmed',
    role: 'Electrician, Metro Crew'
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by hiring teams and workers alike"
          description="People use LabourLink AI to move faster, stay organized, and build stronger teams."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-6 shadow-sm"
            >
              <div className="flex gap-1 text-[#F97316]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="mt-5 text-lg leading-8 text-[#6B7280]">“{item.quote}”</p>
              <div className="mt-6">
                <p className="font-semibold text-[#111827]">{item.name}</p>
                <p className="text-sm text-[#6B7280]">{item.role}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
