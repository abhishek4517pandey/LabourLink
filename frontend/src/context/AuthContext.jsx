import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import authService from '../services/auth.service';

export const AuthContext = createContext(null);

const getErrorMessage = (error) => {
  return error?.response?.data?.message || 'Something went wrong. Please try again.';
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);
  const [profile, setProfile] = useState(null);

  const refreshUser = useCallback(async () => {
    setLoading(true);
    setAuthError('');

    try {
      const response = await authService.getCurrentUser();
      const nextUser = response?.user || response?.data?.user || null;
      setUser(nextUser);
      setIsAuthenticated(Boolean(nextUser));
      setProfile(response?.profile || response?.data?.profile || null);
      setHasProfile(Boolean(response?.profileCompleted ?? response?.data?.profileCompleted));
    } catch (error) {
      if (error?.response?.status !== 401 && error?.response?.status !== 403) {
        setAuthError(getErrorMessage(error));
      }
      setUser(null);
      setIsAuthenticated(false);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  const login = useCallback(async (credentials) => {
    setLoading(true);
    setAuthError('');

    try {
      const response = await authService.loginUser(credentials);
      const nextUser = response?.user || response?.data?.user || null;
      setUser(nextUser);
      setIsAuthenticated(Boolean(nextUser));
      setProfile(response?.profile || response?.data?.profile || null);
      setHasProfile(Boolean(response?.profileCompleted ?? response?.data?.profileCompleted));
      return response;
    } catch (error) {
      const message = getErrorMessage(error);
      setAuthError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (payload) => {
    setLoading(true);
    setAuthError('');

    try {
      const response = await authService.registerUser(payload);
      const nextUser = response?.user || response?.data?.user || null;
      setUser(nextUser);
      setIsAuthenticated(Boolean(nextUser));
      setProfile(response?.profile || response?.data?.profile || null);
      setHasProfile(Boolean(response?.profileCompleted ?? response?.data?.profileCompleted));
      return response;
    } catch (error) {
      const message = getErrorMessage(error);
      setAuthError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setLoading(true);
    setAuthError('');

    try {
      await authService.logoutUser();
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      setHasProfile(false);
      setProfile(null);
      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      authError,
      isAuthenticated,
      hasProfile,
      profile,
      setAuthError,
      login,
      register,
      logout,
      refreshUser,
    }),
    [user, loading, authError, isAuthenticated, hasProfile, profile, login, register, logout, refreshUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
