import express from 'express';
import jwt from 'jsonwebtoken';
import { logger } from '../utils/logger.js';
import Profile from '../models/Profile.js';
import { validateAddress } from '../utils/solana.js';

const router = express.Router();

// Generate JWT token
const generateToken = (wallet) => {
  return jwt.sign(
    { wallet },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Verify wallet signature (placeholder - would use actual signature verification)
const verifyWalletSignature = (wallet, signature, message) => {
  // In a real implementation, this would verify the signature using Solana's crypto
  // For now, we'll just validate the wallet address
  return validateAddress(wallet);
};

// Authenticate with wallet signature
router.post('/wallet', async (req, res) => {
  try {
    const { wallet, signature, message } = req.body;

    if (!wallet || !signature || !message) {
      return res.status(400).json({
        success: false,
        error: 'Wallet, signature, and message are required'
      });
    }

    if (!validateAddress(wallet)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid wallet address'
      });
    }

    // Verify signature
    if (!verifyWalletSignature(wallet, signature, message)) {
      return res.status(401).json({
        success: false,
        error: 'Invalid signature'
      });
    }

    // Find or create profile
    let profile = await Profile.findByWallet(wallet);
    if (!profile) {
      profile = new Profile({
        wallet,
        displayName: `User ${wallet.slice(0, 8)}`,
        settings: {
          showHoldings: true,
          dmOptIn: true,
          notifications: {
            newFollower: true,
            newProject: true,
            rewardsUpdate: true
          }
        }
      });
      await profile.save();
    }

    // Generate token
    const token = generateToken(wallet);

    logger.info('User authenticated:', {
      wallet,
      profileId: profile._id
    });

    res.json({
      success: true,
      data: {
        token,
        profile: profile.publicData
      }
    });
  } catch (error) {
    logger.error('Error authenticating user:', error);
    res.status(500).json({
      success: false,
      error: 'Authentication failed'
    });
  }
});

// Verify token
router.get('/verify', async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'No token provided'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const profile = await Profile.findByWallet(decoded.wallet);
    
    if (!profile) {
      return res.status(401).json({
        success: false,
        error: 'Profile not found'
      });
    }

    res.json({
      success: true,
      data: {
        profile: profile.publicData
      }
    });
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        error: 'Invalid token'
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: 'Token expired'
      });
    }

    logger.error('Error verifying token:', error);
    res.status(500).json({
      success: false,
      error: 'Token verification failed'
    });
  }
});

// Refresh token
router.post('/refresh', async (req, res) => {
  try {
    const { token } = req.body;
    
    if (!token) {
      return res.status(400).json({
        success: false,
        error: 'Token is required'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const profile = await Profile.findByWallet(decoded.wallet);
    
    if (!profile) {
      return res.status(401).json({
        success: false,
        error: 'Profile not found'
      });
    }

    // Generate new token
    const newToken = generateToken(decoded.wallet);

    res.json({
      success: true,
      data: {
        token: newToken,
        profile: profile.publicData
      }
    });
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        error: 'Invalid token'
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: 'Token expired'
      });
    }

    logger.error('Error refreshing token:', error);
    res.status(500).json({
      success: false,
      error: 'Token refresh failed'
    });
  }
});

// Logout (client-side token removal)
router.post('/logout', (req, res) => {
  res.json({
    success: true,
    message: 'Logged out successfully'
  });
});

export default router;







