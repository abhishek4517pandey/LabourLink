import Booking from '../models/Booking.js';
import Service from '../models/Service.js';
import User from '../models/User.js';

const createError = (message, status = 400) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

const normalizeBookingPayload = (body) => ({
  bookingDate: body.bookingDate ? new Date(body.bookingDate) : null,
  bookingTime: body.bookingTime || '',
  address: body.address || '',
  notes: body.notes || '',
  price: body.price ? Number(body.price) : 0,
  status: body.status || 'Pending',
  paymentStatus: body.paymentStatus || 'Pending',
});

export const createBooking = async (req, res, next) => {
  try {
    if (req.user.role !== 'customer') {
      return next(createError('Only customers can create bookings', 403));
    }

    const { serviceId, workerId, bookingDate, bookingTime, address, notes, price } = req.body;

    if (!serviceId || !workerId) {
      return next(createError('Service and worker are required', 400));
    }

    const [service, worker] = await Promise.all([
      Service.findById(serviceId),
      User.findById(workerId),
    ]);

    if (!service) {
      return next(createError('Service not found', 404));
    }

    if (!worker || worker.role !== 'worker') {
      return next(createError('Worker not found', 404));
    }

    const booking = await Booking.create({
      customer: req.user._id,
      worker: worker._id,
      service: service._id,
      bookingDate: new Date(bookingDate),
      bookingTime,
      address,
      notes,
      price: price ?? service.price,
      status: 'Pending',
      paymentStatus: 'Pending',
    });

    res.status(201).json({ success: true, message: 'Booking created successfully', data: { booking } });
  } catch (error) {
    next(error);
  }
};

export const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ customer: req.user._id })
      .populate('worker', 'name email avatar')
      .populate('service', 'serviceName category price')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: { bookings } });
  } catch (error) {
    next(error);
  }
};

export const getWorkerBookingRequests = async (req, res, next) => {
  try {
    if (req.user.role !== 'worker') {
      return next(createError('Only workers can view booking requests', 403));
    }

    const bookings = await Booking.find({ worker: req.user._id })
      .populate('customer', 'name email avatar')
      .populate('service', 'serviceName category price')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: { bookings } });
  } catch (error) {
    next(error);
  }
};

export const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('customer', 'name email avatar')
      .populate('worker', 'name email avatar')
      .populate('service', 'serviceName category price description');

    if (!booking) {
      return next(createError('Booking not found', 404));
    }

    const canAccess = [booking.customer?._id?.toString(), booking.worker?._id?.toString()].includes(req.user._id.toString());

    if (!canAccess) {
      return next(createError('Access denied for this booking', 403));
    }

    res.status(200).json({ success: true, data: { booking } });
  } catch (error) {
    next(error);
  }
};

export const updateBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return next(createError('Booking not found', 404));
    }

    const isCustomer = booking.customer.toString() === req.user._id.toString();
    const isWorker = booking.worker.toString() === req.user._id.toString();

    if (!isCustomer && !isWorker) {
      return next(createError('Access denied for this booking', 403));
    }

    const allowedUpdates = ['status', 'paymentStatus', 'notes', 'address'];
    const updates = {};

    allowedUpdates.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (req.body.bookingDate) updates.bookingDate = new Date(req.body.bookingDate);
    if (req.body.bookingTime) updates.bookingTime = req.body.bookingTime;
    if (req.body.price) updates.price = Number(req.body.price);

    const updatedBooking = await Booking.findByIdAndUpdate(req.params.id, { $set: updates }, { new: true, runValidators: true })
      .populate('customer', 'name email avatar')
      .populate('worker', 'name email avatar')
      .populate('service', 'serviceName category price');

    res.status(200).json({ success: true, message: 'Booking updated successfully', data: { booking: updatedBooking } });
  } catch (error) {
    next(error);
  }
};

export const deleteBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return next(createError('Booking not found', 404));
    }

    if (booking.customer.toString() !== req.user._id.toString()) {
      return next(createError('Only the booking customer can delete it', 403));
    }

    await Booking.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Booking deleted successfully' });
  } catch (error) {
    next(error);
  }
};
