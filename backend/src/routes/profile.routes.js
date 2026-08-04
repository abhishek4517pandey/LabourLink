import express from 'express';
import {
  createCustomerProfile,
  getCustomerProfile,
  updateCustomerProfile,
  createWorkerProfile,
  getWorkerProfile,
  updateWorkerProfile,
} from '../controllers/profileController.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/customer', protect, createCustomerProfile);
router.get('/customer', protect, getCustomerProfile);
router.put('/customer', protect, updateCustomerProfile);

router.post('/worker', protect, createWorkerProfile);
router.get('/worker', protect, getWorkerProfile);
router.put('/worker', protect, updateWorkerProfile);

export default router;
