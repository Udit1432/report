import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    password: {
      type: String,
      default: 'demo123',
    },
    role: {
      type: String,
      enum: ['citizen', 'officer'],
      default: 'citizen',
    },
    badgeNumber: {
      type: String,
      trim: true,
    },
    rank: {
      type: String,
      trim: true,
    },
    jurisdiction: {
      type: String,
      trim: true,
    },
    aadhaarLast4: {
      type: String,
      trim: true,
    },
    city: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model('User', UserSchema);
