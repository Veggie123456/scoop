import TelegramBot from 'node-telegram-bot-api';
import { logger } from '../utils/logger.js';
import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import NFT from '../models/NFT.js';
import { shortenAddress } from '../utils/solana.js';

export class TelegramBotService {
  constructor() {
    this.bot = null;
    this.isInitialized = false;
  }

  async initialize() {
    try {
      if (!process.env.TELEGRAM_BOT_TOKEN) {
        logger.warn('Telegram bot token not provided, skipping bot initialization');
        return;
      }

      this.bot = new TelegramBot(process.env.TELEGRAM_BOT_TOKEN, { polling: false });
      
      // Set up webhook if provided
      if (process.env.TELEGRAM_WEBHOOK_URL) {
        await this.bot.setWebHook(process.env.TELEGRAM_WEBHOOK_URL);
        logger.info('Telegram webhook set:', process.env.TELEGRAM_WEBHOOK_URL);
      }

      // Set up command handlers
      this.setupCommandHandlers();
      
      this.isInitialized = true;
      logger.info('Telegram bot initialized successfully');
    } catch (error) {
      logger.error('Error initializing Telegram bot:', error);
      throw error;
    }
  }

  setupCommandHandlers() {
    // Start command
    this.bot.onText(/\/start/, async (msg) => {
      const chatId = msg.chat.id;
      const username = msg.from.username;
      
      try {
        await this.bot.sendMessage(chatId, 
          `🎉 Welcome to Meteora Launchpad!\n\n` +
          `I'll send you your NFTs automatically when you hold tokens.\n\n` +
          `Commands:\n` +
          `/link <wallet> - Link your wallet\n` +
          `/unlink - Unlink your wallet\n` +
          `/profile - View your profile\n` +
          `/stop - Stop notifications\n\n` +
          `Visit our platform to launch your own token + NFT project!`
        );
      } catch (error) {
        logger.error('Error handling /start command:', error);
      }
    });

    // Link wallet command
    this.bot.onText(/\/link (.+)/, async (msg, match) => {
      const chatId = msg.chat.id;
      const wallet = match[1];
      const telegramUserId = msg.from.id.toString();
      const username = msg.from.username;

      try {
        // Find or create profile
        let profile = await Profile.findOne({ telegramUserId });
        
        if (profile) {
          // Update existing profile
          profile.telegramHandle = username;
          await profile.save();
        } else {
          // Create new profile
          profile = new Profile({
            wallet,
            displayName: msg.from.first_name || username,
            telegramHandle: username,
            telegramUserId
          });
          await profile.save();
        }

        await this.bot.sendMessage(chatId, 
          `✅ Wallet linked successfully!\n\n` +
          `Wallet: \`${shortenAddress(wallet)}\`\n` +
          `You'll now receive NFT notifications when you hold tokens.`
        );
      } catch (error) {
        logger.error('Error linking wallet:', error);
        await this.bot.sendMessage(chatId, 
          `❌ Error linking wallet. Please make sure the wallet address is valid.`
        );
      }
    });

    // Unlink wallet command
    this.bot.onText(/\/unlink/, async (msg) => {
      const chatId = msg.chat.id;
      const telegramUserId = msg.from.id.toString();

      try {
        const profile = await Profile.findOne({ telegramUserId });
        if (profile) {
          await profile.unlinkTelegram();
          await this.bot.sendMessage(chatId, 
            `✅ Wallet unlinked successfully!\n\n` +
            `You'll no longer receive NFT notifications.`
          );
        } else {
          await this.bot.sendMessage(chatId, 
            `❌ No wallet linked to this account.`
          );
        }
      } catch (error) {
        logger.error('Error unlinking wallet:', error);
        await this.bot.sendMessage(chatId, 
          `❌ Error unlinking wallet.`
        );
      }
    });

    // Profile command
    this.bot.onText(/\/profile/, async (msg) => {
      const chatId = msg.chat.id;
      const telegramUserId = msg.from.id.toString();

      try {
        const profile = await Profile.findOne({ telegramUserId });
        if (profile) {
          await this.bot.sendMessage(chatId, 
            `👤 Your Profile\n\n` +
            `Name: ${profile.displayName}\n` +
            `Wallet: \`${shortenAddress(profile.wallet)}\`\n` +
            `Projects: ${profile.stats.totalProjects}\n` +
            `Volume: ${profile.stats.totalVolume} SOL\n` +
            `Rewards: ${profile.stats.totalRewards} SOL\n\n` +
            `DM Notifications: ${profile.settings.dmOptIn ? '✅' : '❌'}`
          );
        } else {
          await this.bot.sendMessage(chatId, 
            `❌ No profile found. Use /link <wallet> to create one.`
          );
        }
      } catch (error) {
        logger.error('Error getting profile:', error);
        await this.bot.sendMessage(chatId, 
          `❌ Error getting profile.`
        );
      }
    });

    // Stop command
    this.bot.onText(/\/stop/, async (msg) => {
      const chatId = msg.chat.id;
      const telegramUserId = msg.from.id.toString();

      try {
        const profile = await Profile.findOne({ telegramUserId });
        if (profile) {
          profile.settings.dmOptIn = false;
          await profile.save();
          
          await this.bot.sendMessage(chatId, 
            `✅ Notifications stopped.\n\n` +
            `Use /start to re-enable notifications.`
          );
        } else {
          await this.bot.sendMessage(chatId, 
            `❌ No profile found.`
          );
        }
      } catch (error) {
        logger.error('Error stopping notifications:', error);
        await this.bot.sendMessage(chatId, 
          `❌ Error stopping notifications.`
        );
      }
    });
  }

  // Send NFT to holder
  async sendNFTToHolder(nft, project) {
    try {
      if (!this.isInitialized) {
        logger.warn('Telegram bot not initialized, skipping NFT delivery');
        return;
      }

      const profile = await Profile.findOne({ wallet: nft.owner });
      if (!profile || !profile.telegramUserId || !profile.settings.dmOptIn) {
        logger.info('User not linked to Telegram or opted out:', { owner: nft.owner });
        return;
      }

      const chatId = profile.telegramUserId;
      const message = 
        `🎉 Here is your JPEG :)\n\n` +
        `**${nft.metadata.name}**\n` +
        `From: ${project.tokenMetadata.name}\n` +
        `Token Balance: ${nft.tokenBalance} ${project.tokenMetadata.symbol}\n\n` +
        `You earned this NFT by holding tokens!`;

      const keyboard = {
        inline_keyboard: [
          [
            {
              text: 'View on Tensor',
              url: `https://tensor.trade/item/${nft.mint}`
            },
            {
              text: 'View on Magic Eden',
              url: `https://magiceden.io/item-details/${nft.mint}`
            }
          ],
          [
            {
              text: 'Open Project',
              url: `${process.env.FRONTEND_URL}/project/${project._id}`
            }
          ]
        ]
      };

      await this.bot.sendPhoto(chatId, nft.metadata.image, {
        caption: message,
        parse_mode: 'Markdown',
        reply_markup: keyboard
      });

      logger.info('NFT sent to holder via Telegram:', {
        nftId: nft._id,
        owner: nft.owner,
        chatId
      });
    } catch (error) {
      logger.error('Error sending NFT to holder:', error);
      // Don't throw error to avoid breaking the main flow
    }
  }

  // Notify creator about new NFT mint
  async notifyCreatorAboutNFT(creatorId, nft, project) {
    try {
      if (!this.isInitialized) {
        logger.warn('Telegram bot not initialized, skipping creator notification');
        return;
      }

      const creator = await Profile.findById(creatorId);
      if (!creator || !creator.telegramUserId || !creator.settings.notifications.newProject) {
        logger.info('Creator not linked to Telegram or notifications disabled:', { creatorId });
        return;
      }

      const chatId = creator.telegramUserId;
      const message = 
        `🎉 @${nft.owner.slice(0, 8)}... just earned NFT #${project.nftCollection.minted} from your project **${project.tokenMetadata.name}**\n\n` +
        `Token Balance: ${nft.tokenBalance} ${project.tokenMetadata.symbol}\n` +
        `Total NFTs Minted: ${project.nftCollection.minted}`;

      const keyboard = {
        inline_keyboard: [
          [
            {
              text: 'View NFT',
              url: `https://tensor.trade/item/${nft.mint}`
            },
            {
              text: 'Project Dashboard',
              url: `${process.env.FRONTEND_URL}/project/${project._id}`
            }
          ]
        ]
      };

      await this.bot.sendPhoto(chatId, nft.metadata.image, {
        caption: message,
        parse_mode: 'Markdown',
        reply_markup: keyboard
      });

      logger.info('Creator notified about new NFT:', {
        creatorId,
        nftId: nft._id,
        chatId
      });
    } catch (error) {
      logger.error('Error notifying creator about NFT:', error);
    }
  }

  // Send rewards notification
  async sendRewardsNotification(creatorId, amount, project) {
    try {
      if (!this.isInitialized) {
        logger.warn('Telegram bot not initialized, skipping rewards notification');
        return;
      }

      const creator = await Profile.findById(creatorId);
      if (!creator || !creator.telegramUserId || !creator.settings.notifications.rewardsUpdate) {
        return;
      }

      const chatId = creator.telegramUserId;
      const message = 
        `💰 New Rewards Available!\n\n` +
        `Project: **${project.tokenMetadata.name}**\n` +
        `Amount: ${amount} SOL\n` +
        `Total Rewards: ${creator.stats.totalRewards + amount} SOL\n\n` +
        `Visit your dashboard to claim rewards!`;

      const keyboard = {
        inline_keyboard: [
          [
            {
              text: 'Claim Rewards',
              url: `${process.env.FRONTEND_URL}/rewards`
            }
          ]
        ]
      };

      await this.bot.sendMessage(chatId, message, {
        parse_mode: 'Markdown',
        reply_markup: keyboard
      });

      logger.info('Rewards notification sent:', {
        creatorId,
        amount,
        chatId
      });
    } catch (error) {
      logger.error('Error sending rewards notification:', error);
    }
  }

  // Handle webhook updates
  async handleWebhookUpdate(update) {
    try {
      if (this.bot) {
        await this.bot.processUpdate(update);
      }
    } catch (error) {
      logger.error('Error handling webhook update:', error);
    }
  }

  // Send message to user
  async sendMessage(telegramUserId, message, options = {}) {
    try {
      if (!this.isInitialized) {
        throw new Error('Telegram bot not initialized');
      }

      await this.bot.sendMessage(telegramUserId, message, options);
    } catch (error) {
      logger.error('Error sending message:', error);
      throw error;
    }
  }
}

export const telegramBotService = new TelegramBotService();

// Initialize bot on module load
export const initializeTelegramBot = async () => {
  await telegramBotService.initialize();
};

export default telegramBotService;


