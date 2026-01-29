const express = require('express');
const { body, validationResult } = require('express-validator');
const Claim = require('../models/Claim');
const Deal = require('../models/Deal');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

/**
 * GET /api/claims
 * Fetch all claims for logged-in user
 */
router.get('/', authMiddleware, async (req, res) => {
  try {
    const claims = await Claim.find({ user: req.user._id })
      .populate('deal')
      .sort({ claimedAt: -1 });

    res.json({
      success: true,
      data: {
        claims,
        count: claims.length,
      },
    });
  } catch (error) {
    console.error('Get claims error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch claims',
    });
  }
});

/**
 * POST /api/claims
 * Claim a deal
 */
router.post(
  '/',
  authMiddleware,
  [
    body('dealId').notEmpty().withMessage('Deal ID is required'),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: errors.array()[0].msg,
        });
      }

      const { dealId, companyEmail } = req.body;

      const deal = await Deal.findById(dealId);
      if (!deal) {
        return res.status(404).json({
          success: false,
          message: 'Deal not found',
        });
      }

      if (!deal.isActive) {
        return res.status(400).json({
          success: false,
          message: 'This deal is no longer active',
        });
      }

      const existingClaim = await Claim.findOne({
        user: req.user._id,
        deal: dealId,
      });

      if (existingClaim) {
        return res.status(400).json({
          success: false,
          message: 'You have already claimed this deal',
        });
      }

      if (deal.accessLevel === 'locked' && deal.requirements.companyEmailRequired) {
        if (!companyEmail) {
          return res.status(400).json({
            success: false,
            message: 'Company email is required for this locked deal',
          });
        }

        const domain = companyEmail.split('@')[1];
        const personalDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];

        if (personalDomains.includes(domain)) {
          return res.status(400).json({
            success: false,
            message: 'Please use a valid company email domain',
          });
        }
      }

      let claimStatus = 'pending';
      let verificationDetails;

      if (companyEmail) {
        const domain = companyEmail.split('@')[1];
        const personalDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];

        if (!personalDomains.includes(domain)) {
          claimStatus = 'approved';
          verificationDetails = {
            companyEmail,
            companyDomain: domain,
            verifiedAt: new Date(),
          };
        }
      }

      const claim = await Claim.create({
        user: req.user._id,
        deal: dealId,
        status: claimStatus,
        verificationDetails,
        claimedAt: new Date(),
        ...(claimStatus === 'approved' && { approvedAt: new Date() }),
      });

      await Deal.findByIdAndUpdate(dealId, {
        $inc: { claimCount: 1 },
      });

      const populatedClaim = await Claim.findById(claim._id).populate('deal');

      res.status(201).json({
        success: true,
        message:
          claimStatus === 'approved'
            ? 'Deal claimed successfully!'
            : 'Claim submitted for verification',
        data: { claim: populatedClaim },
      });
    } catch (error) {
      // ✅ Handle duplicate claim race condition
      if (error.code === 11000) {
        return res.status(400).json({
          success: false,
          message: 'You have already claimed this deal',
        });
      }

      console.error('Create claim error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Failed to claim deal',
      });
    }
  }
);

/**
 * GET /api/claims/:id
 * Fetch single claim for logged-in user
 */
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const claim = await Claim.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate('deal');

    if (!claim) {
      return res.status(404).json({
        success: false,
        message: 'Claim not found',
      });
    }

    res.json({
      success: true,
      data: { claim },
    });
  } catch (error) {
    console.error('Get claim error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch claim',
    });
  }
});

module.exports = router;
