import express from 'express';
import { logger } from '../utils/logger.js';
import RewardsVault from '../models/RewardsVault.js';
import Profile from '../models/Profile.js';
import Project from '../models/Project.js';

const router = express.Router();

// Get rewards vault for creator
router.get('/vault/:creatorId', async (req, res) => {
  try {
    const vault = await RewardsVault.findByCreator(req.params.creatorId);
    
    if (!vault) {
      return res.status(404).json({
        success: false,
        error: 'Rewards vault not found'
      });
    }

    res.json({
      success: true,
      data: vault
    });
  } catch (error) {
    logger.error('Error getting rewards vault:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get rewards vault'
    });
  }
});

// Create rewards vault
router.post('/vault', async (req, res) => {
  try {
    const { creatorId, vaultAddress } = req.body;
    
    // Check if vault already exists
    const existingVault = await RewardsVault.findByCreator(creatorId);
    if (existingVault) {
      return res.status(400).json({
        success: false,
        error: 'Rewards vault already exists for this creator'
      });
    }

    const vault = new RewardsVault({
      creator: creatorId,
      vaultAddress,
      isBonded: false,
      totalRewards: 0,
      claimedRewards: 0,
      pendingRewards: 0,
      projects: [],
      claimHistory: [],
      settings: {
        autoClaim: false,
        claimThreshold: 0.01,
        notificationEnabled: true
      }
    });

    await vault.save();

    logger.info('Rewards vault created:', {
      creatorId,
      vaultAddress,
      vaultId: vault._id
    });

    res.json({
      success: true,
      data: vault
    });
  } catch (error) {
    logger.error('Error creating rewards vault:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create rewards vault'
    });
  }
});

// Bond rewards vault
router.post('/vault/:vaultId/bond', async (req, res) => {
  try {
    const { transaction } = req.body;
    
    const vault = await RewardsVault.findById(req.params.vaultId);
    if (!vault) {
      return res.status(404).json({
        success: false,
        error: 'Rewards vault not found'
      });
    }

    if (vault.isBonded) {
      return res.status(400).json({
        success: false,
        error: 'Vault is already bonded'
      });
    }

    await vault.bondVault(transaction);

    logger.info('Rewards vault bonded:', {
      vaultId: vault._id,
      creator: vault.creator,
      transaction
    });

    res.json({
      success: true,
      data: vault
    });
  } catch (error) {
    logger.error('Error bonding rewards vault:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to bond rewards vault'
    });
  }
});

// Unbond rewards vault
router.post('/vault/:vaultId/unbond', async (req, res) => {
  try {
    const vault = await RewardsVault.findById(req.params.vaultId);
    if (!vault) {
      return res.status(404).json({
        success: false,
        error: 'Rewards vault not found'
      });
    }

    if (!vault.isBonded) {
      return res.status(400).json({
        success: false,
        error: 'Vault is not bonded'
      });
    }

    await vault.unbondVault();

    logger.info('Rewards vault unbound:', {
      vaultId: vault._id,
      creator: vault.creator
    });

    res.json({
      success: true,
      data: vault
    });
  } catch (error) {
    logger.error('Error unbonding rewards vault:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to unbond rewards vault'
    });
  }
});

// Claim rewards
router.post('/vault/:vaultId/claim', async (req, res) => {
  try {
    const { projectId, amount, transaction } = req.body;
    
    const vault = await RewardsVault.findById(req.params.vaultId);
    if (!vault) {
      return res.status(404).json({
        success: false,
        error: 'Rewards vault not found'
      });
    }

    if (!vault.isBonded) {
      return res.status(400).json({
        success: false,
        error: 'Vault must be bonded to claim rewards'
      });
    }

    if (amount > vault.availableRewards) {
      return res.status(400).json({
        success: false,
        error: 'Insufficient rewards available'
      });
    }

    await vault.claimRewards(projectId, amount, transaction);

    // Update creator stats
    const creator = await Profile.findById(vault.creator);
    if (creator) {
      creator.stats.totalRewards += amount;
      await creator.save();
    }

    logger.info('Rewards claimed:', {
      vaultId: vault._id,
      creator: vault.creator,
      projectId,
      amount,
      transaction
    });

    res.json({
      success: true,
      data: vault
    });
  } catch (error) {
    logger.error('Error claiming rewards:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to claim rewards'
    });
  }
});

// Add rewards to vault
router.post('/vault/:vaultId/add-rewards', async (req, res) => {
  try {
    const { projectId, amount } = req.body;
    
    const vault = await RewardsVault.findById(req.params.vaultId);
    if (!vault) {
      return res.status(404).json({
        success: false,
        error: 'Rewards vault not found'
      });
    }

    await vault.addRewards(projectId, amount);

    logger.info('Rewards added to vault:', {
      vaultId: vault._id,
      creator: vault.creator,
      projectId,
      amount
    });

    res.json({
      success: true,
      data: vault
    });
  } catch (error) {
    logger.error('Error adding rewards to vault:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to add rewards to vault'
    });
  }
});

// Get vault by address
router.get('/vault/address/:address', async (req, res) => {
  try {
    const vault = await RewardsVault.findByVaultAddress(req.params.address);
    
    if (!vault) {
      return res.status(404).json({
        success: false,
        error: 'Rewards vault not found'
      });
    }

    res.json({
      success: true,
      data: vault
    });
  } catch (error) {
    logger.error('Error getting vault by address:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get rewards vault'
    });
  }
});

// Get top earners
router.get('/top-earners', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const topEarners = await RewardsVault.getTopEarners(parseInt(limit));

    res.json({
      success: true,
      data: topEarners
    });
  } catch (error) {
    logger.error('Error getting top earners:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get top earners'
    });
  }
});

// Get unbonded vaults
router.get('/unbonded', async (req, res) => {
  try {
    const unbondedVaults = await RewardsVault.getUnbondedVaults();

    res.json({
      success: true,
      data: unbondedVaults
    });
  } catch (error) {
    logger.error('Error getting unbonded vaults:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get unbonded vaults'
    });
  }
});

// Update vault settings
router.patch('/vault/:vaultId/settings', async (req, res) => {
  try {
    const { settings } = req.body;
    
    const vault = await RewardsVault.findById(req.params.vaultId);
    if (!vault) {
      return res.status(404).json({
        success: false,
        error: 'Rewards vault not found'
      });
    }

    vault.settings = { ...vault.settings, ...settings };
    await vault.save();

    res.json({
      success: true,
      data: vault
    });
  } catch (error) {
    logger.error('Error updating vault settings:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update vault settings'
    });
  }
});

// Get vault stats
router.get('/stats', async (req, res) => {
  try {
    const totalVaults = await RewardsVault.countDocuments();
    const bondedVaults = await RewardsVault.countDocuments({ isBonded: true });
    const unbondedVaults = await RewardsVault.countDocuments({ isBonded: false });
    
    const totalRewards = await RewardsVault.aggregate([
      { $group: { _id: null, total: { $sum: '$totalRewards' } } }
    ]);
    
    const claimedRewards = await RewardsVault.aggregate([
      { $group: { _id: null, total: { $sum: '$claimedRewards' } } }
    ]);
    
    const pendingRewards = await RewardsVault.aggregate([
      { $group: { _id: null, total: { $sum: '$pendingRewards' } } }
    ]);

    res.json({
      success: true,
      data: {
        totalVaults,
        bondedVaults,
        unbondedVaults,
        totalRewards: totalRewards[0]?.total || 0,
        claimedRewards: claimedRewards[0]?.total || 0,
        pendingRewards: pendingRewards[0]?.total || 0
      }
    });
  } catch (error) {
    logger.error('Error getting vault stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get vault stats'
    });
  }
});

export default router;







