import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaBell,
  FaBriefcase,
  FaCalendarDay,
  FaChartLine,
  FaCircleCheck,
  FaCommentDots,
  FaLightbulb,
  FaMoneyBillTrendUp,
  FaRobot,
  FaShareFromSquare,
  FaShieldHalved,
  FaStar,
  FaWrench,
  FaClock,
  FaPlus
} from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';

const metrics = [
  {
    label: "Today's Earnings",
    value: '₹4,820',
    detail: '+12.4% from yesterday',
    icon: FaMoneyBillTrendUp,
    accent: 'from-blue-500 to-cyan-400'
  },
  {
    label: 'Active Jobs',
    value: '8',
    detail: '2 new assignments today',
    icon: FaBriefcase,
    accent: 'from-slate-600 to-slate-400'
  },
  {
    label: 'Pending Requests',
    value: '5',
    detail: 'Awaiting customer approval',
    icon: FaClock,
    accent: 'from-orange-500 to-amber-400'
  },
  {
    label: 'Completed Jobs',
    value: '124',
    detail: '35 this month',
    icon: FaCircleCheck,
    accent: 'from-emerald-500 to-teal-400'
  },
  {
    label: 'Rating',
    value: '4.9 / 5.0',
    detail: 'Based on 482 reviews',
    icon: FaStar,
    accent: 'from-yellow-400 to-orange-400'
  }
];

const earningsData = [
  { label: 'Mon', value: 420 },
  { label: 'Tue', value: 510 },
  { label: 'Wed', value: 470 },
  { label: 'Thu', value: 560 },
  { label: 'Fri', value: 620 },
  { label: 'Sat', value: 580 },
  { label: 'Sun', value: 500 }
];

const recentJobs = [
  { job: 'Kitchen repair', client: 'Rohan Mehta', status: 'In progress', amount: '₹1,200' },
  { job: 'AC servicing', client: 'Sneha Patel', status: 'Completed', amount: '₹2,400' },
  { job: 'Electrical fitting', client: 'Aditi Singh', status: 'Pending', amount: '₹950' },
  { job: 'Plumbing check', client: 'Naveen Kumar', status: 'Completed', amount: '₹1,100' }
];

const notifications = [
  { title: 'New request received', message: 'Customer requested a plumbing quote.', time: '9 min ago' },
  { title: 'Shift reminder', message: 'Upcoming job starts at 4:00 PM today.', time: '1 hr ago' },
  { title: 'Profile boosted', message: 'Your profile is now shown to more customers.', time: 'Yesterday' }
];

const quickActions = [
  { label: 'Accept job', icon: FaCircleCheck },
  { label: 'Update availability', icon: FaCalendarDay },
  { label: 'Share portfolio', icon: FaShareFromSquare },
  { label: 'Contact support', icon: FaCommentDots }
];

function SkeletonCard({ className = '' }) {
  return (
    <div className={`animate-pulse rounded-[1.75rem] border border-slate-200 bg-slate-100/80 p-6 shadow-sm ${className}`}>
      <div className="h-6 w-3/5 rounded-full bg-slate-200" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="h-28 rounded-3xl bg-slate-200" />
        <div className="h-28 rounded-3xl bg-slate-200" />
      </div>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, detail, accent }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:shadow-lg hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-slate-100">{value}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br ${accent} text-white shadow-lg`}> 
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{detail}</p>
    </motion.div>
  );
}

function ProgressBar({ value }) {
  return (
    <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
      <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" style={{ width: `${value}%` }} />
    </div>
  );
}

export default function WorkerDashboard() {
  const [theme, setTheme] = useState('light');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 550);
    return () => window.clearTimeout(timer);
  }, []);

  const totalEarnings = useMemo(() => earningsData.reduce((sum, item) => sum + item.value, 0), []);
  const completion = useMemo(() => 86, []);

  return (
    <div className={`${theme === 'dark' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} min-h-screen px-4 py-10 transition-colors duration-300 sm:px-6 lg:px-8`}>
      <div className="mx-auto max-w-7xl space-y-8">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_30px_80px_-30px_rgba(17,24,39,0.18)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
          <div className="flex flex-col gap-6 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Worker Dashboard</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">Premium worker control center</h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
                Manage new requests, view performance insights, and keep your LabourLink AI profile ahead of the competition with a refined operations dashboard.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-200">
                  <FaShieldHalved className="h-4 w-4" />
                  Verified worker premium
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  <FaRobot className="h-4 w-4 text-cyan-500" />
                  AI assistant ready
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-[1.75rem] border border-slate-200 bg-slate-50/90 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950/80">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Theme</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900 dark:text-slate-100">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  Switch
                </button>
              </div>
              <div className="rounded-3xl bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-5 text-white shadow-lg shadow-blue-500/10">
                <p className="text-sm uppercase tracking-[0.3em] text-blue-100/85">Setup progress</p>
                <p className="mt-3 text-3xl font-semibold">{completion}% complete</p>
                <ProgressBar value={completion} />
              </div>
            </div>
          </div>
        </motion.div>

        {loading ? (
          <div className="space-y-6">
            <SkeletonCard />
            <SkeletonCard className="sm:hidden" />
          </div>
        ) : (
          <div className="grid gap-6 xl:grid-cols-[1.4fr_0.95fr]">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {metrics.map((metric) => (
                  <MetricCard key={metric.label} {...metric} />
                ))}
              </div>

              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Weekly earnings</p>
                    <p className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">₹3,720</p>
                    <p className="mt-2 max-w-xl text-sm text-slate-500 dark:text-slate-400">Earnings have grown 18% compared to last week thanks to priority lead placements.</p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    <FaChartLine className="h-4 w-4 text-blue-600" />
                    High performance streak
                  </div>
                </div>

                <div className="mt-8 overflow-hidden rounded-[1.5rem] bg-slate-100 p-5 dark:bg-slate-950">
                  <div className="flex items-end gap-4">
                    {earningsData.map((item) => (
                      <div key={item.label} className="flex-1">
                        <div className="h-40 rounded-[1.25rem] bg-gradient-to-t from-blue-600 to-cyan-400 transition-all duration-300" style={{ height: `${Math.max(10, item.value / 7)}%` }} />
                        <p className="mt-4 text-center text-sm font-semibold text-slate-700 dark:text-slate-300">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Recent jobs</p>
                    <p className="mt-1 text-base text-slate-600 dark:text-slate-400">Latest work orders and status updates.</p>
                  </div>
                  <button type="button" className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800">
                    View all
                  </button>
                </div>
                <div className="space-y-4">
                  {recentJobs.map((job) => (
                    <div key={job.job} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-lg font-semibold text-slate-900 dark:text-white">{job.job}</p>
                          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{job.client}</p>
                        </div>
                        <div className="flex flex-wrap gap-3 text-sm">
                          <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-blue-200">{job.status}</span>
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">{job.amount}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.aside initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-6">
              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Notifications</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Stay informed across every booking and message.</p>
                  </div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-3xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-200">
                    <FaBell className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-6 space-y-4">
                  {notifications.map((note) => (
                    <div key={note.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">{note.title}</p>
                          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{note.message}</p>
                        </div>
                        <p className="text-xs uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{note.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-slate-200 bg-gradient-to-br from-blue-500 to-cyan-400 p-6 shadow-lg shadow-blue-500/10 dark:border-transparent">
                <div className="flex flex-wrap gap-3">
                  <button type="button" onClick={() => navigate('/worker/services')} className="rounded-full bg-white/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
                    Manage services
                  </button>
                  <button type="button" onClick={() => navigate('/worker/services/add')} className="rounded-full bg-white/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
                    <span className="inline-flex items-center gap-2"><FaPlus className="h-4 w-4" /> Add service</span>
                  </button>
                  <button type="button" onClick={() => navigate('/worker/bookings')} className="rounded-full bg-white/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
                    Review bookings
                  </button>
                  <button type="button" onClick={() => navigate('/chats')} className="rounded-full bg-white/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
                    Messages
                  </button>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/15 text-white shadow-lg shadow-white/10">
                    <FaRobot className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/80">AI Assistant</p>
                    <p className="mt-2 text-xl font-semibold text-white">LabourLink AI helper</p>
                    <p className="mt-3 text-sm leading-6 text-white/80">Generate a job summary, refine your worker profile, or reply to requests with AI-crafted messages.</p>
                  </div>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <button className="rounded-3xl bg-white/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20">Generate summary</button>
                  <button className="rounded-3xl bg-white/15 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20">Create reply</button>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Quick actions</p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Speed up your daily workflow.</p>
                  </div>
                  <FaLightbulb className="h-5 w-5 text-amber-500" />
                </div>
                <div className="mt-6 grid gap-3">
                  {quickActions.map((action) => (
                    <button key={action.label} type="button" className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-left text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-white dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900">
                      <span className="flex h-11 w-11 items-center justify-center rounded-3xl bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-200">
                        <action.icon className="h-5 w-5" />
                      </span>
                      {action.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </div>
    </div>
  );
}
