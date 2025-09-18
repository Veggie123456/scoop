import express from 'express';
import { body, validationResult } from 'express-validator';
import { logger } from '../utils/logger.js';
import Project from '../models/Project.js';
import Profile from '../models/Profile.js';
import { createSPLToken, createDLMMPool, transferSOL } from '../utils/solana.js';
import metadataService from '../services/metadataService.js';
import cnftService from '../services/cnftService.js';
import { sensitiveRateLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// Validation middleware
const validateLaunch = [
  body('tokenMetadata.name').isLength({ min: 1, max: 32 }).withMessage('Token name must be 1-32 characters'),
  body('tokenMetadata.symbol').isLength({ min: 1, max: 10 }).withMessage('Token symbol must be 1-10 characters'),
  body('tokenMetadata.description').isLength({ max: 500 }).withMessage('Description must be less than 500 characters'),
  body('tokenMetadata.image').isURL().withMessage('Image must be a valid URL'),
  body('supply.total').isInt({ min: 200, max: 1000 }).withMessage('Supply must be between 200 and 1000'),
  body('nftCollection.nftType').isIn(['single_image', 'layer_builder']).withMessage('NFT type must be single_image or layer_builder'),
  body('nftCollection.collectionMetadata.name').isLength({ min: 1, max: 32 }).withMessage('Collection name must be 1-32 characters'),
  body('nftCollection.collectionMetadata.symbol').isLength({ min: 1, max: 10 }).withMessage('Collection symbol must be 1-10 characters'),
  body('nftCollection.collectionMetadata.description').isLength({ max: 500 }).withMessage('Collection description must be less than 500 characters'),
  body('nftCollection.collectionMetadata.image').isURL().withMessage('Collection image must be a valid URL')
];

// Launch a new project
router.post('/launch', sensitiveRateLimiter, validateLaunch, async (req, res) => {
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
      tokenMetadata,
      supply,
      nftCollection,
      metadata,
      creatorWallet
    } = req.body;

    // Find or create creator profile
    let creator = await Profile.findByWallet(creatorWallet);
    if (!creator) {
      creator = new Profile({
        wallet: creatorWallet,
        displayName: `Creator ${creatorWallet.slice(0, 8)}`,
        settings: {
          showHoldings: true,
          dmOptIn: true
        }
      });
      await creator.save();
    }

    // Calculate launch fee
    const launchFee = parseFloat(process.env.LAUNCH_FEE_SOL) || 0.2;
    const platformFeePercentage = parseFloat(process.env.PLATFORM_FEE_PERCENTAGE) || 1;

    // Create SPL token with metadata
    const tokenMint = await createSPLToken(creatorWallet, 9, tokenMetadata);
    
    // Create DLMM pool
    const dlmmPool = await createDLMMPool(
      tokenMint,
      'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', // USDC
      25, // binStep
      1000000, // initial liquidity
      creatorWallet
    );

    // Create project
    const project = new Project({
      creator: creator._id,
      tokenMint: tokenMint.toString(),
      tokenMetadata: {
        ...tokenMetadata,
        decimals: 9
      },
      supply: {
        total: supply.total,
        circulating: 0
      },
      dlmmPool: {
        poolAddress: dlmmPool.poolAddress.toString(),
        baseToken: tokenMint.toString(),
        quoteToken: dlmmPool.quoteToken.toString(),
        binStep: dlmmPool.binStep,
        activeId: dlmmPool.activeId,
        liquidity: dlmmPool.liquidity
      },
      nftCollection: {
        ...nftCollection,
        totalSupply: supply.total,
        minted: 0
      },
      pricing: {
        launchPrice: 0.001, // Mock launch price
        currentPrice: 0.001,
        marketCap: 0
      },
      fees: {
        launchFee,
        platformFee: platformFeePercentage,
        totalFeesCollected: 0
      },
      status: 'draft',
      metadata: metadata || {}
    });

    await project.save();

    // Create cNFT collection
    const collectionInfo = await cnftService.createCollection(project._id, nftCollection.collectionMetadata);

    // Update project with collection info
    project.nftCollection.collectionMint = collectionInfo.collectionMint;
    project.nftCollection.collectionMetadata = nftCollection.collectionMetadata;
    await project.save();

    // Launch the project
    await project.launch();

    // Update creator stats
    creator.stats.totalProjects += 1;
    await creator.save();

    logger.info('Project launched successfully:', {
      projectId: project._id,
      creator: creatorWallet,
      tokenMint: tokenMint.toString(),
      poolAddress: dlmmPool.poolAddress.toString()
    });

    res.json({
      success: true,
      data: {
        project: project.publicData,
        collectionInfo,
        launchFee,
        platformFee: platformFeePercentage
      }
    });
  } catch (error) {
    logger.error('Error launching project:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to launch project',
      details: error.message
    });
  }
});

// Get project details
router.get('/project/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('creator', 'wallet displayName avatar isVerified stats');
    
    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    res.json({
      success: true,
      data: project.publicData
    });
  } catch (error) {
    logger.error('Error getting project:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get project'
    });
  }
});

// Get active projects
router.get('/projects/active', async (req, res) => {
  try {
    const { page = 1, limit = 20, sort = 'marketCap' } = req.query;
    
    const projects = await Project.getActiveProjects(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await Project.countDocuments({ 
      status: { $in: ['launched', 'graduated'] } 
    });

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
    logger.error('Error getting active projects:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get active projects'
    });
  }
});

// Get top projects
router.get('/projects/top', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const projects = await Project.getTopProjects(parseInt(limit));

    res.json({
      success: true,
      data: projects
    });
  } catch (error) {
    logger.error('Error getting top projects:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get top projects'
    });
  }
});

// Get project by token mint
router.get('/project/token/:mint', async (req, res) => {
  try {
    const project = await Project.findByTokenMint(req.params.mint)
      .populate('creator', 'wallet displayName avatar isVerified stats');
    
    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    res.json({
      success: true,
      data: project.publicData
    });
  } catch (error) {
    logger.error('Error getting project by token mint:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get project'
    });
  }
});

// Get project by pool address
router.get('/project/pool/:address', async (req, res) => {
  try {
    const project = await Project.findByPoolAddress(req.params.address)
      .populate('creator', 'wallet displayName avatar isVerified stats');
    
    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    res.json({
      success: true,
      data: project.publicData
    });
  } catch (error) {
    logger.error('Error getting project by pool address:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get project'
    });
  }
});

// Update project pricing (called by webhooks)
router.post('/project/:id/pricing', async (req, res) => {
  try {
    const { price, marketCap, volume24h } = req.body;
    
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    await project.updatePricing(price, marketCap, volume24h);

    res.json({
      success: true,
      data: project.publicData
    });
  } catch (error) {
    logger.error('Error updating project pricing:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update project pricing'
    });
  }
});

export default router;





