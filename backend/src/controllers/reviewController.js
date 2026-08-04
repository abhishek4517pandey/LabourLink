import Review from '../models/Review.js';
import Booking from '../models/Booking.js';
import WorkerProfile from '../models/WorkerProfile.js';
import Service from '../models/Service.js';
import User from '../models/User.js';

const createError = (message, status = 400) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const recalculateAggregate = async (workerId, serviceId) => {
  const [workerReviews, serviceReviews] = await Promise.all([
    Review.find({ workerId }),
    Review.find({ serviceId }),
  ]);

  const workerAverage = workerReviews.length
    ? workerReviews.reduce((sum, review) => sum + review.rating, 0) / workerReviews.length
    : 0;

  const serviceAverage = serviceReviews.length
    ? serviceReviews.reduce((sum, review) => sum + review.rating, 0) / serviceReviews.length
    : 0;

  await Promise.all([
    WorkerProfile.findOneAndUpdate({ user: workerId }, {
      rating: Number(workerAverage.toFixed(1)),
      totalReviews: workerReviews.length,
    }, { upsert: true, new: true }),
    Service.findByIdAndUpdate(serviceId, {
      averageRating: Number(serviceAverage.toFixed(1)),
      totalReviews: serviceReviews.length,
    }, { new: true }),
  ]);
};

export const createReview = async (req, res, next) => {
  try {
    if (req.user.role !== 'customer') {
      return next(createError('Only customers can submit reviews', 403));
    }

    const { bookingId, rating, review, images = [] } = req.body;

    if (!bookingId || !rating || !review?.trim()) {
      return next(createError('Booking, rating, and review text are required', 400));
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return next(createError('Booking not found', 404));
    }

    if (booking.customer.toString() !== req.user._id.toString()) {
      return next(createError('You can only review your own bookings', 403));
    }

    if (booking.status !== 'Completed') {
      return next(createError('Only completed bookings can be reviewed', 400));
    }

    const existingReview = await Review.findOne({ bookingId });
    if (existingReview) {
      return next(createError('A review already exists for this booking', 409));
    }

    const newReview = await Review.create({
      bookingId,
      customerId: req.user._id,
      workerId: booking.worker,
      serviceId: booking.service,
      rating: Number(rating),
      review: review.trim(),
      images: Array.isArray(images) ? images : [],
    });

    await recalculateAggregate(booking.worker, booking.service);

    const populatedReview = await Review.findById(newReview._id)
      .populate('customerId', 'name avatar')
      .populate('workerId', 'name avatar')
      .populate('serviceId', 'serviceName category');

    res.status(201).json({ success: true, message: 'Review created successfully', data: { review: populatedReview } });
  } catch (error) {
    next(error);
  }
};

export const getReviewsForWorker = async (req, res, next) => {
  try {
    const reviews = await Review.find({ workerId: req.params.workerId })
      .populate('customerId', 'name avatar')
      .populate('serviceId', 'serviceName category')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: { reviews } });
  } catch (error) {
    next(error);
  }
};

export const getReviewsForService = async (req, res, next) => {
  try {
    const reviews = await Review.find({ serviceId: req.params.serviceId })
      .populate('customerId', 'name avatar')
      .populate('workerId', 'name avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: { reviews } });
  } catch (error) {
    next(error);
  }
};

export const getReviewByBooking = async (req, res, next) => {
  try {
    const review = await Review.findOne({ bookingId: req.params.bookingId })
      .populate('customerId', 'name avatar')
      .populate('workerId', 'name avatar')
      .populate('serviceId', 'serviceName category');

    res.status(200).json({ success: true, data: { review } });
  } catch (error) {
    next(error);
  }
};

export const updateReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return next(createError('Review not found', 404));
    }

    if (review.customerId.toString() !== req.user._id.toString()) {
      return next(createError('Only the review author can update it', 403));
    }

    const payload = {};
    if (req.body.rating !== undefined) payload.rating = Number(req.body.rating);
    if (req.body.review !== undefined) payload.review = req.body.review.trim();
    if (req.body.images !== undefined) payload.images = Array.isArray(req.body.images) ? req.body.images : [];

    const updatedReview = await Review.findByIdAndUpdate(req.params.id, { $set: payload }, { new: true, runValidators: true })
      .populate('customerId', 'name avatar')
      .populate('workerId', 'name avatar')
      .populate('serviceId', 'serviceName category');

    await recalculateAggregate(review.workerId, review.serviceId);

    res.status(200).json({ success: true, message: 'Review updated successfully', data: { review: updatedReview } });
  } catch (error) {
    next(error);
  }
};

export const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return next(createError('Review not found', 404));
    }

    if (review.customerId.toString() !== req.user._id.toString()) {
      return next(createError('Only the review author can delete it', 403));
    }

    await Review.findByIdAndDelete(req.params.id);
    await recalculateAggregate(review.workerId, review.serviceId);

    res.status(200).json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    next(error);
  }
};
