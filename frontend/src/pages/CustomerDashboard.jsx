import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaChevronLeft,
  FaChevronRight,
  FaHouse,
  FaSearchengin as FaSearch,
  FaCalendarCheck,
  FaCommentDots,
  FaHeart,
  FaBell,
  FaUserGear,
  FaRightFromBracket,
  FaLightbulb,
} from 'react-icons/fa6';
import { useAuth } from '../hooks/useAuth';

const sidebarLinks = [
  { label: 'Dashboard', icon: <FaHouse />, path: '/customer/dashboard' },
  { label: 'Explore Services', icon: <FaSearch />, path: '/services' },
  { label: 'My Bookings', icon: <FaCalendarCheck />, path: '/customer/bookings' },
  { label: 'Messages', icon: <FaCommentDots />, path: '/chats' },
  { label: 'Saved Workers', icon: <FaHeart />, path: '/workers' },
  { label: 'Notifications', icon: <FaBell />, path: '/chats' },
  { label: 'Profile', icon: <FaUserGear />, path: '/customer/profile' },
  { label: 'Settings', icon: <FaUserGear />, path: '/customer/settings' },
];

const categories = [
  { title: 'Plumbing', subtitle: 'Pipes & leaks' },
  { title: 'Electrical', subtitle: 'Wiring & repairs' },
  { title: 'Cleaning', subtitle: 'Home & office' },
  { title: 'Painting', subtitle: 'Interior & exterior' },
  { title: 'Carpentry', subtitle: 'Build & fix' },
  { title: 'Landscaping', subtitle: 'Garden care' },
];

const featuredWorkers = [
  { name: 'Ayesha Khan', service: 'Home Cleaning Expert', rating: 4.9, jobs: 132 },
  { name: 'Rohit Mehra', service: 'Electrical Repair Specialist', rating: 4.8, jobs: 98 },
  { name: 'Priya Sharma', service: 'Plumbing Pro', rating: 4.9, jobs: 110 },
];

const recentBookings = [
  { service: 'Kitchen plumbing', worker: 'Priya Sharma', date: 'Aug 14, 2026', status: 'Confirmed' },
  { service: 'Living room painting', worker: 'Raj Patel', date: 'Aug 18, 2026', status: 'Scheduled' },
  { service: 'Office deep cleaning', worker: 'Ayesha Khan', date: 'Aug 22, 2026', status: 'Pending' },
];

const statusCards = [
  { label: 'Confirmed', value: 5, tone: 'from-[#2563EB] to-[#60A5FA]' },
  { label: 'Scheduled', value: 2, tone: 'from-[#F97316] to-[#FB923C]' },
  { label: 'Pending', value: 1, tone: 'from-[#0EA5E9] to-[#38BDF8]' },
  { label: 'Past services', value: 12, tone: 'from-[#94A3B8] to-[#CBD5E1]' },
];

export default function CustomerDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  const customerName = useMemo(() => {
    if (!user?.name) return 'Customer';
    return user.name.split(' ')[0];
  }, [user]);

  const isActiveLink = useMemo(
    () => (path) => location.pathname === path || location.pathname.startsWith(`${path}/`),
    [location.pathname]
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1700px] flex-col lg:flex-row">
        <motion.aside
          initial={false}
          animate={{ width: collapsed ? 88 : 320 }}
          transition={{ type: 'spring', stiffness: 240, damping: 24 }}
          className="order-2 overflow-hidden border border-slate-800 bg-slate-950/95 shadow-xl shadow-slate-950/40 backdrop-blur-xl lg:order-1"
        >
          <div className="flex h-full flex-col justify-between p-4 pb-6">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-3 rounded-3xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] px-4 py-4 text-white shadow-lg shadow-[#2563EB]/20">
                <div className={collapsed ? 'hidden' : 'space-y-1'}>
                  <p className="text-sm uppercase tracking-[0.28em] text-blue-100/90">Welcome back</p>
                  <p className="text-lg font-semibold">{customerName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setCollapsed((current) => !current)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 text-white transition hover:bg-white/25"
                >
                  {collapsed ? <FaChevronRight /> : <FaChevronLeft />}
                </button>
              </div>

              <nav className="space-y-2">
                {sidebarLinks.map((item) => {
                  const active = isActiveLink(item.path);
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => navigate(item.path)}
                      className={`group flex w-full items-center gap-3 rounded-3xl px-4 py-3 text-left transition ${active ? 'bg-slate-900 text-white shadow-lg shadow-slate-950/30' : 'text-slate-100 hover:bg-slate-800 hover:text-white'}`}
                    >
                      <span className={`grid h-12 w-12 place-items-center rounded-2xl transition ${active ? 'bg-[#2563EB] text-white' : 'bg-slate-800 text-slate-200 group-hover:bg-[#2563EB] group-hover:text-white'}`}>
                        {item.icon}
                      </span>
                      <span className={collapsed ? 'hidden' : 'block'}>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <button
              type="button"
              onClick={logout}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-3xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <FaRightFromBracket className="text-base" />
              <span className={collapsed ? 'hidden' : 'block'}>Logout</span>
            </button>
          </div>
        </motion.aside>

        <div className="order-1 flex-1 lg:order-2">
          <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/95 px-4 py-4 shadow-sm shadow-slate-950/40 backdrop-blur-xl lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-slate-400">Customer Dashboard</p>
                <h1 className="mt-2 text-3xl font-semibold text-white">Premium home service experience</h1>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="rounded-3xl bg-slate-900 px-4 py-3 shadow-sm shadow-slate-950/20">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Balance</p>
                  <p className="mt-1 text-lg font-semibold text-white">Rs. 1,42,000</p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 shadow-sm shadow-slate-950/20">
                  <FaBell className="text-slate-300" /> Notifications
                </div>
              </div>
            </div>
          </header>

          <main className="space-y-6 px-4 py-6 lg:px-8">
            <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="rounded-[2rem] border border-slate-800 bg-slate-950/95 p-6 shadow-xl shadow-slate-950/40">
              <div className="grid gap-6 xl:grid-cols-[1.45fr_0.95fr]">
                <div className="space-y-4">
                  <span className="inline-flex rounded-full bg-[#2563EB]/10 px-4 py-2 text-sm font-semibold text-[#2563EB]">Welcome back, {customerName}</span>
                  <div>
                    <h2 className="text-3xl font-semibold text-white">Your customer hub is ready</h2>
                    <p className="mt-3 max-w-2xl text-slate-300">Manage bookings, find trusted workers, and keep every job on track from one elegant dashboard.</p>
                  </div>
                </div>
                <div className="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-5 shadow-xl shadow-slate-950/40">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Quick search</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">Find services fast</h3>
                  <div className="mt-6 rounded-[1.5rem] border border-slate-800 bg-slate-950 p-4 shadow-sm shadow-slate-950/20">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB]/20 text-[#2563EB]">
                        <FaSearch />
                      </div>
                      <input
                        type="search"
                        placeholder="Search workers, services, or location"
                        className="w-full border-0 bg-transparent text-slate-100 outline-none placeholder:text-slate-500"
                      />
                    </div>
                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                      <button type="button" onClick={() => navigate('/services')} className="rounded-3xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1d4ed8]">Explore services</button>
                      <button type="button" onClick={() => navigate('/customer/bookings')} className="rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">View bookings</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statusCards.map((card) => (
                  <div key={card.label} className={`rounded-[1.75rem] bg-gradient-to-br ${card.tone} p-5 text-white shadow-lg shadow-slate-300/10`}>
                    <p className="text-sm uppercase tracking-[0.24em] opacity-90">{card.label}</p>
                    <p className="mt-4 text-4xl font-semibold">{card.value}</p>
                    <p className="mt-2 text-sm opacity-90">Current status</p>
                  </div>
                ))}
              </div>
            </motion.section>

            <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
              <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.1 }} className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-950/95 p-6 shadow-xl shadow-slate-950/40">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Service categories</p>
                    <h2 className="mt-2 text-2xl font-semibold text-slate-100">Popular service categories</h2>
                  </div>
                  <button type="button" onClick={() => navigate('/services')} className="rounded-full bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1d4ed8]">Browse all</button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {categories.map((category) => (
                    <button
                      key={category.title}
                      type="button"
                      onClick={() => navigate('/services')}
                      className="group rounded-[1.75rem] border border-slate-800 bg-slate-950 p-5 text-left transition hover:-translate-y-1 hover:border-[#2563EB] hover:bg-slate-900"
                    >
                      <span className="inline-flex rounded-3xl bg-[#2563EB]/10 px-3 py-2 text-sm font-semibold text-[#2563EB]">{category.title}</span>
                      <p className="mt-4 text-lg font-semibold text-white">{category.subtitle}</p>
                    </button>
                  ))}
                </div>
              </motion.section>

              <motion.aside initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.15 }} className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-950/95 p-6 shadow-xl shadow-slate-950/40">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Insight</p>
                    <h3 className="mt-1 text-xl font-semibold text-white">Booking snapshot</h3>
                  </div>
                  <div className="rounded-3xl bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600">Live</div>
                </div>
                <div className="space-y-4">
                  {recentBookings.map((booking) => (
                    <div key={booking.service} className="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-4 shadow-sm shadow-slate-950/20">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-white">{booking.service}</p>
                          <p className="mt-1 text-sm text-slate-400">{booking.worker}</p>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            booking.status === 'Confirmed'
                              ? 'bg-emerald-100 text-emerald-700'
                              : booking.status === 'Scheduled'
                              ? 'bg-sky-100 text-sky-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {booking.status}
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{booking.date}</p>
                    </div>
                  ))}
                </div>
              </motion.aside>
            </div>

            <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.2 }} className="rounded-[2rem] border border-slate-800 bg-slate-950/95 p-6 shadow-xl shadow-slate-950/40">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Featured workers</p>
                  <h2 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-slate-100">Trusted professionals near you</h2>
                </div>
                <button type="button" onClick={() => navigate('/workers')} className="rounded-full border border-slate-800 bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">See all workers</button>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {featuredWorkers.map((worker) => (
                  <div key={worker.name} className="rounded-[1.75rem] border border-slate-800 bg-slate-900 p-5 shadow-lg shadow-slate-950/20 transition hover:-translate-y-1 hover:border-[#2563EB] hover:bg-slate-800">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-lg font-semibold text-white">{worker.name}</p>
                        <p className="text-sm text-slate-400">{worker.service}</p>
                      </div>
                      <div className="rounded-3xl bg-slate-800 px-3 py-2 text-sm font-semibold text-white shadow-sm">{worker.rating} ★</div>
                    </div>
                    <p className="mt-4 text-sm text-slate-400">{worker.jobs} jobs completed</p>
                    <button type="button" onClick={() => navigate('/workers')} className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1d4ed8]">
                      <FaLightbulb /> Book now
                    </button>
                  </div>
                ))}
              </div>
            </motion.section>
          </main>
        </div>
      </div>
    </div>
  );
}
