const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    deal: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Deal',
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
    verificationDetails: {
      companyEmail: {
        type: String,
      },
      companyDomain: {
        type: String,
      },
      verifiedAt: {
        type: Date,
      },
    },
    notes: {
      type: String,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
    claimedAt: {
      type: Date,
      default: Date.now,
    },
    approvedAt: {
      type: Date,
    },
    rejectedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

claimSchema.index({ user: 1, deal: 1 }, { unique: true });
claimSchema.index({ user: 1, status: 1 });
claimSchema.index({ deal: 1 });

module.exports = mongoose.model('Claim', claimSchema);