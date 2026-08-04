import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import { getCustomerProfile } from '../services/profile.service';

export default function CustomerProfile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await getCustomerProfile();
        setProfile(response.data?.profile || null);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load your profile.');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <Breadcrumbs />
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Profile</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">Customer account</h1>
              <p className="mt-3 text-sm leading-7 text-slate-600">Review your account details and update your settings from a single place.</p>
            </div>
            <button type="button" onClick={() => navigate('/customer/settings')} className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
              Edit settings
            </button>
          </div>
        </div>

        {loading ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-sm text-slate-600 shadow-sm">Loading profile...</div>
        ) : error ? (
          <div className="rounded-[2rem] border border-red-200 bg-red-50 p-10 text-sm text-red-600 shadow-sm">{error}</div>
        ) : profile ? (
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Basic information</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Name</p>
                  <p className="font-semibold text-slate-900">{profile.user?.name || 'N/A'}</p>
                </div>
                <div className="space-y-2 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="font-semibold text-slate-900">{profile.user?.email || 'N/A'}</p>
                </div>
                <div className="space-y-2 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Phone</p>
                  <p className="font-semibold text-slate-900">{profile.user?.phone || 'N/A'}</p>
                </div>
                <div className="space-y-2 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="font-semibold text-slate-900">{profile.city || 'N/A'}, {profile.country || 'N/A'}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900">Contact address</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{profile.address || 'No address provided yet.'}</p>
              </div>
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900">Preferences</h3>
                <div className="mt-4 space-y-3 text-sm text-slate-600">
                  <p>Email notifications: <span className="font-semibold text-slate-900">{profile.notificationPreferences?.email ? 'Enabled' : 'Disabled'}</span></p>
                  <p>SMS notifications: <span className="font-semibold text-slate-900">{profile.notificationPreferences?.sms ? 'Enabled' : 'Disabled'}</span></p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-10 text-sm text-slate-600 shadow-sm">No profile data is available yet.</div>
        )}
      </div>
    </div>
  );
}
