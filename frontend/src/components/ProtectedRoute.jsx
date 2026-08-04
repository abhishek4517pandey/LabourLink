import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { getLoginPathForRoute, getRoleHomePath } from '../utils/routePaths';

export default function ProtectedRoute({ children, allowedRoles = [], requireIncomplete = false }) {
  const { user, isAuthenticated, loading, hasProfile } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] text-sm font-medium text-slate-600">
        Checking your session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={getLoginPathForRoute(location.pathname)} replace state={{ from: location, redirectTo: location.pathname }} />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    return <Navigate to={getRoleHomePath(user?.role, true)} replace />;
  }

  if (requireIncomplete && hasProfile) {
    return <Navigate to={getRoleHomePath(user?.role, true)} replace />;
  }

  return children;
}
