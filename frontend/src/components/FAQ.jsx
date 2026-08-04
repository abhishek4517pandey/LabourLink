import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const faqs = [
  {
    question: 'Is LabourLink AI only for large construction firms?',
    answer: 'No. The experience supports small teams, contractors, and growing employers who need fast access to verified labour.'
  },
  {
    question: 'Can workers create a profile without prior experience?',
    answer: 'Yes. Workers can list skills, availability, and interests so they can be matched with the right opportunities.'
  },
  {
    question: 'Do you offer support for onboarding?',
    answer: 'Absolutely. The platform includes step-by-step guidance and helpful prompts to keep onboarding organized.'
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions you may have before getting started"
          description="A few answers to help you explore the experience with confidence."
        />

        <div className="mt-12 space-y-4">
          {faqs.map((item, index) => (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: index * 0.06 }}
              className="rounded-[1.5rem] border border-slate-200 bg-white/80 p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-[#111827]">{item.question}</h3>
              <p className="mt-3 text-sm leading-7 text-[#6B7280]">{item.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
