import User from '../models/User.js';
import CustomerProfile from '../models/CustomerProfile.js';
import WorkerProfile from '../models/WorkerProfile.js';
import { env } from '../config/env.js';
import { generateToken } from '../utils/generateToken.js';

const createError = (message, status = 400) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const setAuthCookie = (res, token) => {
  res.cookie('token', token, {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

const isValidEmail = (value) => /^([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+)\.([a-zA-Z]{2,})$/.test(value);

const isValidPhone = (value) => /^\+?[1-9]\d{9,14}$/.test(value);
const normalizePhone = (value) => String(value).replace(/[\s()-]/g, '');

const getProfile = async (user) => {
  const Profile = user.role === 'customer' ? CustomerProfile : WorkerProfile;
  return Profile.findOne({ user: user._id });
};

const serializeAuthData = async (user) => {
  const profile = await getProfile(user);
  if (profile && !user.profileCompleted) {
    await User.findByIdAndUpdate(user._id, { profileCompleted: true });
    user.profileCompleted = true;
  }

  return {
    user,
    profile,
    profileCompleted: Boolean(user.profileCompleted && profile),
  };
};

export const register = async (req, res, next) => {
  try {
    const { name, email, phone, password, role = 'customer' } = req.body;

    if (!name || !email || !phone || !password) {
      return next(createError('Please provide name, email, phone, and password'));
    }

    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedPhone = normalizePhone(phone);

    if (trimmedName.length < 2) {
      return next(createError('Name must be at least 2 characters long'));
    }

    if (!isValidEmail(normalizedEmail)) {
      return next(createError('Please provide a valid email address'));
    }

    if (!isValidPhone(normalizedPhone)) {
      return next(createError('Please provide a valid phone number'));
    }

    if (password.length < 8) {
      return next(createError('Password must be at least 8 characters long'));
    }

    if (!['customer', 'worker'].includes(role)) {
      return next(createError('Role must be either customer or worker'));
    }

    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { phone: normalizedPhone }],
    });

    if (existingUser) {
      const duplicateField = existingUser.email === normalizedEmail ? 'email' : 'phone';
      return next(createError(`A user with that ${duplicateField} already exists`, 409));
    }

    const user = await User.create({
      name: trimmedName,
      email: normalizedEmail,
      phone: normalizedPhone,
      password,
      role,
    });

    const token = generateToken(user._id);
    setAuthCookie(res, token);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: await serializeAuthData(user),
    });
  } catch (error) {
    if (error.code === 11000) {
      return next(createError('An account with that email or phone already exists', 409));
    }
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { identifier, password, role } = req.body;

    if (!identifier || !password) {
      return next(createError('Please provide an email/phone and password'));
    }

    const normalizedIdentifier = String(identifier).trim();
    const query = normalizedIdentifier.includes('@')
      ? { email: normalizedIdentifier.toLowerCase() }
      : { phone: normalizePhone(normalizedIdentifier) };

    const user = await User.findOne(query).select('+password');

    if (!user) {
      return next(createError('Account not found. Please register.', 404));
    }

    if (role && user.role !== role) {
      return next(createError('This account belongs to a different role.', 403));
    }

    const isPasswordValid = await user.comparePassword(password);

    if (!isPasswordValid) {
      return next(createError('Invalid email/phone or password', 401));
    }

    const token = generateToken(user._id);
    setAuthCookie(res, token);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: await serializeAuthData(user),
    });
  } catch (error) {
    next(error);
  }
};

export const requestPasswordReset = async (req, res, next) => {
  try {
    const { identifier } = req.body;

    if (!identifier) {
      return next(createError('Please provide an email or phone number'));
    }

    const normalizedIdentifier = String(identifier).trim();
    const query = normalizedIdentifier.includes('@')
      ? { email: normalizedIdentifier.toLowerCase() }
      : { phone: normalizePhone(normalizedIdentifier) };

    await User.exists(query);

    res.status(200).json({
      success: true,
      message: 'If an account exists, password reset instructions have been requested.',
    });
  } catch (error) {
    next(error);
  }
};

export const logout = (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: env.NODE_ENV === 'production' ? 'none' : 'lax',
  });

  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
};

export const getCurrentUser = async (req, res, next) => {
  try {
    const data = await serializeAuthData(req.user);

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};
