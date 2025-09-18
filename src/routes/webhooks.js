import express from 'express';
import { logger } from '../utils/logger.js';
import { webhookHandlers } from '../services/webhookHandlers.js';

const router = express.Router();

// Handle Helius webhook
router.post('/helius', async (req, res) => {
  try {
    await webhookHandlers.handleHeliusWebhook(req.body);
    res.json({ success: true });
  } catch (error) {
    logger.error('Error handling Helius webhook:', error);
    res.status(500).json({
      success: false,
      error: 'Webhook processing failed'
    });
  }
});

// Handle DAS webhook
router.post('/das', async (req, res) => {
  try {
    await webhookHandlers.handleDASWebhook(req.body);
    res.json({ success: true });
  } catch (error) {
    logger.error('Error handling DAS webhook:', error);
    res.status(500).json({
      success: false,
      error: 'Webhook processing failed'
    });
  }
});

// Health check for webhooks
router.get('/health', async (req, res) => {
  try {
    const health = await webhookHandlers.healthCheck();
    res.json({
      success: true,
      data: health
    });
  } catch (error) {
    logger.error('Error checking webhook health:', error);
    res.status(500).json({
      success: false,
      error: 'Health check failed'
    });
  }
});

export default router;







