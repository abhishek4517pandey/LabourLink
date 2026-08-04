import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteService, getMyServices } from '../services/service.service';

export default function MyServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadServices = async () => {
    try {
      setLoading(true);
      const response = await getMyServices();
      setServices(response.data?.services || []);
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to load services.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;

    try {
      await deleteService(id);
      setServices((current) => current.filter((service) => service._id !== id));
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to delete service.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-500">Worker Services</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">My services</h1>
            <p className="mt-2 text-sm text-slate-600">Manage your service listings with a simple dashboard.</p>
          </div>
          <button type="button" onClick={() => navigate('/worker/services/add')} className="rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white">Add service</button>
        </div>

        {error && <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}

        {loading ? (
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 text-sm text-slate-600 shadow-sm">Loading your services...</div>
        ) : services.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600 shadow-sm">
            <p className="text-lg font-semibold text-slate-900">No services yet</p>
            <p className="mt-2">Create your first service listing to start attracting customers.</p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service) => (
              <div key={service._id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{service.serviceName}</p>
                    <p className="mt-1 text-sm text-slate-500">{service.category}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${service.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                    {service.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-600">{service.description}</p>

                <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
                  <span className="rounded-full bg-slate-100 px-3 py-1">₹{service.price}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1">{service.pricingType}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1">{service.availability}</span>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button type="button" onClick={() => navigate(`/worker/services/${service._id}`)} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">View</button>
                  <button type="button" onClick={() => navigate(`/worker/services/edit/${service._id}`)} className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white">Edit</button>
                  <button type="button" onClick={() => handleDelete(service._id)} className="rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
