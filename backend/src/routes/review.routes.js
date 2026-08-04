import express from 'express';
import { protect } from '../middleware/auth.middleware.js';
import {
  createReview,
  getReviewsForWorker,
  getReviewsForService,
  getReviewByBooking,
  updateReview,
  deleteReview,
} from '../controllers/reviewController.js';

const router = express.Router();

router.post('/', protect, createReview);
router.get('/worker/:workerId', getReviewsForWorker);
router.get('/service/:serviceId', getReviewsForService);
router.get('/booking/:bookingId', protect, getReviewByBooking);
router.put('/:id', protect, updateReview);
router.delete('/:id', protect, deleteReview);

export default router;
