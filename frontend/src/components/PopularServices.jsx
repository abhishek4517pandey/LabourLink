import { motion } from 'framer-motion';
import { FaChevronRight, FaStar } from 'react-icons/fa6';
import SectionHeading from './SectionHeading';
import acRepairImage from '../assets/0cabe978193af3ddfb73f9cdfddf469c.jpg';
import painterImage from '../assets/5eca577eb9d331ee2f772a75137df859.jpg';
import plumberImage from '../assets/90a1238faabfb7ff4a8c67c9fbf72403.jpg';
import electricianImage from '../assets/dbffe0bdd66b1db0f4e97587077f6585.jpg';

const services = [
  {
    name: 'AC & HVAC Repair',
    description: 'Fast diagnostics and safe repairs for cooling systems and ventilation units.',
    price: 'From $75/hr',
    rating: 4.9,
    image: acRepairImage,
    accent: 'from-[#2563EB]/40 via-white/30 to-[#F97316]/30'
  },
  {
    name: 'Interior Painting',
    description: 'Smooth wall finishes, trim work, and detailed color matching for every room.',
    price: 'From $55/hr',
    rating: 4.8,
    image: painterImage,
    accent: 'from-[#F97316]/40 via-white/30 to-[#22C55E]/20'
  },
  {
    name: 'Plumbing Services',
    description: 'Reliable plumbing repairs, fixture installs, and leak prevention solutions.',
    price: 'From $65/hr',
    rating: 4.7,
    image: plumberImage,
    accent: 'from-[#22C55E]/40 via-white/30 to-[#2563EB]/20'
  },
  {
    name: 'Electrical Services',
    description: 'Expert wiring, lighting, and safety upgrades with certified technicians.',
    price: 'From $70/hr',
    rating: 4.9,
    image: electricianImage,
    accent: 'from-[#2563EB]/40 via-white/30 to-[#F97316]/30'
  }
];

export default function PopularServices() {
  return (
    <section id="popular-services" className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Popular Services"
          title="Premium services booked most often"
          description="Visual service cards built from real worker photos, designed to help customers choose confidently."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.article
              key={service.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_45px_-25px_rgba(17,24,39,0.25)]"
            >
              <div className={`absolute inset-x-0 top-0 z-0 h-40 bg-gradient-to-br ${service.accent} opacity-80 blur-3xl`} />
              <div className="relative overflow-hidden rounded-t-[1.75rem] bg-[#F8FAFC]">
                <img
                  src={service.image}
                  alt={service.name}
                  className="h-56 w-full object-contain transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="relative z-10 space-y-5 p-6">
                <div className="flex items-center justify-between gap-3 text-sm text-[#6B7280]">
                  <span className="rounded-full bg-[#F8FAFC] px-3 py-1 font-semibold text-[#111827] shadow-sm">{service.price}</span>
                  <span className="flex items-center gap-1 text-[#2563EB]">
                    <FaStar /> {service.rating}
                  </span>
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-[#111827]">{service.name}</h3>
                  <p className="text-sm leading-7 text-[#6B7280]">{service.description}</p>
                </div>
                <button className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#1e40af]">
                  Book Now
                  <FaChevronRight className="text-base" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
