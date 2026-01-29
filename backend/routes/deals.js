const express = require('express');
const { body, validationResult } = require('express-validator');
const Deal = require('../models/Deal');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

/**
 * GET /api/deals
 * Fetch all active deals with optional filters
 */
router.get('/', async (req, res) => {
  const query={};
  try {
    const { category, accessLevel, search } = req.query;

    const filter = { isActive: true };

if (req.query.category && req.query.category !== 'all') {
  query.category = req.query.category;
}


if (req.query.accessLevel && req.query.accessLevel !== 'all') {
  query.accessLevel = req.query.accessLevel;
}


    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const deals = await Deal.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        deals,
        count: deals.length,
      },
    });
  } catch (error) {
    console.error('Get deals error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch deals',
    });
  }
});

/**
 * GET /api/deals/:id
 * Fetch single active deal
 */
router.get('/:id', async (req, res) => {
  try {
    const deal = await Deal.findOne({
      _id: req.params.id,
      isActive: true,
    });

    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found',
      });
    }

    res.json({
      success: true,
      data: { deal },
    });
  } catch (error) {
    console.error('Get deal error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch deal',
    });
  }
});

/**
 * POST /api/deals
 * Create a new deal (admin only)
 */
router.post(
  '/',
  authMiddleware,
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('shortDescription').trim().notEmpty().withMessage('Short description is required'),
    body('category').notEmpty().withMessage('Category is required'),
    body('discountType')
      .isIn(['percentage', 'fixed', 'credits', 'free_tier'])
      .withMessage('Invalid discount type'),
    body('discountValue').notEmpty().withMessage('Discount value is required'),
    body('accessLevel')
      .optional()
      .isIn(['public', 'locked'])
      .withMessage('Invalid access level'),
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

      if (req.user.role !== 'admin') {
        return res.status(403).json({
          success: false,
          message: 'Only admins can create deals',
        });
      }

      const deal = await Deal.create(req.body);

      res.status(201).json({
        success: true,
        message: 'Deal created successfully',
        data: { deal },
      });
    } catch (error) {
      console.error('Create deal error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Failed to create deal',
      });
    }
  }
);

module.exports = router;
