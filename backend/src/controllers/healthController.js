import { env } from '../config/env.js';

export const healthCheck = (req, res) => {
  res.status(200).json({
    success: true,
    message: 'LabourLink AI backend is running',
    timestamp: new Date().toISOString(),
    environment: env.NODE_ENV,
  });
};
