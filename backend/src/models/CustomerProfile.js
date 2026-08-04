import mongoose from 'mongoose';

const customerProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      unique: true,
      index: true,
    },
    address: {
      type: String,
      trim: true,
      default: '',
      maxlength: [300, 'Address cannot exceed 300 characters'],
    },
    city: {
      type: String,
      trim: true,
      default: '',
      maxlength: [100, 'City cannot exceed 100 characters'],
    },
    state: {
      type: String,
      trim: true,
      default: '',
      maxlength: [100, 'State cannot exceed 100 characters'],
    },
    country: {
      type: String,
      trim: true,
      default: 'India',
      maxlength: [100, 'Country cannot exceed 100 characters'],
    },
    profilePhoto: {
      type: String,
      trim: true,
      default: '',
    },
    preferredServices: {
      type: [String],
      default: [],
      validate: {
        validator(value) {
          return Array.isArray(value);
        },
        message: 'preferredServices must be an array of strings',
      },
    },
    notificationPreferences: {
      type: {
        email: { type: Boolean, default: true },
        sms: { type: Boolean, default: false },
      },
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

customerProfileSchema.index({ city: 1, state: 1 });

const CustomerProfile = mongoose.model('CustomerProfile', customerProfileSchema);

export default CustomerProfile;
