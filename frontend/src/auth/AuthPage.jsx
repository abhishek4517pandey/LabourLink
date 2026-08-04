import { useMemo, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import { customerAuthContent, workerAuthContent, authModes } from './authData';
import { useAuth } from '../hooks/useAuth';
import authService from '../services/auth.service';
import { getAuthPath, getRoleHomePath } from '../utils/routePaths';

const initialState = { name: '', email: '', password: '', phone: '' };

export default function AuthPage() {
  const { role = 'customer', mode = 'login' } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, register, authError, setAuthError } = useAuth();

  const roleContent = useMemo(() => (role === 'worker' ? workerAuthContent : customerAuthContent), [role]);
  const currentMode = ['login', 'register', 'forgot'].includes(mode) ? mode : 'login';

  const validate = () => {
    const nextErrors = {};

    if (!formData.email.trim()) {
      nextErrors.email = 'Email or phone is required.';
    } else if (currentMode === 'register' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email.';
    } else if (currentMode !== 'register' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) && !/^\+?[1-9]\d{9,14}$/.test(formData.email.trim().replace(/[\s()-]/g, ''))) {
      nextErrors.email = 'Enter a valid email or phone number.';
    }

    if (currentMode !== 'forgot') {
      if (!formData.password.trim()) {
        nextErrors.password = 'Password is required.';
      } else if (formData.password.length < 8) {
        nextErrors.password = 'Use at least 8 characters.';
      }
    }

    if (currentMode === 'register') {
      if (!formData.name.trim()) {
        nextErrors.name = 'Please enter your full name.';
      }
      if (!formData.phone.trim()) {
        nextErrors.phone = 'Phone number is required.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const getRedirectPath = (responseProfileCompleted) => {
    const fallbackPath = getRoleHomePath(role, responseProfileCompleted);
    return location.state?.redirectTo || location.state?.from?.pathname || fallbackPath;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setAuthError('');
    setSuccessMessage('');

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role,
      };

      if (currentMode === 'forgot') {
        const response = await authService.requestPasswordReset({ identifier: formData.email });
        setSuccessMessage(response.message);
      } else if (currentMode === 'register') {
        const response = await register(payload);
        const profileCompleted = Boolean(response?.profileCompleted ?? response?.data?.profileCompleted);
        navigate(getRedirectPath(profileCompleted), { replace: true });
      } else {
        const response = await login({ identifier: formData.email, password: formData.password, role });
        const profileCompleted = Boolean(response?.profileCompleted ?? response?.data?.profileCompleted);
        navigate(getRedirectPath(profileCompleted), { replace: true });
      }
    } catch (error) {
      setErrors({ form: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setSuccessMessage('');
    setAuthError('');
  };

  return (
    <AuthLayout
      roleContent={roleContent}
      mode={currentMode}
      onToggleMode={(nextMode) => {
        setErrors({});
        setSuccessMessage('');
        navigate(`${getAuthPath(role, nextMode)}${location.search}`, { state: location.state });
      }}
      showPassword={showPassword}
      onTogglePassword={() => setShowPassword((current) => !current)}
      onSubmit={handleSubmit}
      formData={formData}
      onChange={handleChange}
      errors={errors}
      authError={authError}
      successMessage={successMessage}
      isSubmitting={isSubmitting}
    />
  );
}
