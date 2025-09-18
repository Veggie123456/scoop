import express from 'express';
import { logger } from '../utils/logger.js';
import Project from '../models/Project.js';
import { 
  getTokenInfo, 
  getPoolInfo, 
  calculateSwapAmount, 
  getTokenHolders, 
  getTokenTransactions, 
  getTokenPriceHistory, 
  getTokenStats 
} from '../utils/solana.js';

const router = express.Router();

// Get token info
router.get('/info/:mint', async (req, res) => {
  try {
    const tokenInfo = await getTokenInfo(req.params.mint);
    
    res.json({
      success: true,
      data: tokenInfo
    });
  } catch (error) {
    logger.error('Error getting token info:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get token info'
    });
  }
});

// Get pool info
router.get('/pool/:address', async (req, res) => {
  try {
    const poolInfo = await getPoolInfo(req.params.address);
    
    res.json({
      success: true,
      data: poolInfo
    });
  } catch (error) {
    logger.error('Error getting pool info:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get pool info'
    });
  }
});

// Calculate swap amount
router.post('/swap/calculate', async (req, res) => {
  try {
    const { poolAddress, inputAmount, isBuy } = req.body;
    
    if (!poolAddress || typeof inputAmount !== 'number' || typeof isBuy !== 'boolean') {
      return res.status(400).json({
        success: false,
        error: 'Invalid parameters'
      });
    }

    const swapInfo = await calculateSwapAmount(poolAddress, inputAmount, isBuy);
    
    res.json({
      success: true,
      data: swapInfo
    });
  } catch (error) {
    logger.error('Error calculating swap amount:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to calculate swap amount'
    });
  }
});

// Get project by token mint
router.get('/project/:mint', async (req, res) => {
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

// Get token holders
router.get('/holders/:mint', async (req, res) => {
  try {
    const { page = 1, limit = 20, sortBy = 'balance', sortOrder = 'desc' } = req.query;
    
    const holdersData = await getTokenHolders(req.params.mint, {
      page: parseInt(page),
      limit: parseInt(limit),
      sortBy,
      sortOrder
    });

    res.json({
      success: true,
      data: holdersData
    });
  } catch (error) {
    logger.error('Error getting token holders:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get token holders'
    });
  }
});

// Get token transactions
router.get('/transactions/:mint', async (req, res) => {
  try {
    const { page = 1, limit = 20, type = 'all' } = req.query;
    
    const transactionsData = await getTokenTransactions(req.params.mint, {
      page: parseInt(page),
      limit: parseInt(limit),
      type
    });

    res.json({
      success: true,
      data: transactionsData
    });
  } catch (error) {
    logger.error('Error getting token transactions:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get token transactions'
    });
  }
});

// Get token price history
router.get('/price-history/:mint', async (req, res) => {
  try {
    const { period = '24h' } = req.query;
    
    const priceHistoryData = await getTokenPriceHistory(req.params.mint, period);

    res.json({
      success: true,
      data: priceHistoryData
    });
  } catch (error) {
    logger.error('Error getting token price history:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get token price history'
    });
  }
});

// Get token stats
router.get('/stats/:mint', async (req, res) => {
  try {
    const project = await Project.findByTokenMint(req.params.mint);
    
    if (!project) {
      return res.status(404).json({
        success: false,
        error: 'Project not found'
      });
    }

    // Get real-time stats from token holder service
    const tokenStats = await getTokenStats(req.params.mint);
    
    // Combine project data with real-time stats
    const stats = {
      marketCap: tokenStats.marketCap || project.pricing.marketCap,
      volume24h: tokenStats.volume24h || project.pricing.volume24h,
      price: tokenStats.price || project.pricing.currentPrice,
      holders: tokenStats.holders || project.stats.holders,
      transactions: tokenStats.transactions || project.stats.transactions,
      volume: tokenStats.volume24h || project.stats.volume,
      nftMints: project.stats.nftMints,
      supply: tokenStats.supply,
      priceChange24h: tokenStats.priceChange24h,
      lastUpdated: tokenStats.lastUpdated
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    logger.error('Error getting token stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get token stats'
    });
  }
});

export default router;




