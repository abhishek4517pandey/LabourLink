import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function SetupLayout({ title, subtitle, steps, activeStep, children }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.1),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(249,115,22,0.12),_transparent_32%)] px-4 py-8 text-[#111827] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex items-center">
          <button type="button" onClick={() => navigate(-1)} className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">Back</button>
        </div>
        <div className="rounded-full border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#2563EB]">{title}</p>
              <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{subtitle}</h1>
            </div>
            <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">Step {activeStep} / {steps.length}</div>
          </div>
        </div>

        <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white/90 p-8 shadow-[0_30px_80px_-30px_rgba(17,24,39,0.2)] backdrop-blur">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div className="mb-8 grid gap-4 sm:grid-cols-3">
              {steps.map((step, index) => {
                const stepNumber = index + 1;
                const completed = stepNumber <= activeStep;
                return (
                  <div key={step.label} className={`rounded-3xl border p-4 ${completed ? 'border-blue-600/20 bg-blue-50/70' : 'border-slate-200 bg-slate-50'}`}>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Step {stepNumber}</p>
                    <p className={`mt-3 font-semibold ${completed ? 'text-blue-700' : 'text-slate-700'}`}>{step.label}</p>
                  </div>
                );
              })}
            </div>
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
