import mongoose from 'mongoose';
import { env } from './env.js';

let isConnecting = false;

export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    console.log('MongoDB already connected.');
    return mongoose.connection;
  }

  if (isConnecting) {
    return mongoose.connection;
  }

  if (!env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not configured. Please set it in the environment variables.');
  }

  isConnecting = true;

  try {
    const connection = await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log(`MongoDB connected successfully: ${connection.connection.host}`);
    return connection;
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    throw error;
  } finally {
    isConnecting = false;
  }
};
