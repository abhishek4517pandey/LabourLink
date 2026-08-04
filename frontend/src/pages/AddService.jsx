import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createService } from '../services/service.service';

const initialState = {
  serviceName: '',
  category: '',
  description: '',
  price: '',
  pricingType: 'fixed',
  experience: '',
  serviceArea: '',
  images: '',
  availability: 'available',
  isActive: true,
};

export default function AddService() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const nextErrors = {};
    if (!form.serviceName.trim()) nextErrors.serviceName = 'Service name is required.';
    if (!form.category.trim()) nextErrors.category = 'Category is required.';
    if (!form.description.trim() || form.description.trim().length < 20) nextErrors.description = 'Description should be at least 20 characters.';
    if (!form.price || Number(form.price) <= 0) nextErrors.price = 'Price must be greater than zero.';
    if (!form.experience || Number(form.experience) < 0) nextErrors.experience = 'Experience is required.';
    if (!form.serviceArea.trim()) nextErrors.serviceArea = 'Service area is required.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});

    try {
      await createService({
        serviceName: form.serviceName,
        category: form.category,
        description: form.description,
        price: Number(form.price),
        pricingType: form.pricingType,
        experience: Number(form.experience),
        serviceArea: form.serviceArea.split(',').map((value) => value.trim()).filter(Boolean),
        images: form.images.split(',').map((value) => value.trim()).filter(Boolean),
        availability: form.availability,
        isActive: form.isActive,
      });
      navigate('/worker/services');
    } catch (error) {
      setErrors({ form: error?.response?.data?.message || 'Unable to add service right now.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-500">Worker Services</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Add a new service</h1>
            <p className="mt-2 text-sm text-slate-600">Create a professional service listing that customers can discover and book.</p>
          </div>
          <button type="button" onClick={() => navigate('/worker/services')} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">Back to services</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {errors.form && <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{errors.form}</div>}

          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Service name
              <input name="serviceName" value={form.serviceName} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-orange-500" />
              {errors.serviceName && <p className="text-sm text-red-500">{errors.serviceName}</p>}
            </label>

            <label className="space-y-2 text-sm font-medium text-slate-700">
              Category
              <input name="category" value={form.category} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-orange-500" />
              {errors.category && <p className="text-sm text-red-500">{errors.category}</p>}
            </label>
          </div>

          <label className="block space-y-2 text-sm font-medium text-slate-700">
            Description
            <textarea name="description" value={form.description} onChange={handleChange} rows="5" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-orange-500" />
            {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
          </label>

          <div className="grid gap-6 lg:grid-cols-3">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Price
              <input type="number" name="price" value={form.price} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-orange-500" />
              {errors.price && <p className="text-sm text-red-500">{errors.price}</p>}
            </label>

            <label className="space-y-2 text-sm font-medium text-slate-700">
              Pricing type
              <select name="pricingType" value={form.pricingType} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-orange-500">
                <option value="fixed">Fixed</option>
                <option value="hourly">Hourly</option>
              </select>
            </label>

            <label className="space-y-2 text-sm font-medium text-slate-700">
              Experience (years)
              <input type="number" name="experience" value={form.experience} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-orange-500" />
              {errors.experience && <p className="text-sm text-red-500">{errors.experience}</p>}
            </label>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Service area (comma separated)
              <input name="serviceArea" value={form.serviceArea} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-orange-500" />
              {errors.serviceArea && <p className="text-sm text-red-500">{errors.serviceArea}</p>}
            </label>

            <label className="space-y-2 text-sm font-medium text-slate-700">
              Image URLs (comma separated)
              <input name="images" value={form.images} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-orange-500" />
            </label>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Availability
              <select name="availability" value={form.availability} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-orange-500">
                <option value="available">Available</option>
                <option value="busy">Busy</option>
                <option value="offline">Offline</option>
              </select>
            </label>

            <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
              <input name="isActive" type="checkbox" checked={form.isActive} onChange={handleChange} className="h-4 w-4 rounded border-slate-300 accent-orange-500" />
              Mark this service active
            </label>
          </div>

          <div className="flex justify-end">
            <button type="submit" disabled={loading} className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70">
              {loading ? 'Saving...' : 'Create service'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
