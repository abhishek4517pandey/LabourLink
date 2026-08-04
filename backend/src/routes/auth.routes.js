import express from 'express';
import { register, login, requestPasswordReset, logout, getCurrentUser } from '../controllers/authController.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', requestPasswordReset);
router.post('/logout', logout);
router.get('/me', protect, getCurrentUser);

export default router;
