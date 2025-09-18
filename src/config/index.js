import dotenv from 'dotenv';
import { logger } from '../utils/logger.js';

// Load environment variables
dotenv.config();

// Validate required environment variables
const requiredEnvVars = [
  'SOLANA_RPC_URL',
  'PRIVATE_KEY',
  'MONGODB_URI',
  'JWT_SECRET'
];

const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
  logger.error('Missing required environment variables:', missingEnvVars);
  process.exit(1);
}

// Configuration object
export const config = {
  // Server configuration
  server: {
    port: parseInt(process.env.PORT) || 3000,
    env: process.env.NODE_ENV || 'development',
    host: process.env.HOST || '0.0.0.0'
  },

  // Database configuration
  database: {
    uri: process.env.MONGODB_URI,
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000
    }
  },

  // Solana configuration
  solana: {
    rpcUrl: process.env.SOLANA_RPC_URL,
    wsUrl: process.env.SOLANA_WS_URL,
    privateKey: process.env.PRIVATE_KEY,
    programId: process.env.PROGRAM_ID
  },

  // JWT configuration
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: '7d'
  },

  // Platform configuration
  platform: {
    launchFee: parseFloat(process.env.LAUNCH_FEE_SOL) || 0.2,
    platformFeePercentage: parseFloat(process.env.PLATFORM_FEE_PERCENTAGE) || 1,
    graduationMcap: parseInt(process.env.GRADUATION_MCAP) || 50000,
    minTokenHolding: parseInt(process.env.MIN_TOKEN_HOLDING) || 1
  },

  // Metaplex configuration
  metaplex: {
    bundlrPrivateKey: process.env.BUNDLR_PRIVATE_KEY,
    arweaveGateway: process.env.ARWEAVE_GATEWAY || 'https://arweave.net',
    ipfsGateway: process.env.IPFS_GATEWAY || 'https://ipfs.io/ipfs'
  },

  // Telegram configuration
  telegram: {
    botToken: process.env.TELEGRAM_BOT_TOKEN,
    webhookUrl: process.env.TELEGRAM_WEBHOOK_URL
  },

  // Helius configuration
  helius: {
    apiKey: process.env.HELIUS_API_KEY,
    webhookId: process.env.HELIUS_WEBHOOK_ID
  },

  // External APIs
  apis: {
    dexscreener: process.env.DEXSCREENER_API_URL || 'https://api.dexscreener.com/latest',
    magicEden: process.env.MAGIC_EDEN_API_URL || 'https://api-mainnet.magiceden.io/v2',
    tensor: process.env.TENSOR_API_URL || 'https://api.tensor.so'
  },

  // Security configuration
  security: {
    encryptionKey: process.env.ENCRYPTION_KEY,
    corsOrigins: process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(',') : ['*'],
    rateLimitWindowMs: 15 * 60 * 1000, // 15 minutes
    rateLimitMax: 100 // requests per window
  },

  // Logging configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: process.env.LOG_FORMAT || 'combined'
  }
};

// Validate configuration
export const validateConfig = () => {
  const errors = [];

  // Validate Solana configuration
  if (!config.solana.rpcUrl) {
    errors.push('SOLANA_RPC_URL is required');
  }

  if (!config.solana.privateKey) {
    errors.push('PRIVATE_KEY is required');
  }

  // Validate database configuration
  if (!config.database.uri) {
    errors.push('MONGODB_URI is required');
  }

  // Validate JWT configuration
  if (!config.jwt.secret) {
    errors.push('JWT_SECRET is required');
  }

  // Validate platform configuration
  if (config.platform.launchFee < 0) {
    errors.push('LAUNCH_FEE_SOL must be non-negative');
  }

  if (config.platform.platformFeePercentage < 0 || config.platform.platformFeePercentage > 100) {
    errors.push('PLATFORM_FEE_PERCENTAGE must be between 0 and 100');
  }

  if (config.platform.minTokenHolding < 1) {
    errors.push('MIN_TOKEN_HOLDING must be at least 1');
  }

  if (errors.length > 0) {
    logger.error('Configuration validation failed:', errors);
    throw new Error(`Configuration validation failed: ${errors.join(', ')}`);
  }

  logger.info('Configuration validated successfully');
  return true;
};

// Export default configuration
export default config;







