import { Connection, PublicKey } from '@solana/web3.js';
import { logger } from '../utils/logger.js';

// Devnet configuration
export const devnetConfig = {
  rpcUrl: 'https://api.devnet.solana.com',
  wsUrl: 'wss://api.devnet.solana.com',
  commitment: 'confirmed',
  timeout: 60000
};

// Create devnet connection
export const devnetConnection = new Connection(devnetConfig.rpcUrl, {
  commitment: devnetConfig.commitment,
  confirmTransactionInitialTimeout: devnetConfig.timeout
});

// Devnet program IDs
export const devnetProgramIds = {
  tokenProgram: new PublicKey('TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'),
  associatedTokenProgram: new PublicKey('ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL'),
  systemProgram: new PublicKey('11111111111111111111111111111111'),
  rent: new PublicKey('SysvarRent111111111111111111111111111111111'),
  // Meteora DLMM program (devnet)
  meteoraDLMM: new PublicKey('LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo'),
  // Common token mints on devnet
  usdcMint: new PublicKey('EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'),
  solMint: new PublicKey('So11111111111111111111111111111111111111112')
};

// Devnet fee configuration
export const devnetFeeConfig = {
  launchFee: 0.1, // 0.1 SOL for devnet (lower than mainnet)
  platformFeePercentage: 1,
  minTokenHolding: 1,
  graduationMcap: 10000 // Lower graduation threshold for devnet
};

// Devnet network configuration
export const devnetNetworkConfig = {
  isMainnet: false,
  isDevnet: true,
  isTestnet: false,
  networkName: 'devnet'
};

// Validation functions for devnet
export const validateDevnetAddress = (address) => {
  try {
    new PublicKey(address);
    return true;
  } catch {
    return false;
  }
};

// Utility functions for devnet
export const shortenDevnetAddress = (address, chars = 4) => {
  if (!address) return '';
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
};

export const formatDevnetSOL = (lamports) => {
  return (lamports / 1e9).toFixed(9);
};

export const parseDevnetSOL = (sol) => {
  return Math.floor(parseFloat(sol) * 1e9);
};

// Log devnet configuration
logger.info('Devnet configuration loaded:', {
  rpcUrl: devnetConfig.rpcUrl,
  network: devnetNetworkConfig.networkName,
  fees: devnetFeeConfig
});

export default {
  devnetConnection,
  devnetProgramIds,
  devnetFeeConfig,
  devnetNetworkConfig,
  validateDevnetAddress,
  shortenDevnetAddress,
  formatDevnetSOL,
  parseDevnetSOL
};


