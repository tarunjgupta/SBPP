const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Deal title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      required: [true, 'Deal description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    shortDescription: {
      type: String,
      required: true,
      maxlength: [300, 'Short description cannot exceed 300 characters'],
    },
    partner: {
      name: {
        type: String,
        required: true,
      },
      logo: {
        type: String,
      },
      website: {
        type: String,
      },
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Development Tools',
        'Marketing',
        'Design',
        'Analytics',
        'Cloud Services',
        'Other',
      ],
    },
    discountType: {
      type: String,
      enum: ['percentage', 'fixed', 'credits', 'free_tier'],
      required: true,
    },
    discountValue: {
      type: String,
      required: true,
    },
    originalPrice: {
      type: String,
    },
    discountedPrice: {
      type: String,
    },
    accessLevel: {
      type: String,
      enum: ['public', 'locked'],
      default: 'public',
    },
    eligibilityCriteria: {
      type: String,
      maxlength: [1000, 'Eligibility criteria cannot exceed 1000 characters'],
    },
    requirements: {
      verificationRequired: {
        type: Boolean,
        default: false,
      },
      companyEmailRequired: {
        type: Boolean,
        default: false,
      },
    },
    features: [{
      type: String,
    }],
    validUntil: {
      type: Date,
    },
    claimCount: {
      type: Number,
      default: 0,
    },
    maxClaims: {
      type: Number,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    tags: [{
      type: String,
    }],
  },
  {
    timestamps: true,
  }
);

dealSchema.index({ category: 1, accessLevel: 1 });
dealSchema.index({ isActive: 1 });
dealSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Deal', dealSchema);