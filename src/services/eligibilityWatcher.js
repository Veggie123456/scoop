import { connection, getTokenBalance } from '../utils/solana.js';
import { logger } from '../utils/logger.js';
import Project from '../models/Project.js';
import NFT from '../models/NFT.js';
import Profile from '../models/Profile.js';
import cnftService from './cnftService.js';
import { telegramBotService } from './telegramBot.js';

export class EligibilityWatcher {
  constructor() {
    this.isRunning = false;
    this.watchInterval = null;
    this.processedTransactions = new Set();
    this.minTokenHolding = parseInt(process.env.MIN_TOKEN_HOLDING) || 1;
  }

  async start() {
    try {
      if (this.isRunning) {
        logger.warn('Eligibility watcher is already running');
        return;
      }

      this.isRunning = true;
      
      // Check eligibility every 30 seconds
      this.watchInterval = setInterval(async () => {
        await this.checkEligibility();
      }, 30000);

      // Initial check
      await this.checkEligibility();

      logger.info('Eligibility watcher started');
    } catch (error) {
      logger.error('Error starting eligibility watcher:', error);
      throw error;
    }
  }

  async stop() {
    try {
      if (this.watchInterval) {
        clearInterval(this.watchInterval);
        this.watchInterval = null;
      }
      
      this.isRunning = false;
      logger.info('Eligibility watcher stopped');
    } catch (error) {
      logger.error('Error stopping eligibility watcher:', error);
    }
  }

  async checkEligibility() {
    try {
      // Get all active projects
      const projects = await Project.find({ 
        status: { $in: ['launched', 'graduated'] },
        'nftCollection.collectionMint': { $exists: true }
      });

      for (const project of projects) {
        await this.checkProjectEligibility(project);
      }
    } catch (error) {
      logger.error('Error checking eligibility:', error);
    }
  }

  async checkProjectEligibility(project) {
    try {
      const tokenMint = project.tokenMint;
      
      // Get all holders who might be eligible
      const holders = await this.getTokenHolders(tokenMint);
      
      for (const holder of holders) {
        await this.checkHolderEligibility(project, holder);
      }
    } catch (error) {
      logger.error(`Error checking eligibility for project ${project._id}:`, error);
    }
  }

  async getTokenHolders(tokenMint) {
    try {
      // This would typically use a token account scanner or DAS API
      // For now, we'll check existing NFT holders and recent transactions
      const existingNFTs = await NFT.find({ 
        project: tokenMint,
        status: { $ne: 'burned' }
      }).distinct('owner');

      return existingNFTs;
    } catch (error) {
      logger.error('Error getting token holders:', error);
      return [];
    }
  }

  async checkHolderEligibility(project, holder) {
    try {
      // Get current token balance
      const tokenBalance = await getTokenBalance(holder, project.tokenMint);
      
      // Check if holder is eligible for NFT
      const isEligible = tokenBalance >= this.minTokenHolding;
      
      // Check if holder already has an NFT
      const existingNFT = await NFT.findOne({
        project: project._id,
        owner: holder,
        status: { $ne: 'burned' }
      });

      if (isEligible && !existingNFT) {
        // Holder is eligible and doesn't have NFT - mint one
        await this.mintNFTForHolder(project, holder, tokenBalance);
      } else if (existingNFT) {
        // Update existing NFT balance
        await this.updateExistingNFT(existingNFT, tokenBalance);
      }
    } catch (error) {
      logger.error(`Error checking holder eligibility for ${holder}:`, error);
    }
  }

  async mintNFTForHolder(project, holder, tokenBalance) {
    try {
      logger.info('Minting NFT for eligible holder:', {
        project: project._id,
        holder,
        tokenBalance
      });

      // Mint the cNFT
      const nft = await cnftService.mintCNFT(project._id, holder, tokenBalance);
      
      // Send NFT to holder via Telegram
      await telegramBotService.sendNFTToHolder(nft, project);
      
      // Notify creator
      await telegramBotService.notifyCreatorAboutNFT(project.creator, nft, project);

      logger.info('NFT minted and delivered successfully:', {
        nftId: nft._id,
        project: project._id,
        holder
      });
    } catch (error) {
      logger.error('Error minting NFT for holder:', error);
    }
  }

  async updateExistingNFT(nft, newBalance) {
    try {
      const oldBalance = nft.tokenBalance;
      const wasEligible = nft.isEligible;
      const isEligible = newBalance >= this.minTokenHolding;

      // Update NFT balance
      await cnftService.updateNFTBalance(nft.mint, newBalance);

      // If holder became ineligible, we could burn the NFT or mark it as inactive
      if (wasEligible && !isEligible) {
        logger.info('Holder became ineligible for NFT:', {
          nftId: nft._id,
          holder: nft.owner,
          oldBalance,
          newBalance
        });
        
        // Optionally burn or mark NFT as inactive
        // await this.handleIneligibleNFT(nft);
      }

      logger.info('NFT balance updated:', {
        nftId: nft._id,
        holder: nft.owner,
        oldBalance,
        newBalance,
        isEligible
      });
    } catch (error) {
      logger.error('Error updating existing NFT:', error);
    }
  }

  async handleIneligibleNFT(nft) {
    try {
      // Mark NFT as burned or inactive
      nft.status = 'burned';
      nft.burnedAt = new Date();
      nft.isEligible = false;
      await nft.save();

      logger.info('NFT marked as burned due to ineligibility:', {
        nftId: nft._id,
        holder: nft.owner
      });
    } catch (error) {
      logger.error('Error handling ineligible NFT:', error);
    }
  }

  // Process transaction for real-time eligibility checking
  async processTransaction(transaction) {
    try {
      const transactionId = transaction.signature;
      
      // Avoid processing the same transaction twice
      if (this.processedTransactions.has(transactionId)) {
        return;
      }
      
      this.processedTransactions.add(transactionId);

      // Check if transaction involves any of our project tokens
      const affectedProjects = await this.getAffectedProjects(transaction);
      
      for (const project of affectedProjects) {
        await this.checkProjectEligibility(project);
      }

      // Clean up old processed transactions (keep last 1000)
      if (this.processedTransactions.size > 1000) {
        const transactionsArray = Array.from(this.processedTransactions);
        this.processedTransactions = new Set(transactionsArray.slice(-500));
      }
    } catch (error) {
      logger.error('Error processing transaction:', error);
    }
  }

  async getAffectedProjects(transaction) {
    try {
      // This would analyze the transaction to find which projects are affected
      // For now, return all active projects
      return await Project.find({ 
        status: { $in: ['launched', 'graduated'] },
        'nftCollection.collectionMint': { $exists: true }
      });
    } catch (error) {
      logger.error('Error getting affected projects:', error);
      return [];
    }
  }

  // Get eligibility stats
  async getEligibilityStats() {
    try {
      const totalProjects = await Project.countDocuments({ 
        status: { $in: ['launched', 'graduated'] }
      });
      
      const totalNFTs = await NFT.countDocuments({ 
        status: { $ne: 'burned' }
      });
      
      const eligibleHolders = await NFT.countDocuments({ 
        isEligible: true,
        status: { $ne: 'burned' }
      });

      return {
        totalProjects,
        totalNFTs,
        eligibleHolders,
        isRunning: this.isRunning
      };
    } catch (error) {
      logger.error('Error getting eligibility stats:', error);
      return {
        totalProjects: 0,
        totalNFTs: 0,
        eligibleHolders: 0,
        isRunning: false
      };
    }
  }
}

export const eligibilityWatcher = new EligibilityWatcher();

// Initialize watcher
export const initializeEligibilityWatcher = async () => {
  await eligibilityWatcher.start();
};

export default eligibilityWatcher;


