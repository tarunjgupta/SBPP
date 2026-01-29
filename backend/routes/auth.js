const express = require('express');
const jwt = require('jsonwebtoken');
const validator = require('validator');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

/**
 * POST /api/auth/register
 */
router.post(
  '/register',
  ...[
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: errors.array()[0].msg,
        });
      }

      const { name, email, password, companyName, companyEmail } = req.body;

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Email already registered',
        });
      }

      let isVerified = false;
      let verificationStatus = 'pending';

      if (companyEmail) {
        if (!validator.isEmail(companyEmail)) {
          return res.status(400).json({
            success: false,
            message: 'Please provide a valid company email',
          });
        }

        const domain = companyEmail.split('@')[1];
        const personalDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];

        if (!personalDomains.includes(domain)) {
          isVerified = true;
          verificationStatus = 'verified';
        }
      }

      const user = await User.create({
        name,
        email,
        password,
        companyName,
        companyEmail,
        isVerified,
        verificationStatus,
      });

      const token = generateToken(user._id);

      res.status(201).json({
        success: true,
        message: 'Registration successful',
        data: {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            companyName: user.companyName,
            companyEmail: user.companyEmail,
            isVerified: user.isVerified,
            verificationStatus: user.verificationStatus,
          },
          token,
        },
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({
          success: false,
          message: 'Email already registered',
        });
      }

      console.error('Register error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Registration failed',
      });
    }
  }
);

/**
 * POST /api/auth/login
 */
router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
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

      const { name, email, password, companyName, companyEmail } = req.body;

      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Email already registered',
        });
      }

      let isVerified = false;
      let verificationStatus = 'pending';

      if (companyEmail) {
        if (!validator.isEmail(companyEmail)) {
          return res.status(400).json({
            success: false,
            message: 'Please provide a valid company email',
          });
        }

        const domain = companyEmail.split('@')[1];
        const personalDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];

        if (!personalDomains.includes(domain)) {
          isVerified = true;
          verificationStatus = 'verified';
        }
      }

      const user = await User.create({
        name,
        email,
        password,
        companyName,
        companyEmail,
        isVerified,
        verificationStatus,
      });

      const token = generateToken(user._id);

      res.status(201).json({
        success: true,
        message: 'Registration successful',
        data: {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            companyName: user.companyName,
            companyEmail: user.companyEmail,
            isVerified: user.isVerified,
            verificationStatus: user.verificationStatus,
          },
          token,
        },
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({
          success: false,
          message: 'Email already registered',
        });
      }

      console.error('Register error:', error);
      res.status(500).json({
        success: false,
        message: error.message || 'Registration failed',
      });
    }
  }
);


/**
 * GET /api/auth/me
 */
router.get('/me', authMiddleware, async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        user: req.user,
      },
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user data',
    });
  }
});

module.exports = router;
