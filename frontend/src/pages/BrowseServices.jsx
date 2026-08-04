import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { FaArrowRight, FaMagnifyingGlass } from 'react-icons/fa6';
import DiscoveryFilters from '../components/discovery/DiscoveryFilters';
import ServiceCard from '../components/discovery/ServiceCard';
import { DiscoverySkeletonGrid, EmptyState } from '../components/discovery/DiscoverySkeletons';
import { getDiscoveryServices } from '../services/discovery.service';

const defaultFilters = {
  search: '',
  category: '',
  location: '',
  minPrice: '',
  maxPrice: '',
  minRating: '',
  minExperience: '',
  availability: '',
  sortBy: 'rating_desc',
  page: 1,
  limit: 9,
};

export default function BrowseServices({ initialSearch = '', title = 'Explore services', subtitle = 'Search qualified workers and trusted service providers across your city.' }) {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ ...defaultFilters, search: initialSearch });
  const [appliedFilters, setAppliedFilters] = useState({ ...defaultFilters, search: initialSearch });

  const requestParams = useMemo(() => {
    const nextParams = {
      page: appliedFilters.page,
      limit: appliedFilters.limit,
    };

    if (appliedFilters.search) nextParams.search = appliedFilters.search;
    if (appliedFilters.category) nextParams.category = appliedFilters.category;
    if (appliedFilters.location) nextParams.location = appliedFilters.location;
    if (appliedFilters.minPrice) nextParams.minPrice = appliedFilters.minPrice;
    if (appliedFilters.maxPrice) nextParams.maxPrice = appliedFilters.maxPrice;
    if (appliedFilters.minRating) nextParams.minRating = appliedFilters.minRating;
    if (appliedFilters.minExperience) nextParams.minExperience = appliedFilters.minExperience;
    if (appliedFilters.availability) nextParams.availability = appliedFilters.availability;
    if (appliedFilters.sortBy) nextParams.sortBy = appliedFilters.sortBy;

    return nextParams;
  }, [appliedFilters]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['discovery-services', requestParams],
    queryFn: () => getDiscoveryServices(requestParams),
    staleTime: 60000,
  });

  const services = data?.services || [];
  const pagination = data?.pagination || {};

  const handleFilterChange = (name, value) => {
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const handleApplyFilters = (event) => {
    event.preventDefault();
    setAppliedFilters({ ...filters, page: 1 });
  };

  const handleReset = () => {
    const reset = { ...defaultFilters, search: initialSearch, page: 1, limit: 9 };
    setFilters(reset);
    setAppliedFilters(reset);
  };

  const handlePageChange = (nextPage) => {
    const nextFilters = { ...appliedFilters, page: nextPage };
    setAppliedFilters(nextFilters);
    setFilters(nextFilters);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden rounded-[2.5rem] border border-slate-800 bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900 p-10 shadow-2xl shadow-blue-950/40">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr] lg:items-end">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200 shadow-sm shadow-cyan-500/10">
                <FaSearch className="h-4 w-4 text-cyan-200" /> Premium marketplace
              </div>
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.32em] text-cyan-300/90">Explore Services</p>
                <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">Find the best verified workers for every home job.</h1>
                <p className="max-w-2xl text-base leading-8 text-slate-300">Search workers by service, filter by category, budget, rating, experience, and availability, then book confidently with trusted professionals.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.75rem] bg-white/5 p-5 text-sm text-slate-200 shadow-inner shadow-slate-950/30">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Smart matching</p>
                  <p className="mt-2 text-lg font-semibold">Instantly discover qualified workers for your project.</p>
                </div>
                <div className="rounded-[1.75rem] bg-white/5 p-5 text-sm text-slate-200 shadow-inner shadow-slate-950/30">
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Verified talent</p>
                  <p className="mt-2 text-lg font-semibold">Browse trusted profiles, reviews, and service details.</p>
                </div>
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/40">
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Refine your search</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Powerful filters for every need</h2>
              <p className="mt-4 text-sm leading-7 text-slate-400">Use the filters below to refine by category, budget, rating, experience, and availability.</p>
              <button type="button" onClick={() => window.scrollTo({ top: 900, behavior: 'smooth' })} className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                Jump to filters <FaArrowRight />
              </button>
            </div>
          </div>
        </motion.section>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.08 }} className="mt-10">
          <DiscoveryFilters filters={filters} onChange={handleFilterChange} onApply={handleApplyFilters} onReset={handleReset} loading={isLoading} />
        </motion.div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Marketplace results</p>
            <p className="mt-2 text-2xl font-semibold text-white">{pagination.total || services.length} workers available</p>
          </div>
          <div className="rounded-full border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-slate-300">Sorted by {filters.sortBy === 'price_asc' ? 'Price low → high' : filters.sortBy === 'price_desc' ? 'Price high → low' : filters.sortBy === 'recent' ? 'Newest' : 'Rating'}</div>
        </div>

        {isLoading ? (
          <DiscoverySkeletonGrid count={9} />
        ) : isError ? (
          <EmptyState title="Unable to load services" message="The marketplace is having trouble fetching workers. Please try again." action={<button type="button" onClick={() => window.location.reload()} className="mt-5 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Retry</button>} />
        ) : services.length === 0 ? (
          <EmptyState title="No matches found" message="Try a broader search or remove some filters to see more qualified workers." action={<button type="button" onClick={handleReset} className="mt-5 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">Reset filters</button>} />
        ) : (
          <div className="grid gap-6 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service._id} service={service} />
            ))}
          </div>
        )}

        {services.length > 0 && pagination.totalPages > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button type="button" disabled={pagination.page <= 1} onClick={() => handlePageChange(pagination.page - 1)} className="rounded-full border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 disabled:cursor-not-allowed disabled:opacity-50">
              Previous
            </button>
            <span className="text-sm text-slate-400">Page {pagination.page} of {pagination.totalPages}</span>
            <button type="button" disabled={pagination.page >= pagination.totalPages} onClick={() => handlePageChange(pagination.page + 1)} className="rounded-full border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-200 disabled:cursor-not-allowed disabled:opacity-50">
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
