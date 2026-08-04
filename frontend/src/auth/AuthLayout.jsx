import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaHammer, FaEye, FaEyeSlash, FaGoogle, FaApple, FaFacebookF } from 'react-icons/fa6';

function SocialButton({ icon: Icon, label }) {
  return (
    <button type="button" className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50">
      <Icon />
      {label}
    </button>
  );
}

export default function AuthLayout({
  roleContent,
  mode,
  children,
  onToggleMode,
  showPassword,
  onTogglePassword,
  onSubmit,
  formData,
  onChange,
  errors,
  authError,
  successMessage,
  isSubmitting
}) {
  const isRegister = mode === 'register';
  const isForgot = mode === 'forgot';

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.12),_transparent_34%),radial-gradient(circle_at_bottom_right,_rgba(249,115,22,0.12),_transparent_32%)] bg-[#F8FAFC] px-4 py-8 text-[#111827] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-slate-200 bg-white/80 px-4 py-3 shadow-sm backdrop-blur">
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB]">
            <FaHammer />
          </span>
          <span>
            <span className="block text-sm font-semibold">LabourLink AI</span>
            <span className="block text-xs text-slate-500">{roleContent.role} access</span>
          </span>
        </Link>
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-[#2563EB]">
          <FaArrowLeft /> Back home
        </Link>
      </div>

      <div className="mx-auto mt-8 grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-[0_30px_80px_-30px_rgba(17,24,39,0.35)] backdrop-blur-xl">
          <div className={`inline-flex rounded-full bg-gradient-to-r ${roleContent.accent} px-3 py-1 text-sm font-medium text-white`}>
            {roleContent.eyebrow}
          </div>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">{roleContent.heading}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-600">{roleContent.description}</p>
          <div className="mt-6 inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700">
            {roleContent.pill}
          </div>
          <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-[#F8FAFC] p-5">
            <p className="text-sm font-semibold text-slate-700">{roleContent.illustration.title}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {roleContent.illustration.items.map((item) => (
                <span key={item} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600">{item}</span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }} className="rounded-[2rem] border border-slate-200 bg-white/90 p-6 shadow-[0_30px_80px_-30px_rgba(17,24,39,0.35)] sm:p-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#2563EB]">{roleContent.role} Authentication</p>
              <h2 className="mt-2 text-2xl font-semibold">{isForgot ? 'Reset your password' : isRegister ? 'Create your account' : 'Welcome back'}</h2>
            </div>
            <div className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm font-medium text-slate-600">
              {isForgot ? 'Secure recovery' : isRegister ? 'New here' : 'Returning'}
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button type="button" onClick={() => onToggleMode('login')} className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition ${mode === 'login' ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-600'}`}>Login</button>
            <button type="button" onClick={() => onToggleMode('register')} className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition ${mode === 'register' ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-600'}`}>Sign Up</button>
          </div>

          <div className="mt-6 flex gap-3">
            <SocialButton icon={FaGoogle} label="Google" />
            <SocialButton icon={FaApple} label="Apple" />
            <SocialButton icon={FaFacebookF} label="Facebook" />
          </div>

          <div className="mt-6 flex items-center gap-3 text-sm text-slate-400">
            <div className="h-px flex-1 bg-slate-200" />
            <span>or continue with email or phone</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {(authError || errors.form) && (
            <div className="mt-6 rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {authError || errors.form}
            </div>
          )}
          {successMessage && <div className="mt-6 rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{successMessage}</div>}

          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            {isRegister && (
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Full name</label>
                <input name="name" value={formData.name || ''} onChange={onChange} className="w-full rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 outline-none ring-0 transition focus:border-[#2563EB]" placeholder="Alex Morgan" />
                {errors.name && <p className="mt-2 text-sm text-red-500">{errors.name}</p>}
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">{isRegister ? 'Email' : 'Email or phone'}</label>
              <input name="email" type="text" value={formData.email || ''} onChange={onChange} className="w-full rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 outline-none ring-0 transition focus:border-[#2563EB]" placeholder={isRegister ? 'you@example.com' : 'you@example.com or +91 98765 43210'} />
              {errors.email && <p className="mt-2 text-sm text-red-500">{errors.email}</p>}
            </div>

            {!isForgot && (
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
                <div className="relative">
                  <input name="password" type={showPassword ? 'text' : 'password'} value={formData.password || ''} onChange={onChange} className="w-full rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 pr-12 outline-none ring-0 transition focus:border-[#2563EB]" placeholder="••••••••" />
                  <button type="button" onClick={onTogglePassword} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500">
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.password && <p className="mt-2 text-sm text-red-500">{errors.password}</p>}
              </div>
            )}

            {isRegister && (
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Phone</label>
                <input name="phone" value={formData.phone || ''} onChange={onChange} className="w-full rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 outline-none ring-0 transition focus:border-[#2563EB]" placeholder="+91 98765 43210" />
                {errors.phone && <p className="mt-2 text-sm text-red-500">{errors.phone}</p>}
              </div>
            )}

            <button type="submit" disabled={isSubmitting} className="w-full rounded-full bg-[#2563EB] px-5 py-3 font-semibold text-white shadow-lg shadow-[#2563EB]/20 transition hover:-translate-y-0.5 hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-70">
              {isSubmitting ? 'Please wait...' : isForgot ? 'Send reset link' : isRegister ? 'Create account' : 'Sign in'}
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
            {mode !== 'forgot' ? (
              <button type="button" onClick={() => onToggleMode('forgot')} className="font-medium text-[#2563EB] transition hover:text-[#1d4ed8]">Forgot password?</button>
            ) : (
              <button type="button" onClick={() => onToggleMode('login')} className="font-medium text-[#2563EB] transition hover:text-[#1d4ed8]">Back to login</button>
            )}
            <div>
              {mode === 'register' ? 'Already have an account?' : 'New to LabourLink AI?'}{' '}
              <button type="button" onClick={() => onToggleMode(mode === 'register' ? 'login' : 'register')} className="font-semibold text-[#2563EB]">{mode === 'register' ? 'Login instead' : 'Sign up'}</button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
