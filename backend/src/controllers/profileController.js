import CustomerProfile from '../models/CustomerProfile.js';
import WorkerProfile from '../models/WorkerProfile.js';
import User from '../models/User.js';

const createError = (message, status = 400) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const normalizeCustomerPayload = (body) => ({
  address: body.address || '',
  city: body.city || '',
  state: body.state || '',
  country: body.country || 'India',
  preferredServices: Array.isArray(body.preferredServices) ? body.preferredServices : [],
  notificationPreferences: body.notificationPreferences || {},
});

const normalizeWorkerPayload = (body) => ({
  profession: body.profession || '',
  skills: Array.isArray(body.skills) ? body.skills : [],
  experience: body.experience ? Number(body.experience) : 0,
  serviceArea: Array.isArray(body.serviceArea) ? body.serviceArea : [],
  hourlyRate: body.hourlyRate ? Number(body.hourlyRate) : 0,
  availability: body.availability || 'available',
  bio: body.bio || '',
  portfolioImages: Array.isArray(body.portfolioImages) ? body.portfolioImages : [],
  profilePhoto: body.profilePhoto || '',
});

export const createCustomerProfile = async (req, res, next) => {
  try {
    if (req.user.role !== 'customer') {
      return next(createError('Only customers can create a customer profile', 403));
    }

    const existingProfile = await CustomerProfile.findOne({ user: req.user._id });
    if (existingProfile) {
      return next(createError('Customer profile already exists', 409));
    }

    const profile = await CustomerProfile.create({
      user: req.user._id,
      ...normalizeCustomerPayload(req.body),
    });
    await User.findByIdAndUpdate(req.user._id, { profileCompleted: true });

    res.status(201).json({ success: true, message: 'Customer profile created', data: { profile } });
  } catch (error) {
    next(error);
  }
};

export const getCustomerProfile = async (req, res, next) => {
  try {
    const profile = await CustomerProfile.findOne({ user: req.user._id }).populate('user', 'name email phone role avatar');
    if (!profile) {
      return next(createError('Customer profile not found', 404));
    }

    res.status(200).json({ success: true, data: { profile } });
  } catch (error) {
    next(error);
  }
};

export const updateCustomerProfile = async (req, res, next) => {
  try {
    const updatedProfile = await CustomerProfile.findOneAndUpdate(
      { user: req.user._id },
      { $set: normalizeCustomerPayload(req.body) },
      { new: true, runValidators: true }
    );

    if (!updatedProfile) {
      return next(createError('Customer profile not found', 404));
    }

    res.status(200).json({ success: true, message: 'Customer profile updated', data: { profile: updatedProfile } });
  } catch (error) {
    next(error);
  }
};

export const createWorkerProfile = async (req, res, next) => {
  try {
    if (req.user.role !== 'worker') {
      return next(createError('Only workers can create a worker profile', 403));
    }

    const existingProfile = await WorkerProfile.findOne({ user: req.user._id });
    if (existingProfile) {
      return next(createError('Worker profile already exists', 409));
    }

    const profile = await WorkerProfile.create({
      user: req.user._id,
      ...normalizeWorkerPayload(req.body),
    });
    await User.findByIdAndUpdate(req.user._id, { profileCompleted: true });

    res.status(201).json({ success: true, message: 'Worker profile created', data: { profile } });
  } catch (error) {
    next(error);
  }
};

export const getWorkerProfile = async (req, res, next) => {
  try {
    const profile = await WorkerProfile.findOne({ user: req.user._id }).populate('user', 'name email phone role avatar');
    if (!profile) {
      return next(createError('Worker profile not found', 404));
    }

    res.status(200).json({ success: true, data: { profile } });
  } catch (error) {
    next(error);
  }
};

export const updateWorkerProfile = async (req, res, next) => {
  try {
    const updatedProfile = await WorkerProfile.findOneAndUpdate(
      { user: req.user._id },
      { $set: normalizeWorkerPayload(req.body) },
      { new: true, runValidators: true }
    );

    if (!updatedProfile) {
      return next(createError('Worker profile not found', 404));
    }

    res.status(200).json({ success: true, message: 'Worker profile updated', data: { profile: updatedProfile } });
  } catch (error) {
    next(error);
  }
};
