import express from 'express';
import { body, validationResult } from 'express-validator';
import { logger } from '../utils/logger.js';
import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import { validateAddress } from '../utils/solana.js';

const router = express.Router();

// Validation middleware
const validateProfile = [
  body('displayName').isLength({ min: 1, max: 50 }).withMessage('Display name must be 1-50 characters'),
  body('bio').isLength({ max: 500 }).withMessage('Bio must be less than 500 characters'),
  body('wallet').custom((value) => {
    if (!validateAddress(value)) {
      throw new Error('Invalid wallet address');
    }
    return true;
  })
];

// Get profile by wallet
router.get('/wallet/:wallet', async (req, res) => {
  try {
    const profile = await Profile.findByWallet(req.params.wallet);
    
    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found'
      });
    }

    res.json({
      success: true,
      data: profile.publicData
    });
  } catch (error) {
    logger.error('Error getting profile by wallet:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get profile'
    });
  }
});

// Get profile by Telegram handle
router.get('/telegram/:handle', async (req, res) => {
  try {
    const profile = await Profile.findByTelegram(req.params.handle);
    
    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found'
      });
    }

    res.json({
      success: true,
      data: profile.publicData
    });
  } catch (error) {
    logger.error('Error getting profile by Telegram handle:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get profile'
    });
  }
});

// Create or update profile
router.post('/profile', validateProfile, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const {
      wallet,
      displayName,
      bio,
      avatar,
      socialLinks,
      settings
    } = req.body;

    // Check if profile already exists
    let profile = await Profile.findByWallet(wallet);
    
    if (profile) {
      // Update existing profile
      profile.displayName = displayName;
      profile.bio = bio || '';
      profile.avatar = avatar || null;
      profile.socialLinks = socialLinks || {};
      profile.settings = { ...profile.settings, ...settings };
      profile.lastActive = new Date();
      
      await profile.save();
    } else {
      // Create new profile
      profile = new Profile({
        wallet,
        displayName,
        bio: bio || '',
        avatar: avatar || null,
        socialLinks: socialLinks || {},
        settings: {
          showHoldings: true,
          dmOptIn: true,
          notifications: {
            newFollower: true,
            newProject: true,
            rewardsUpdate: true
          },
          ...settings
        }
      });
      
      await profile.save();
    }

    logger.info('Profile created/updated:', {
      wallet,
      displayName,
      profileId: profile._id
    });

    res.json({
      success: true,
      data: profile.publicData
    });
  } catch (error) {
    logger.error('Error creating/updating profile:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create/update profile'
    });
  }
});

// Link Telegram account
router.post('/profile/:id/telegram', async (req, res) => {
  try {
    const { telegramHandle, telegramUserId } = req.body;
    
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found'
      });
    }

    await profile.linkTelegram(telegramHandle, telegramUserId);

    res.json({
      success: true,
      data: profile.publicData
    });
  } catch (error) {
    logger.error('Error linking Telegram account:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to link Telegram account'
    });
  }
});

// Unlink Telegram account
router.delete('/profile/:id/telegram', async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found'
      });
    }

    await profile.unlinkTelegram();

    res.json({
      success: true,
      data: profile.publicData
    });
  } catch (error) {
    logger.error('Error unlinking Telegram account:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to unlink Telegram account'
    });
  }
});

// Get profile's projects
router.get('/profile/:id/projects', async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    
    const query = { creator: req.params.id };
    if (status) {
      query.status = status;
    }

    const projects = await Project.find(query)
      .populate('creator', 'wallet displayName avatar isVerified')
      .sort({ createdAt: -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    const total = await Project.countDocuments(query);

    res.json({
      success: true,
      data: {
        projects,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Error getting profile projects:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get profile projects'
    });
  }
});

// Get top creators
router.get('/creators/top', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const creators = await Profile.getTopCreators(parseInt(limit));

    res.json({
      success: true,
      data: creators
    });
  } catch (error) {
    logger.error('Error getting top creators:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get top creators'
    });
  }
});

// Update profile settings
router.patch('/profile/:id/settings', async (req, res) => {
  try {
    const { settings } = req.body;
    
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found'
      });
    }

    profile.settings = { ...profile.settings, ...settings };
    await profile.save();

    res.json({
      success: true,
      data: profile.publicData
    });
  } catch (error) {
    logger.error('Error updating profile settings:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update profile settings'
    });
  }
});

// Update profile stats
router.patch('/profile/:id/stats', async (req, res) => {
  try {
    const { updates } = req.body;
    
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return res.status(404).json({
        success: false,
        error: 'Profile not found'
      });
    }

    await profile.updateStats(updates);

    res.json({
      success: true,
      data: profile.publicData
    });
  } catch (error) {
    logger.error('Error updating profile stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update profile stats'
    });
  }
});

// Search profiles
router.get('/search', async (req, res) => {
  try {
    const { q, page = 1, limit = 20 } = req.query;
    
    if (!q || q.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Search query must be at least 2 characters'
      });
    }

    const query = {
      $or: [
        { displayName: { $regex: q, $options: 'i' } },
        { telegramHandle: { $regex: q, $options: 'i' } },
        { wallet: { $regex: q, $options: 'i' } }
      ],
      isBanned: false
    };

    const profiles = await Profile.find(query)
      .select('wallet displayName avatar bio stats isVerified')
      .sort({ 'stats.totalVolume': -1 })
      .skip((parseInt(page) - 1) * parseInt(limit))
      .limit(parseInt(limit));

    const total = await Profile.countDocuments(query);

    res.json({
      success: true,
      data: {
        profiles,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Error searching profiles:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to search profiles'
    });
  }
});

export default router;







