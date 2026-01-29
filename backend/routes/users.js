const express = require('express');
const validator = require('validator');
const { authMiddleware } = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

/**
 * GET /api/users/profile
 * Get logged-in user profile
 */
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        user: req.user,
      },
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch profile',
    });
  }
});

/**
 * PUT /api/users/profile
 * Update user profile
 */
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { name, companyName, companyEmail } = req.body;
    const updateData = {};

    if (name) updateData.name = name;
    if (companyName) updateData.companyName = companyName;

    if (companyEmail) {
      // Validate email format safely
      if (!validator.isEmail(companyEmail)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid company email',
        });
      }

      // Check duplicate company email (optional but safe)
      const existingUser = await User.findOne({
        companyEmail,
        _id: { $ne: req.user._id },
      });

      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'This company email is already in use',
        });
      }

      updateData.companyEmail = companyEmail;

      const domain = companyEmail.split('@')[1];
      const personalDomains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];

      if (!personalDomains.includes(domain)) {
        updateData.isVerified = true;
        updateData.verificationStatus = 'verified';
      } else {
        updateData.isVerified = false;
        updateData.verificationStatus = 'pending';
      }
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: { user },
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update profile',
    });
  }
});

module.exports = router;
