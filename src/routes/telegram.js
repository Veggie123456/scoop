import express from 'express';
import { logger } from '../utils/logger.js';
import { telegramBotService } from '../services/telegramBot.js';

const router = express.Router();

// Handle Telegram webhook
router.post('/webhook', async (req, res) => {
  try {
    await telegramBotService.handleWebhookUpdate(req.body);
    res.json({ success: true });
  } catch (error) {
    logger.error('Error handling Telegram webhook:', error);
    res.status(500).json({
      success: false,
      error: 'Webhook processing failed'
    });
  }
});

// Send message to user
router.post('/send-message', async (req, res) => {
  try {
    const { telegramUserId, message, options = {} } = req.body;
    
    if (!telegramUserId || !message) {
      return res.status(400).json({
        success: false,
        error: 'Telegram user ID and message are required'
      });
    }

    await telegramBotService.sendMessage(telegramUserId, message, options);
    
    res.json({
      success: true,
      message: 'Message sent successfully'
    });
  } catch (error) {
    logger.error('Error sending message:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to send message'
    });
  }
});

// Get bot info
router.get('/bot-info', async (req, res) => {
  try {
    const botInfo = {
      isInitialized: telegramBotService.isInitialized,
      webhookUrl: process.env.TELEGRAM_WEBHOOK_URL,
      botToken: process.env.TELEGRAM_BOT_TOKEN ? '***' : 'Not set'
    };

    res.json({
      success: true,
      data: botInfo
    });
  } catch (error) {
    logger.error('Error getting bot info:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get bot info'
    });
  }
});

export default router;







