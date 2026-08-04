import express from 'express';
import {
  createBooking,
  getMyBookings,
  getWorkerBookingRequests,
  getBookingById,
  updateBooking,
  deleteBooking,
} from '../controllers/bookingController.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/', protect, createBooking);
router.get('/customer', protect, getMyBookings);
router.get('/worker', protect, getWorkerBookingRequests);
router.get('/:id', protect, getBookingById);
router.put('/:id', protect, updateBooking);
router.delete('/:id', protect, deleteBooking);

export default router;
