export const getRoleFromPath = (role) => (role === 'worker' ? 'worker' : 'customer');

export const getAuthPath = (role, mode = 'login') => {
  const normalizedRole = getRoleFromPath(role);
  return `/${normalizedRole}/auth/${mode}`;
};

export const getLoginPathForRoute = (pathname = '') => {
  if (pathname.startsWith('/worker/')) {
    return '/worker/auth/login';
  }

  return '/customer/auth/login';
};

export const getRoleHomePath = (role, hasProfile = false) => {
  const normalizedRole = getRoleFromPath(role);

  if (normalizedRole === 'worker') {
    return hasProfile ? '/worker/dashboard' : '/worker/setup';
  }

  return hasProfile ? '/customer/dashboard' : '/customer/setup';
};

export const getRouteFallbackPath = (pathname = '', hasProfile = false) => {
  if (pathname.startsWith('/worker/')) {
    return getRoleHomePath('worker', hasProfile);
  }

  return getRoleHomePath('customer', hasProfile);
};
