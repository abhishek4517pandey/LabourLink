import express from 'express';
import {
  getDiscoveryServices,
  getDiscoveryServiceById,
  getDiscoveryWorkerProfile,
} from '../controllers/discoveryController.js';

const router = express.Router();

router.get('/services', getDiscoveryServices);
router.get('/services/:id', getDiscoveryServiceById);
router.get('/workers/:id/profile', getDiscoveryWorkerProfile);

export default router;
