import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Breadcrumbs from '../components/Breadcrumbs';
import { getCustomerProfile, updateCustomerProfile } from '../services/profile.service';

const initialForm = {
  address: '',
  city: '',
  state: '',
  country: 'India',
  emailNotifications: true,
  smsNotifications: false,
};

export default function CustomerSettings() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await getCustomerProfile();
        const profile = response.data?.profile || {};
        setForm({
          address: profile.address || '',
          city: profile.city || '',
          state: profile.state || '',
          country: profile.country || 'India',
          emailNotifications: profile.notificationPreferences?.email ?? true,
          smsNotifications: profile.notificationPreferences?.sms ?? false,
        });
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load profile settings.');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');

    try {
      await updateCustomerProfile({
        address: form.address,
        city: form.city,
        state: form.state,
        country: form.country,
        notificationPreferences: {
          email: form.emailNotifications,
          sms: form.smsNotifications,
        },
      });
      setMessage('Settings saved successfully.');
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <Breadcrumbs />
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Settings</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">Account preferences</h1>
              <p className="mt-3 text-sm leading-7 text-slate-600">Update your customer profile and notification preferences.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => navigate('/customer/profile')} className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                View profile
              </button>
              <button type="button" onClick={async () => { await logout(); navigate('/'); }} className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
                Logout
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-sm text-slate-600 shadow-sm">Loading settings...</div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            {error ? <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div> : null}
            {message ? <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-600">{message}</div> : null}

            <div className="grid gap-6 lg:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-700">
                City
                <input name="city" value={form.city} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500" />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">
                State
                <input name="state" value={form.state} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500" />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700 col-span-2">
                Address
                <input name="address" value={form.address} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500" />
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">
                Country
                <input name="country" value={form.country} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500" />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="inline-flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-700 transition hover:border-blue-300">
                <input type="checkbox" name="emailNotifications" checked={form.emailNotifications} onChange={handleChange} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                <span>Receive email notifications</span>
              </label>
              <label className="inline-flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-700 transition hover:border-blue-300">
                <input type="checkbox" name="smsNotifications" checked={form.smsNotifications} onChange={handleChange} className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                <span>Receive SMS notifications</span>
              </label>
            </div>

            <div className="flex flex-wrap gap-3">
              <button type="submit" disabled={saving} className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70">
                {saving ? 'Saving...' : 'Save settings'}
              </button>
              <button type="button" onClick={() => navigate('/customer/dashboard')} className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
                Back to dashboard
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
