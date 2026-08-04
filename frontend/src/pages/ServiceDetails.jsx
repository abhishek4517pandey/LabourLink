import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getServiceById } from '../services/service.service';

export default function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadService = async () => {
      try {
        const response = await getServiceById(id);
        setService(response.data?.service || null);
      } catch (err) {
        setError(err?.response?.data?.message || 'Unable to load service details.');
      } finally {
        setLoading(false);
      }
    };

    loadService();
  }, [id]);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <button type="button" onClick={() => navigate('/worker/services')} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">Back to services</button>

        {loading ? (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">Loading service details...</div>
        ) : error ? (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-600">{error}</div>
        ) : service ? (
          <div className="mt-8 space-y-8">
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-500">Service details</p>
                <h1 className="mt-3 text-3xl font-semibold text-slate-900">{service.serviceName}</h1>
                <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
              </div>
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm text-slate-500">Starting price</p>
                <p className="mt-2 text-3xl font-semibold text-slate-900">₹{service.price}</p>
                <p className="mt-2 text-sm text-slate-600">{service.pricingType}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white px-3 py-1 text-sm text-slate-600">{service.category}</span>
                  <span className="rounded-full bg-white px-3 py-1 text-sm text-slate-600">{service.availability}</span>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6">
                <h2 className="text-lg font-semibold text-slate-900">Service info</h2>
                <div className="mt-4 space-y-3 text-sm text-slate-600">
                  <p><span className="font-semibold text-slate-900">Experience:</span> {service.experience} years</p>
                  <p><span className="font-semibold text-slate-900">Service area:</span> {Array.isArray(service.serviceArea) ? service.serviceArea.join(', ') : service.serviceArea}</p>
                  <p><span className="font-semibold text-slate-900">Active:</span> {service.isActive ? 'Yes' : 'No'}</p>
                  <p><span className="font-semibold text-slate-900">Rating:</span> {service.averageRating}/5</p>
                  <p><span className="font-semibold text-slate-900">Reviews:</span> {service.totalReviews}</p>
                </div>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-white p-6">
                <h2 className="text-lg font-semibold text-slate-900">Images</h2>
                {Array.isArray(service.images) && service.images.length > 0 ? (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {service.images.map((image) => (
                      <img key={image} src={image} alt={service.serviceName} className="h-32 w-full rounded-2xl object-cover" />
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-slate-600">No images added yet.</p>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
