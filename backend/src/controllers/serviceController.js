import Service from '../models/Service.js';

const createError = (message, status = 400) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const normalizeServicePayload = (body) => ({
  serviceName: body.serviceName || '',
  category: body.category || '',
  description: body.description || '',
  price: body.price ? Number(body.price) : 0,
  pricingType: body.pricingType || 'fixed',
  experience: body.experience ? Number(body.experience) : 0,
  serviceArea: Array.isArray(body.serviceArea) ? body.serviceArea : [],
  images: Array.isArray(body.images) ? body.images : [],
  availability: body.availability || 'available',
  isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
  averageRating: body.averageRating ? Number(body.averageRating) : 0,
  totalReviews: body.totalReviews ? Number(body.totalReviews) : 0,
});

export const createService = async (req, res, next) => {
  try {
    if (req.user.role !== 'worker') {
      return next(createError('Only workers can create services', 403));
    }

    const service = await Service.create({
      worker: req.user._id,
      ...normalizeServicePayload(req.body),
    });

    res.status(201).json({ success: true, message: 'Service created successfully', data: { service } });
  } catch (error) {
    next(error);
  }
};

export const getMyServices = async (req, res, next) => {
  try {
    const services = await Service.find({ worker: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: { services } });
  } catch (error) {
    next(error);
  }
};

export const getServiceById = async (req, res, next) => {
  try {
    const service = await Service.findOne({ _id: req.params.id, worker: req.user._id });
    if (!service) {
      return next(createError('Service not found', 404));
    }

    res.status(200).json({ success: true, data: { service } });
  } catch (error) {
    next(error);
  }
};

export const updateService = async (req, res, next) => {
  try {
    const updatedService = await Service.findOneAndUpdate(
      { _id: req.params.id, worker: req.user._id },
      { $set: normalizeServicePayload(req.body) },
      { new: true, runValidators: true }
    );

    if (!updatedService) {
      return next(createError('Service not found', 404));
    }

    res.status(200).json({ success: true, message: 'Service updated successfully', data: { service: updatedService } });
  } catch (error) {
    next(error);
  }
};

export const deleteService = async (req, res, next) => {
  try {
    const deletedService = await Service.findOneAndDelete({ _id: req.params.id, worker: req.user._id });
    if (!deletedService) {
      return next(createError('Service not found', 404));
    }

    res.status(200).json({ success: true, message: 'Service deleted successfully' });
  } catch (error) {
    next(error);
  }
};
