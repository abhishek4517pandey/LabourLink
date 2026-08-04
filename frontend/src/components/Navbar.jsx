import { motion } from 'framer-motion';
import { FaHammer, FaArrowRight } from 'react-icons/fa6';

const links = [
  { label: 'Browse', href: '/services' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-3 text-[#111827]" aria-label="LabourLink AI home">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB] shadow-sm">
            <FaHammer className="text-lg" />
          </span>
          <span>
            <span className="block text-base font-semibold">LabourLink AI</span>
            <span className="block text-xs text-[#6B7280]">Smart hiring, faster matching</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-[#6B7280] transition hover:text-[#2563EB]">
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="/worker/auth/login"
          className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/10 bg-[#2563EB] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#1d4ed8]"
        >
          Join as a worker
          <FaArrowRight />
        </a>
      </div>
    </motion.header>
  );
}
