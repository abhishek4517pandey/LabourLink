import { motion } from 'framer-motion';

const categoryOptions = ['Plumbing', 'Electrical', 'Cleaning', 'Painting', 'Carpentry', 'AC Repair', 'Home Repair', 'Landscaping'];
const availabilityOptions = ['Any', 'available', 'busy', 'offline', 'Morning', 'Afternoon', 'Evening', 'Weekends'];

export default function DiscoveryFilters({ filters, onChange, onApply, onReset, loading }) {
  return (
    <motion.form
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      onSubmit={onApply}
      className="rounded-[2rem] border border-slate-800 bg-slate-950/95 p-4 shadow-xl shadow-slate-950/40 backdrop-blur-xl sm:p-6"
    >
      <div className="grid gap-4 lg:grid-cols-[1.4fr_0.9fr_0.9fr_0.9fr]">
        <label className="space-y-2 text-sm font-semibold text-slate-200">
          Search services
          <input
            name="search"
            value={filters.search}
            onChange={(event) => onChange('search', event.target.value)}
            placeholder="Plumber, electrician, painter, AC repair..."
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-200">
          Category
          <select
            name="category"
            value={filters.category}
            onChange={(event) => onChange('category', event.target.value)}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="">All categories</option>
            {categoryOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-200">
          Location
          <input
            name="location"
            value={filters.location}
            onChange={(event) => onChange('location', event.target.value)}
            placeholder="Mumbai, Delhi, Pune..."
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-200">
          Availability
          <select
            name="availability"
            value={filters.availability}
            onChange={(event) => onChange('availability', event.target.value)}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          >
            {availabilityOptions.map((option) => (
              <option key={option} value={option === 'Any' ? '' : option}>{option}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[0.8fr_0.8fr_0.8fr_0.8fr]">
        <label className="space-y-2 text-sm font-semibold text-slate-200">
          Min price
          <input
            type="number"
            name="minPrice"
            value={filters.minPrice}
            onChange={(event) => onChange('minPrice', event.target.value)}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-200">
          Max price
          <input
            type="number"
            name="maxPrice"
            value={filters.maxPrice}
            onChange={(event) => onChange('maxPrice', event.target.value)}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-200">
          Minimum rating
          <select
            name="minRating"
            value={filters.minRating}
            onChange={(event) => onChange('minRating', event.target.value)}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="">Any rating</option>
            <option value="4">4+ stars</option>
            <option value="4.5">4.5+ stars</option>
          </select>
        </label>

        <label className="space-y-2 text-sm font-semibold text-slate-200">
          Minimum experience
          <select
            name="minExperience"
            value={filters.minExperience}
            onChange={(event) => onChange('minExperience', event.target.value)}
            className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="">Any experience</option>
            <option value="1">1+ years</option>
            <option value="3">3+ years</option>
            <option value="5">5+ years</option>
            <option value="8">8+ years</option>
          </select>
        </label>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-slate-400">Refine your search with premium filters for project, location, and worker experience.</div>
        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={loading} className="rounded-full bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-70">
            {loading ? 'Searching...' : 'Apply filters'}
          </button>
          <button type="button" onClick={onReset} className="rounded-full border border-slate-700 bg-slate-950 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-blue-500 hover:text-blue-400">
            Reset
          </button>
        </div>
      </div>
    </motion.form>
  );
}
