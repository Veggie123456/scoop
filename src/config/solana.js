import { Connection, PublicKey, Keypair } from '@solana/web3.js';
import { logger } from '../utils/logger.js';

// Solana configuration
export const solanaConfig = {
  rpcUrl: process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com',
  wsUrl: process.env.SOLANA_WS_URL || 'wss://api.mainnet-beta.solana.com',
  commitment: 'confirmed',
  timeout: 60000
};

// Create connection
export const connection = new Connection(solanaConfig.rpcUrl, {
  commitment: solanaConfig.commitment,
  confirmTransactionInitialTimeout: solanaConfig.timeout
});

// Platform wallet
export const platformWallet = (() => {
  try {
    if (!process.env.PRIVATE_KEY) {
      throw new Error('PRIVATE_KEY environment variable is required');
    }
    
    const privateKeyArray = JSON.parse(process.env.PRIVATE_KEY);
    return Keypair.fromSecretKey(new Uint8Array(privateKeyArray));
  } catch (error) {
    logger.error('Error creating platform wallet:', error);
    throw new Error('Invalid PRIVATE_KEY format');
  }
})();

// Program IDs
export const programIds = {
  tokenProgram: new PublicKey('TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'),
  associatedTokenProgram: new PublicKey('ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL'),
  systemProgram: new PublicKey('11111111111111111111111111111111'),
  rent: new PublicKey('SysvarRent111111111111111111111111111111111'),
  // Add other program IDs as needed
};

// Network configuration
export const networkConfig = {
  isMainnet: process.env.NODE_ENV === 'production',
  isDevnet: process.env.SOLANA_RPC_URL?.includes('devnet'),
  isTestnet: process.env.SOLANA_RPC_URL?.includes('testnet')
};

// Fee configuration
export const feeConfig = {
  launchFee: parseFloat(process.env.LAUNCH_FEE_SOL) || 0.2,
  platformFeePercentage: parseFloat(process.env.PLATFORM_FEE_PERCENTAGE) || 1,
  minTokenHolding: parseInt(process.env.MIN_TOKEN_HOLDING) || 1,
  graduationMcap: parseInt(process.env.GRADUATION_MCAP) || 50000
};

// Validation functions
export const validateAddress = (address) => {
  try {
    new PublicKey(address);
    return true;
  } catch {
    return false;
  }
};

export const validatePrivateKey = (privateKey) => {
  try {
    const keyArray = JSON.parse(privateKey);
    if (!Array.isArray(keyArray) || keyArray.length !== 64) {
      return false;
    }
    Keypair.fromSecretKey(new Uint8Array(keyArray));
    return true;
  } catch {
    return false;
  }
};

// Utility functions
export const shortenAddress = (address, chars = 4) => {
  if (!address) return '';
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
};

export const formatSOL = (lamports) => {
  return (lamports / 1e9).toFixed(9);
};

export const parseSOL = (sol) => {
  return Math.floor(parseFloat(sol) * 1e9);
};

// Log configuration
logger.info('Solana configuration loaded:', {
  rpcUrl: solanaConfig.rpcUrl,
  network: networkConfig.isMainnet ? 'mainnet' : 'devnet',
  platformWallet: platformWallet.publicKey.toString(),
  fees: feeConfig
});

export default {
  connection,
  platformWallet,
  programIds,
  networkConfig,
  feeConfig,
  validateAddress,
  validatePrivateKey,
  shortenAddress,
  formatSOL,
  parseSOL
};







