export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/90 px-6 py-10 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold text-[#111827]">LabourLink AI</p>
          <p className="mt-2 text-sm text-[#6B7280]">Smart hiring, safer onboarding, and faster workforce matching.</p>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-slate-400">
          <a href="#services" className="transition hover:text-[#2563EB]">Services</a>
          <a href="#how-it-works" className="transition hover:text-[#2563EB]">How it works</a>
          <a href="#faq" className="transition hover:text-[#2563EB]">FAQ</a>
        </div>
      </div>
    </footer>
  );
}
