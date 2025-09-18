import { logger } from '../utils/logger.js';
import Project from '../models/Project.js';
import NFT from '../models/NFT.js';
import Profile from '../models/Profile.js';
import RewardsVault from '../models/RewardsVault.js';
import { eligibilityWatcher } from './eligibilityWatcher.js';
import { telegramBotService } from './telegramBot.js';
import { getPoolInfo, calculateSwapAmount } from '../utils/solana.js';

export class WebhookHandlers {
  constructor() {
    this.isInitialized = false;
  }

  async initialize() {
    try {
      this.isInitialized = true;
      logger.info('Webhook handlers initialized');
    } catch (error) {
      logger.error('Error initializing webhook handlers:', error);
      throw error;
    }
  }

  // Handle Helius webhook events
  async handleHeliusWebhook(payload) {
    try {
      logger.info('Received Helius webhook:', { 
        type: payload.type,
        signature: payload.signature 
      });

      switch (payload.type) {
        case 'TRANSFER':
          await this.handleTransferEvent(payload);
          break;
        case 'SWAP':
          await this.handleSwapEvent(payload);
          break;
        case 'NFT_MINT':
          await this.handleNFTMintEvent(payload);
          break;
        case 'TOKEN_MINT':
          await this.handleTokenMintEvent(payload);
          break;
        default:
          logger.info('Unhandled webhook event type:', payload.type);
      }
    } catch (error) {
      logger.error('Error handling Helius webhook:', error);
    }
  }

  // Handle transfer events (token movements)
  async handleTransferEvent(payload) {
    try {
      const { signature, accounts, nativeTransfers, tokenTransfers } = payload;

      // Check for token transfers
      if (tokenTransfers && tokenTransfers.length > 0) {
        for (const transfer of tokenTransfers) {
          await this.processTokenTransfer(transfer, signature);
        }
      }

      // Check for SOL transfers
      if (nativeTransfers && nativeTransfers.length > 0) {
        for (const transfer of nativeTransfers) {
          await this.processSOLTransfer(transfer, signature);
        }
      }
    } catch (error) {
      logger.error('Error handling transfer event:', error);
    }
  }

  // Process individual token transfer
  async processTokenTransfer(transfer, signature) {
    try {
      const { mint, fromUserAccount, toUserAccount, tokenAmount } = transfer;

      // Find project by token mint
      const project = await Project.findByTokenMint(mint);
      if (!project) {
        return; // Not one of our project tokens
      }

      // Update project stats
      project.stats.transactions += 1;
      await project.save();

      // Check eligibility for both sender and receiver
      if (fromUserAccount) {
        await eligibilityWatcher.checkHolderEligibility(project, fromUserAccount);
      }
      
      if (toUserAccount) {
        await eligibilityWatcher.checkHolderEligibility(project, toUserAccount);
      }

      logger.info('Processed token transfer:', {
        project: project._id,
        mint,
        from: fromUserAccount,
        to: toUserAccount,
        amount: tokenAmount,
        signature
      });
    } catch (error) {
      logger.error('Error processing token transfer:', error);
    }
  }

  // Process SOL transfer
  async processSOLTransfer(transfer, signature) {
    try {
      const { fromUserAccount, toUserAccount, amount } = transfer;

      // Check if this is a platform fee payment
      if (toUserAccount === process.env.PLATFORM_WALLET) {
        logger.info('Platform fee received:', {
          from: fromUserAccount,
          amount: amount / 1e9, // Convert lamports to SOL
          signature
        });
      }
    } catch (error) {
      logger.error('Error processing SOL transfer:', error);
    }
  }

  // Handle swap events (DLMM pool activity)
  async handleSwapEvent(payload) {
    try {
      const { signature, accounts, nativeTransfers, tokenTransfers } = payload;

      // Find project by pool address
      const project = await Project.findByPoolAddress(accounts[0]);
      if (!project) {
        return; // Not one of our project pools
      }

      // Update project stats
      project.stats.transactions += 1;
      
      // Calculate volume from token transfers
      let volume = 0;
      if (tokenTransfers && tokenTransfers.length > 0) {
        for (const transfer of tokenTransfers) {
          if (transfer.mint === project.tokenMint) {
            volume += transfer.tokenAmount;
          }
        }
      }

      project.stats.volume += volume;
      await project.save();

      // Process platform fee
      await this.processPlatformFee(project, volume, signature);

      // Update pricing if needed
      await this.updateProjectPricing(project);

      logger.info('Processed swap event:', {
        project: project._id,
        pool: accounts[0],
        volume,
        signature
      });
    } catch (error) {
      logger.error('Error handling swap event:', error);
    }
  }

  // Process platform fee
  async processPlatformFee(project, volume, signature) {
    try {
      const platformFeePercentage = parseFloat(process.env.PLATFORM_FEE_PERCENTAGE) || 1;
      const feeAmount = (volume * platformFeePercentage) / 100;

      if (feeAmount > 0) {
        // Add to creator's rewards vault
        const rewardsVault = await RewardsVault.findByCreator(project.creator);
        if (rewardsVault) {
          await rewardsVault.addRewards(project._id, feeAmount);
          
          // Update creator stats
          const creator = await Profile.findById(project.creator);
          if (creator) {
            creator.stats.totalRewards += feeAmount;
            await creator.save();
          }

          // Send rewards notification
          await telegramBotService.sendRewardsNotification(
            project.creator,
            feeAmount,
            project
          );
        }

        logger.info('Platform fee processed:', {
          project: project._id,
          volume,
          feeAmount,
          signature
        });
      }
    } catch (error) {
      logger.error('Error processing platform fee:', error);
    }
  }

  // Update project pricing
  async updateProjectPricing(project) {
    try {
      const poolInfo = await getPoolInfo(project.dlmmPool.poolAddress);
      
      // Calculate market cap (simplified)
      const marketCap = poolInfo.price * project.supply.circulating;
      
      await project.updatePricing(
        poolInfo.price,
        marketCap,
        project.stats.volume
      );

      logger.info('Project pricing updated:', {
        project: project._id,
        price: poolInfo.price,
        marketCap
      });
    } catch (error) {
      logger.error('Error updating project pricing:', error);
    }
  }

  // Handle NFT mint events
  async handleNFTMintEvent(payload) {
    try {
      const { signature, accounts, nativeTransfers } = payload;

      // Find NFT by mint address
      const nft = await NFT.findOne({ mint: accounts[0] });
      if (!nft) {
        return; // Not one of our NFTs
      }

      // Update NFT status
      nft.status = 'minted';
      nft.mintedAt = new Date();
      await nft.save();

      // Update project stats
      const project = await Project.findById(nft.project);
      if (project) {
        project.stats.nftMints += 1;
        await project.save();
      }

      logger.info('NFT mint event processed:', {
        nftId: nft._id,
        mint: accounts[0],
        signature
      });
    } catch (error) {
      logger.error('Error handling NFT mint event:', error);
    }
  }

  // Handle token mint events
  async handleTokenMintEvent(payload) {
    try {
      const { signature, accounts } = payload;

      // Find project by token mint
      const project = await Project.findByTokenMint(accounts[0]);
      if (!project) {
        return; // Not one of our project tokens
      }

      // Update circulating supply
      project.supply.circulating += 1; // Assuming 1 token per mint
      await project.save();

      logger.info('Token mint event processed:', {
        project: project._id,
        mint: accounts[0],
        signature
      });
    } catch (error) {
      logger.error('Error handling token mint event:', error);
    }
  }

  // Handle DAS API events (for cNFTs)
  async handleDASWebhook(payload) {
    try {
      logger.info('Received DAS webhook:', { 
        type: payload.type,
        signature: payload.signature 
      });

      switch (payload.type) {
        case 'NFT_MINT':
          await this.handleDASNFTMint(payload);
          break;
        case 'NFT_TRANSFER':
          await this.handleDASNFTTransfer(payload);
          break;
        default:
          logger.info('Unhandled DAS webhook event type:', payload.type);
      }
    } catch (error) {
      logger.error('Error handling DAS webhook:', error);
    }
  }

  // Handle DAS NFT mint
  async handleDASNFTMint(payload) {
    try {
      const { signature, accounts, nativeTransfers } = payload;

      // Find NFT by mint address
      const nft = await NFT.findOne({ mint: accounts[0] });
      if (!nft) {
        return; // Not one of our NFTs
      }

      // Update NFT status
      nft.status = 'minted';
      nft.mintedAt = new Date();
      await nft.save();

      logger.info('DAS NFT mint processed:', {
        nftId: nft._id,
        mint: accounts[0],
        signature
      });
    } catch (error) {
      logger.error('Error handling DAS NFT mint:', error);
    }
  }

  // Handle DAS NFT transfer
  async handleDASNFTTransfer(payload) {
    try {
      const { signature, accounts, nativeTransfers } = payload;

      // Find NFT by mint address
      const nft = await NFT.findOne({ mint: accounts[0] });
      if (!nft) {
        return; // Not one of our NFTs
      }

      // Update NFT owner and status
      nft.owner = accounts[1]; // New owner
      nft.status = 'transferred';
      nft.transferredAt = new Date();
      await nft.save();

      logger.info('DAS NFT transfer processed:', {
        nftId: nft._id,
        mint: accounts[0],
        newOwner: accounts[1],
        signature
      });
    } catch (error) {
      logger.error('Error handling DAS NFT transfer:', error);
    }
  }

  // Health check for webhook handlers
  async healthCheck() {
    return {
      isInitialized: this.isInitialized,
      timestamp: new Date().toISOString()
    };
  }
}

export const webhookHandlers = new WebhookHandlers();

// Initialize handlers
export const initializeWebhookHandlers = async () => {
  await webhookHandlers.initialize();
};

export default webhookHandlers;







