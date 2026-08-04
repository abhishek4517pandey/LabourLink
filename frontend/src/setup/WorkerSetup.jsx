import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SetupLayout from './SetupLayout';
import { workerAvailability, workerExperience, workerProfessions, workerServiceAreas, workerSkills } from './setupData';
import { createWorkerProfile } from '../services/profile.service';
import { useAuth } from '../hooks/useAuth';

const steps = [
  { label: 'Business profile' },
  { label: 'Services & availability' },
  { label: 'Portfolio images' }
];

const initialState = {
  fullName: '',
  phone: '',
  profession: '',
  experience: '',
  skills: [],
  serviceArea: '',
  price: '',
  about: '',
  availability: '',
  photo: '',
  portfolio: ''
};

export default function WorkerSetup() {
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
      if (!form.profession) nextErrors.profession = 'Profession is required.';
      if (!form.experience) nextErrors.experience = 'Experience is required.';
    }
    if (activeStep === 2) {
      if (!form.skills.length) nextErrors.skills = 'At least one skill is required.';
      if (!form.serviceArea) nextErrors.serviceArea = 'Service area is required.';
      if (!form.price.trim()) nextErrors.price = 'Starting price is required.';
      if (!form.about.trim()) nextErrors.about = 'Provide a short description.';
      if (!form.availability) nextErrors.availability = 'Availability is required.';
    }
    if (activeStep === 3) {
      if (!form.photo.trim()) nextErrors.photo = 'Profile photo is required.';
      if (!form.portfolio.trim()) nextErrors.portfolio = 'Portfolio image URLs are required.';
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
      await createWorkerProfile({
        profession: form.profession,
        skills: form.skills,
        experience: Number(form.experience),
        serviceArea: [form.serviceArea],
        hourlyRate: Number(form.price.replace(/[^0-9]/g, '')) || 0,
        availability: form.availability,
        bio: form.about,
        portfolioImages: form.portfolio.split(',').map((item) => item.trim()).filter(Boolean),
        profilePhoto: form.photo,
      });
      await refreshUser();
      navigate('/worker/dashboard');
    } catch (error) {
      setErrors({ form: error?.response?.data?.message || 'Unable to save your profile right now.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    if (type === 'checkbox') {
      setForm((current) => ({
        ...current,
        skills: checked ? [...current.skills, value] : current.skills.filter((skill) => skill !== value)
      }));
      setErrors((current) => ({ ...current, skills: '' }));
      return;
    }
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  return (
    <SetupLayout title="Worker setup" subtitle="Build your worker profile to start receiving local jobs." steps={steps} activeStep={activeStep}>
      <div className="space-y-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Profile completion</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{progress}% done</p>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {errors.form && <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{errors.form}</div>}
          {activeStep === 1 && (
            <div className="grid gap-6 lg:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-slate-700">Full Name
                <input name="fullName" value={form.fullName} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-orange-500" placeholder="Ravi Kumar" />
                {errors.fullName && <p className="text-sm text-red-500">{errors.fullName}</p>}
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">Phone
                <input name="phone" value={form.phone} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-orange-500" placeholder="+91 98765 43210" />
                {errors.phone && <p className="text-sm text-red-500">{errors.phone}</p>}
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">Profession
                <select name="profession" value={form.profession} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-orange-500">
                  <option value="">Select profession</option>
                  {workerProfessions.map((profession) => <option key={profession} value={profession}>{profession}</option>)}
                </select>
                {errors.profession && <p className="text-sm text-red-500">{errors.profession}</p>}
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">Experience
                <select name="experience" value={form.experience} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-orange-500">
                  <option value="">Select experience</option>
                  {workerExperience.map((range) => <option key={range} value={range}>{range}</option>)}
                </select>
                {errors.experience && <p className="text-sm text-red-500">{errors.experience}</p>}
              </label>
            </div>
          )}

          {activeStep === 2 && (
            <div className="space-y-6">
              <div className="grid gap-6 lg:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-slate-700">Skills
                  <div className="grid gap-3 sm:grid-cols-2">
                    {workerSkills.map((skill) => (
                      <label key={skill} className="flex cursor-pointer items-center gap-3 rounded-3xl border border-slate-200 bg-white px-4 py-3 transition hover:border-orange-400">
                        <input type="checkbox" name="skills" value={skill} checked={form.skills.includes(skill)} onChange={handleChange} className="h-4 w-4 accent-orange-500" />
                        <span>{skill}</span>
                      </label>
                    ))}
                  </div>
                  {errors.skills && <p className="text-sm text-red-500">{errors.skills}</p>}
                </label>
                <label className="space-y-2 text-sm font-medium text-slate-700">Service Area
                  <select name="serviceArea" value={form.serviceArea} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-orange-500">
                    <option value="">Choose service area</option>
                    {workerServiceAreas.map((area) => <option key={area} value={area}>{area}</option>)}
                  </select>
                  {errors.serviceArea && <p className="text-sm text-red-500">{errors.serviceArea}</p>}
                </label>
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                <label className="space-y-2 text-sm font-medium text-slate-700">Starting Price
                  <input name="price" value={form.price} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-orange-500" placeholder="₹500/hr" />
                  {errors.price && <p className="text-sm text-red-500">{errors.price}</p>}
                </label>
                <label className="space-y-2 text-sm font-medium text-slate-700">Availability
                  <select name="availability" value={form.availability} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-orange-500">
                    <option value="">Choose availability</option>
                    {workerAvailability.map((available) => <option key={available} value={available}>{available}</option>)}
                  </select>
                  {errors.availability && <p className="text-sm text-red-500">{errors.availability}</p>}
                </label>
              </div>
              <label className="space-y-2 text-sm font-medium text-slate-700">About you
                <textarea name="about" value={form.about} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-orange-500" rows="5" placeholder="Describe your experience and working style." />
                {errors.about && <p className="text-sm text-red-500">{errors.about}</p>}
              </label>
            </div>
          )}

          {activeStep === 3 && (
            <div className="space-y-6">
              <label className="space-y-2 text-sm font-medium text-slate-700">Profile Photo URL
                <input name="photo" value={form.photo} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-orange-500" placeholder="https://example.com/profile.jpg" />
                {errors.photo && <p className="text-sm text-red-500">{errors.photo}</p>}
              </label>
              <label className="space-y-2 text-sm font-medium text-slate-700">Portfolio Images URLs
                <textarea name="portfolio" value={form.portfolio} onChange={handleChange} className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-orange-500" rows="4" placeholder="Add image URLs separated by commas" />
                {errors.portfolio && <p className="text-sm text-red-500">{errors.portfolio}</p>}
              </label>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
                <p className="font-semibold text-slate-900">Portfolio tips</p>
                <p className="mt-2">Share 2–3 work examples to help customers trust your skills and win more bookings.</p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {activeStep > 1 && <button type="button" onClick={handleBack} className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">Back</button>}
            {activeStep < steps.length ? (
              <button type="button" onClick={handleNext} className="ml-auto rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">Continue</button>
            ) : (
              <button type="submit" disabled={submitting} className="ml-auto rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70">
                {submitting ? 'Saving profile...' : 'Complete setup'}
              </button>
            )}
          </div>
        </form>
      </div>
    </SetupLayout>
  );
}
