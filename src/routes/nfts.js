import express from 'express';
import { logger } from '../utils/logger.js';
import NFT from '../models/NFT.js';
import Project from '../models/Project.js';
import cnftService from '../services/cnftService.js';

const router = express.Router();

// Get NFT by mint address
router.get('/mint/:mint', async (req, res) => {
  try {
    const nft = await cnftService.getNFTByMint(req.params.mint);
    
    if (!nft) {
      return res.status(404).json({
        success: false,
        error: 'NFT not found'
      });
    }

    res.json({
      success: true,
      data: nft.publicData
    });
  } catch (error) {
    logger.error('Error getting NFT by mint:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get NFT'
    });
  }
});

// Get user's NFTs
router.get('/owner/:owner', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    
    const nfts = await cnftService.getUserNFTs(
      req.params.owner,
      parseInt(limit)
    );

    const total = await NFT.countDocuments({ 
      owner: req.params.owner,
      status: { $ne: 'burned' }
    });

    res.json({
      success: true,
      data: {
        nfts,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Error getting user NFTs:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get user NFTs'
    });
  }
});

// Get project's NFTs
router.get('/project/:projectId', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    
    const nfts = await NFT.findByProject(req.params.projectId, parseInt(limit));

    const total = await NFT.countDocuments({ 
      project: req.params.projectId,
      status: { $ne: 'burned' }
    });

    res.json({
      success: true,
      data: {
        nfts,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / parseInt(limit))
        }
      }
    });
  } catch (error) {
    logger.error('Error getting project NFTs:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get project NFTs'
    });
  }
});

// Get rarity leaderboard for project
router.get('/project/:projectId/leaderboard', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const leaderboard = await NFT.getRarityLeaderboard(
      req.params.projectId,
      parseInt(limit)
    );

    res.json({
      success: true,
      data: leaderboard
    });
  } catch (error) {
    logger.error('Error getting rarity leaderboard:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get rarity leaderboard'
    });
  }
});

// Update NFT token balance
router.patch('/mint/:mint/balance', async (req, res) => {
  try {
    const { balance } = req.body;
    
    if (typeof balance !== 'number' || balance < 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid balance value'
      });
    }

    const nft = await cnftService.updateNFTBalance(req.params.mint, balance);

    res.json({
      success: true,
      data: nft.publicData
    });
  } catch (error) {
    logger.error('Error updating NFT balance:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update NFT balance'
    });
  }
});

// Get NFT metadata
router.get('/mint/:mint/metadata', async (req, res) => {
  try {
    const nft = await NFT.findOne({ mint: req.params.mint });
    
    if (!nft) {
      return res.status(404).json({
        success: false,
        error: 'NFT not found'
      });
    }

    res.json({
      success: true,
      data: {
        name: nft.metadata.name,
        symbol: nft.metadata.symbol,
        description: nft.metadata.description,
        image: nft.metadata.image,
        attributes: nft.metadata.attributes,
        properties: nft.metadata.properties
      }
    });
  } catch (error) {
    logger.error('Error getting NFT metadata:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get NFT metadata'
    });
  }
});

// Get NFT stats
router.get('/stats', async (req, res) => {
  try {
    const totalNFTs = await NFT.countDocuments({ status: { $ne: 'burned' } });
    const mintedNFTs = await NFT.countDocuments({ status: 'minted' });
    const transferredNFTs = await NFT.countDocuments({ status: 'transferred' });
    const burnedNFTs = await NFT.countDocuments({ status: 'burned' });
    
    const eligibleNFTs = await NFT.countDocuments({ 
      isEligible: true,
      status: { $ne: 'burned' }
    });

    // Get rarity distribution
    const rarityDistribution = await NFT.aggregate([
      { $match: { status: { $ne: 'burned' } } },
      { $group: { _id: '$rarity.tier', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    res.json({
      success: true,
      data: {
        total: totalNFTs,
        minted: mintedNFTs,
        transferred: transferredNFTs,
        burned: burnedNFTs,
        eligible: eligibleNFTs,
        rarityDistribution
      }
    });
  } catch (error) {
    logger.error('Error getting NFT stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get NFT stats'
    });
  }
});

// Get recent NFT mints
router.get('/recent', async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    
    const nfts = await NFT.find({ status: 'minted' })
      .populate('project', 'tokenMetadata nftCollection')
      .sort({ mintedAt: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      data: nfts
    });
  } catch (error) {
    logger.error('Error getting recent NFT mints:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get recent NFT mints'
    });
  }
});

// Check NFT eligibility
router.get('/mint/:mint/eligibility', async (req, res) => {
  try {
    const nft = await NFT.findOne({ mint: req.params.mint });
    
    if (!nft) {
      return res.status(404).json({
        success: false,
        error: 'NFT not found'
      });
    }

    const minHolding = parseInt(process.env.MIN_TOKEN_HOLDING) || 1;
    const isEligible = nft.tokenBalance >= minHolding;

    res.json({
      success: true,
      data: {
        isEligible,
        tokenBalance: nft.tokenBalance,
        minHolding,
        status: nft.status
      }
    });
  } catch (error) {
    logger.error('Error checking NFT eligibility:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to check NFT eligibility'
    });
  }
});

// Get NFT by project and owner
router.get('/project/:projectId/owner/:owner', async (req, res) => {
  try {
    const nft = await NFT.findEligibleForMinting(req.params.projectId, req.params.owner);
    
    if (!nft) {
      return res.status(404).json({
        success: false,
        error: 'NFT not found for this project and owner'
      });
    }

    res.json({
      success: true,
      data: nft.publicData
    });
  } catch (error) {
    logger.error('Error getting NFT by project and owner:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get NFT'
    });
  }
});

export default router;







