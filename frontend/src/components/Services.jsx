import { motion } from 'framer-motion';
import { FaBriefcase, FaClipboardCheck, FaMobileScreenButton, FaShieldHalved } from 'react-icons/fa6';
import SectionHeading from './SectionHeading';

const services = [
  {
    icon: <FaBriefcase className="text-xl text-cyan-300" />,
    title: 'Job matching',
    description: 'Instantly connect with workers who fit your project needs, timeline, and location.'
  },
  {
    icon: <FaClipboardCheck className="text-xl text-cyan-300" />,
    title: 'Compliance checks',
    description: 'Track documents, certifications, and work eligibility from one central dashboard.'
  },
  {
    icon: <FaMobileScreenButton className="text-xl text-cyan-300" />,
    title: 'On-the-go updates',
    description: 'Receive live status updates and manage shifts from any device with simple workflows.'
  },
  {
    icon: <FaShieldHalved className="text-xl text-cyan-300" />,
    title: 'Secure onboarding',
    description: 'Reduce risk with verified profiles, smart screening, and standardized onboarding steps.'
  },
];

export default function Services() {
  return (
    <section id="services" className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Services"
          title="Everything you need to hire and manage workforce faster"
          description="From discovery to onboarding, the platform keeps every step efficient, transparent, and simple."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="rounded-[1.75rem] border border-slate-200 bg-white/80 p-6 shadow-[0_20px_50px_-25px_rgba(17,24,39,0.25)] backdrop-blur"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB]/10">
                {service.icon}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-[#111827]">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#6B7280]">{service.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
