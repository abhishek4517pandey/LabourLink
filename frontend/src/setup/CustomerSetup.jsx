import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SetupLayout from './SetupLayout';
import { customerCities } from './setupData';
import { createCustomerProfile } from '../services/profile.service';
import { useAuth } from '../hooks/useAuth';

const steps = [
  { label: 'Personal details' },
  { label: 'Location & photo' }
];

const initialState = { fullName: '', phone: '', city: '', address: '', photo: '' };

export default function CustomerSetup() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [activeStep, setActiveStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const progress = useMemo(() => Math.round((activeStep / steps.length) * 100), [activeStep]);

  const validateStep = () => {
    const nextErrors = {};
    if (activeStep === 1) {
      if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
      if (!form.phone.trim()) nextErrors.phone = 'Phone is required.';
      if (!form.city) nextErrors.city = 'City is required.';
    }
    if (activeStep === 2) {
      if (!form.address.trim()) nextErrors.address = 'Address is required.';
      if (!form.photo.trim()) nextErrors.photo = 'Profile photo is required.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    setActiveStep((current) => current + 1);
  };

  const handleBack = () => setActiveStep((current) => Math.max(1, current - 1));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validateStep()) return;

    setSubmitting(true);
    setErrors({});

    try {
      await createCustomerProfile({
        address: form.address,
        city: form.city,
        state: '',
        country: 'India',
        preferredServices: [],
        profilePhoto: form.photo,
      });
      await refreshUser();
      navigate('/customer/dashboard');
    } catch (error) {
      setErrors({ form: error?.response?.data?.message || 'Unable to save your profile right now.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  return (
    <SetupLayout title="Customer setup" subtitle="Complete your profile to start booking trusted specialists." steps={steps} activeStep={activeStep}>
      <div className="space-y-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Profile completion</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{progress}% done</p>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {errors.form && <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{errors.form}</div>}
          {activeStep === 1 ? (
            <div className="grid gap-6 lg:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-700">Full Name
                <input name="fullName" value={form.fullName} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600" placeholder="Priya Sharma" />
                {errors.fullName && <p className="text-sm text-red-500">{errors.fullName}</p>}
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">Phone
                <input name="phone" value={form.phone} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600" placeholder="+91 98765 43210" />
                {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">City
                <select name="city" value={form.city} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600">
                  <option value="">Choose city</option>
                  {customerCities.map((city) => <option key={city} value={city}>{city}</option>)}
                </select>
                {errors.city && <p className="text-sm text-red-500">{errors.city}</p>}
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">Address
                <input name="address" value={form.address} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600" placeholder="123 MG Road, Bangalore" />
                {errors.address && <p className="text-sm text-red-500">{errors.address}</p>}
              </label>
            </div>
          ) : (
            <div className="space-y-6">
              <label className="space-y-2 text-sm font-medium text-slate-700">Profile Photo URL
                <input name="photo" value={form.photo} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-600" placeholder="https://example.com/photo.jpg" />
                {errors.photo && <p className="text-sm text-red-500">{errors.photo}</p>}
              </label>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">Why we ask for a photo</p>
                <p className="mt-2">A profile photo helps specialists build trust with customers and speeds up booking approvals.</p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {activeStep > 1 && <button type="button" onClick={handleBack} className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">Back</button>}
            {activeStep < steps.length ? (
              <button type="button" onClick={handleNext} className="ml-auto rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1d4ed8]">Continue</button>
            ) : (
              <button type="submit" disabled={submitting} className="ml-auto rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-70">
                {submitting ? 'Saving profile...' : 'Finish setup'}
              </button>
            )}
          </div>
        </form>
      </div>
    </SetupLayout>
  );
}
