import { Link, useLocation } from 'react-router-dom';

const labelMap = {
  customer: 'Customer',
  worker: 'Worker',
  dashboard: 'Dashboard',
  bookings: 'Bookings',
  profile: 'Profile',
  settings: 'Settings',
  services: 'Services',
  reviews: 'Reviews',
  chats: 'Messages',
  book: 'Book',
  search: 'Search',
  workers: 'Workers',
  setup: 'Setup',
};

const isObjectId = (segment) => /^[0-9a-fA-F]{24}$/.test(segment);

const formatSegment = (segment, index, segments) => {
  if (isObjectId(segment)) {
    const previous = segments[index - 1];
    if (previous === 'bookings') return 'Booking details';
    if (previous === 'services') return 'Service details';
    if (previous === 'workers') return 'Worker profile';
    return 'Details';
  }

  return labelMap[segment] || segment.replace(/-/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
};

export default function Breadcrumbs() {
  const location = useLocation();
  const segments = location.pathname.split('/').filter(Boolean);

  if (segments.length === 0) {
    return null;
  }

  return (
    <nav className="mb-6 text-sm text-slate-500" aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link className="transition hover:text-slate-900" to="/">
            Home
          </Link>
        </li>
        {segments.map((segment, index) => {
          const path = `/${segments.slice(0, index + 1).join('/')}`;
          const isLast = index === segments.length - 1;
          const label = formatSegment(segment, index, segments);

          return (
            <li key={path} className="flex items-center gap-2">
              <span className="text-slate-300">/</span>
              {isLast ? (
                <span className="font-semibold text-slate-900 dark:text-slate-100">{label}</span>
              ) : (
                <Link className="transition hover:text-slate-900" to={path}>
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
