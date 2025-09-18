import { RateLimiterMemory } from 'rate-limiter-flexible';
import { logger } from '../utils/logger.js';

// Create rate limiters for different endpoints
const rateLimiters = {
  // General API rate limiting
  general: new RateLimiterMemory({
    keyPrefix: 'general',
    points: 100, // Number of requests
    duration: 60, // Per 60 seconds
  }),

  // Auth endpoints (more restrictive)
  auth: new RateLimiterMemory({
    keyPrefix: 'auth',
    points: 10, // Number of requests
    duration: 60, // Per 60 seconds
  }),

  // Launch endpoints (very restrictive)
  launch: new RateLimiterMemory({
    keyPrefix: 'launch',
    points: 3, // Number of requests
    duration: 300, // Per 5 minutes
  }),

  // Webhook endpoints (very permissive)
  webhook: new RateLimiterMemory({
    keyPrefix: 'webhook',
    points: 1000, // Number of requests
    duration: 60, // Per 60 seconds
  }),

  // Telegram bot endpoints
  telegram: new RateLimiterMemory({
    keyPrefix: 'telegram',
    points: 50, // Number of requests
    duration: 60, // Per 60 seconds
  })
};

// Get rate limiter based on path
const getRateLimiter = (path) => {
  if (path.startsWith('/api/auth')) return rateLimiters.auth;
  if (path.startsWith('/api/launch')) return rateLimiters.launch;
  if (path.startsWith('/api/webhooks')) return rateLimiters.webhook;
  if (path.startsWith('/api/telegram')) return rateLimiters.telegram;
  return rateLimiters.general;
};

// Rate limiter middleware
export const rateLimiter = async (req, res, next) => {
  try {
    const limiter = getRateLimiter(req.path);
    const key = req.ip || 'unknown';
    
    await limiter.consume(key);
    next();
  } catch (rejRes) {
    const secs = Math.round(rejRes.msBeforeNext / 1000) || 1;
    
    logger.warn('Rate limit exceeded', {
      ip: req.ip,
      path: req.path,
      method: req.method,
      retryAfter: secs
    });

    res.set('Retry-After', String(secs));
    res.status(429).json({
      success: false,
      error: 'Too many requests',
      retryAfter: secs
    });
  }
};

// Specific rate limiter for sensitive operations
export const sensitiveRateLimiter = async (req, res, next) => {
  try {
    const key = `${req.ip}_${req.user?.wallet || 'anonymous'}`;
    await rateLimiters.launch.consume(key);
    next();
  } catch (rejRes) {
    const secs = Math.round(rejRes.msBeforeNext / 1000) || 1;
    
    logger.warn('Sensitive operation rate limit exceeded', {
      ip: req.ip,
      wallet: req.user?.wallet,
      path: req.path,
      retryAfter: secs
    });

    res.set('Retry-After', String(secs));
    res.status(429).json({
      success: false,
      error: 'Too many sensitive operations. Please wait before trying again.',
      retryAfter: secs
    });
  }
};

export default rateLimiter;

