import mongoose from 'mongoose';
import Service from '../models/Service.js';
import WorkerProfile from '../models/WorkerProfile.js';
import User from '../models/User.js';

const createError = (message, status = 400) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const buildServiceBasePipeline = () => [
  { $match: { isActive: true, availability: { $ne: 'offline' } } },
  {
    $lookup: {
      from: 'users',
      localField: 'worker',
      foreignField: '_id',
      as: 'workerData',
      pipeline: [{ $project: { _id: 1, name: 1, avatar: 1, role: 1 } }],
    },
  },
  { $unwind: { path: '$workerData', preserveNullAndEmptyArrays: true } },
  {
    $lookup: {
      from: 'workerprofiles',
      localField: 'worker',
      foreignField: 'user',
      as: 'workerProfileData',
    },
  },
  { $unwind: { path: '$workerProfileData', preserveNullAndEmptyArrays: true } },
  {
    $addFields: {
      worker: {
        _id: '$workerData._id',
        name: '$workerData.name',
        avatar: '$workerData.avatar',
        role: '$workerData.role',
        profession: '$workerProfileData.profession',
        skills: '$workerProfileData.skills',
        experience: '$workerProfileData.experience',
        serviceArea: '$workerProfileData.serviceArea',
        hourlyRate: '$workerProfileData.hourlyRate',
        availability: '$workerProfileData.availability',
        bio: '$workerProfileData.bio',
        rating: '$workerProfileData.rating',
        totalReviews: '$workerProfileData.totalReviews',
        totalJobs: '$workerProfileData.totalJobs',
        profilePhoto: '$workerProfileData.profilePhoto',
      },
    },
  },
  {
    $project: {
      workerData: 0,
      workerProfileData: 0,
    },
  },
];

const getSortConfig = (sortBy) => {
  switch (sortBy) {
    case 'price_asc':
      return { price: 1 };
    case 'price_desc':
      return { price: -1 };
    case 'recent':
      return { createdAt: -1 };
    case 'rating_desc':
    default:
      return { averageRating: -1, totalReviews: -1, createdAt: -1 };
  }
};

export const getDiscoveryServices = async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(24, Math.max(1, Number(req.query.limit) || 8));
    const skip = (page - 1) * limit;

    const match = {};
    const search = req.query.search?.trim();
    const category = req.query.category?.trim();
    const location = req.query.location?.trim();
    const minPrice = req.query.minPrice ? Number(req.query.minPrice) : undefined;
    const maxPrice = req.query.maxPrice ? Number(req.query.maxPrice) : undefined;
    const minRating = req.query.minRating ? Number(req.query.minRating) : undefined;
    const minExperience = req.query.minExperience ? Number(req.query.minExperience) : undefined;
    const availability = req.query.availability?.trim();
    const workerId = req.query.workerId?.trim();
    const sortBy = req.query.sortBy || 'rating_desc';

    if (workerId && mongoose.Types.ObjectId.isValid(workerId)) {
      match.worker = new mongoose.Types.ObjectId(workerId);
    }

    if (search) {
      const regex = new RegExp(escapeRegex(search), 'i');
      match.$or = [
        { serviceName: regex },
        { category: regex },
        { description: regex },
        { 'worker.name': regex },
        { 'worker.profession': regex },
        { 'worker.skills': { $elemMatch: { $regex: regex } } },
      ];
    }

    if (category) {
      match.category = new RegExp(`^${escapeRegex(category)}$`, 'i');
    }

    if (location) {
      const locationRegex = new RegExp(escapeRegex(location), 'i');
      const locationConditions = [
        { serviceArea: { $elemMatch: { $regex: locationRegex } } },
        { 'worker.serviceArea': { $elemMatch: { $regex: locationRegex } } },
      ];

      if (match.$or) {
        match.$or = [...match.$or, ...locationConditions];
      } else {
        match.$or = locationConditions;
      }
    }

    if (availability) {
      const availabilityRegex = new RegExp(`^${escapeRegex(availability)}$`, 'i');
      const availabilityConditions = [
        { availability: { $regex: availabilityRegex } },
        { 'worker.availability': { $regex: availabilityRegex } },
      ];

      if (match.$or) {
        match.$or = [...match.$or, ...availabilityConditions];
      } else {
        match.$or = availabilityConditions;
      }
    }

    if (minPrice !== undefined) {
      match.price = { ...(match.price || {}), $gte: minPrice };
    }

    if (maxPrice !== undefined) {
      match.price = { ...(match.price || {}), $lte: maxPrice };
    }

    if (minRating !== undefined) {
      match.averageRating = { ...(match.averageRating || {}), $gte: minRating };
    }

    if (minExperience !== undefined) {
      match.experience = { ...(match.experience || {}), $gte: minExperience };
    }

    const pipeline = [
      ...buildServiceBasePipeline(),
    ];

    if (Object.keys(match).length > 0) {
      pipeline.push({ $match: match });
    }

    pipeline.push(
      { $sort: getSortConfig(sortBy) },
      { $facet: {
        items: [{ $skip: skip }, { $limit: limit }],
        totalCount: [{ $count: 'count' }],
      } },
    );

    const [result] = await Service.aggregate(pipeline);
    const items = result?.items || [];
    const total = result?.totalCount?.[0]?.count || 0;

    res.status(200).json({
      success: true,
      data: {
        services: items,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.max(1, Math.ceil(total / limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getDiscoveryServiceById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return next(createError('Invalid service id', 400));
    }

    const [service] = await Service.aggregate([
      ...buildServiceBasePipeline(),
      { $match: { _id: new mongoose.Types.ObjectId(req.params.id) } },
    ]);

    if (!service) {
      return next(createError('Service not found', 404));
    }

    res.status(200).json({ success: true, data: { service } });
  } catch (error) {
    next(error);
  }
};

export const getDiscoveryWorkerProfile = async (req, res, next) => {
  try {
    const userId = req.params.id;

    const profile = await WorkerProfile.findOne({ user: userId })
      .populate({ path: 'user', select: 'name email avatar role' })
      .lean();

    if (!profile) {
      return next(createError('Worker profile not found', 404));
    }

    res.status(200).json({ success: true, data: { profile } });
  } catch (error) {
    next(error);
  }
};
