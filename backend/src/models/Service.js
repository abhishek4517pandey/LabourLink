import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    worker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Worker reference is required'],
      index: true,
    },
    serviceName: {
      type: String,
      required: [true, 'Service name is required'],
      trim: true,
      minlength: [2, 'Service name must be at least 2 characters long'],
      maxlength: [120, 'Service name cannot exceed 120 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      maxlength: [80, 'Category cannot exceed 80 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [20, 'Description must be at least 20 characters long'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    pricingType: {
      type: String,
      enum: {
        values: ['fixed', 'hourly'],
        message: '{VALUE} is not a supported pricing type',
      },
      default: 'fixed',
    },
    experience: {
      type: Number,
      required: [true, 'Experience is required'],
      min: [0, 'Experience cannot be negative'],
      max: [60, 'Experience cannot exceed 60 years'],
    },
    serviceArea: {
      type: [String],
      default: [],
      validate: {
        validator(value) {
          return Array.isArray(value);
        },
        message: 'serviceArea must be an array of strings',
      },
    },
    images: {
      type: [String],
      default: [],
      validate: {
        validator(value) {
          return Array.isArray(value);
        },
        message: 'images must be an array of strings',
      },
    },
    availability: {
      type: String,
      enum: {
        values: ['available', 'busy', 'offline'],
        message: '{VALUE} is not a supported availability status',
      },
      default: 'available',
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    averageRating: {
      type: Number,
      default: 0,
      min: [0, 'averageRating cannot be less than 0'],
      max: [5, 'averageRating cannot exceed 5'],
    },
    totalReviews: {
      type: Number,
      default: 0,
      min: [0, 'totalReviews cannot be negative'],
    },
  },
  {
    timestamps: true,
  }
);

serviceSchema.index({ worker: 1, isActive: 1, availability: 1 });

const Service = mongoose.model('Service', serviceSchema);

export default Service;
