import {
  Connection,
  PublicKey,
  Keypair,
  Transaction,
  SystemProgram,
  LAMPORTS_PER_SOL,
  sendAndConfirmTransaction,
  getAccountInfo
} from '@solana/web3.js';
import {
  createMint,
  createAssociatedTokenAccount,
  mintTo,
  getAssociatedTokenAddress,
  getAccount,
  getMint
} from '@solana/spl-token';
import { logger } from './logger.js';
import meteoraService from '../services/meteoraService.js';
import metadataService from '../services/metadataService.js';
import tokenHolderService from '../services/tokenHolderService.js';

// Solana connection
export const connection = new Connection(
  process.env.SOLANA_RPC_URL,
  'confirmed'
);

// Platform wallet (for fees and operations)
export const platformWallet = Keypair.fromSecretKey(
  new Uint8Array(JSON.parse(process.env.PRIVATE_KEY))
);

// Utility functions
export const createKeypair = () => Keypair.generate();

export const getWalletBalance = async (publicKey) => {
  try {
    const balance = await connection.getBalance(publicKey);
    return balance / LAMPORTS_PER_SOL;
  } catch (error) {
    logger.error('Error getting wallet balance:', error);
    throw error;
  }
};

export const getTokenBalance = async (wallet, mint) => {
  try {
    const tokenAccount = await getAssociatedTokenAddress(mint, wallet);
    const account = await getAccount(connection, tokenAccount);
    return Number(account.amount);
  } catch (error) {
    // Account doesn't exist or has no balance
    return 0;
  }
};

export const createSPLToken = async (payer, decimals = 9, metadata = null) => {
  try {
    const mint = await createMint(
      connection,
      payer,
      payer.publicKey,
      null,
      decimals
    );
    
    // Upload metadata if provided
    if (metadata) {
      try {
        const metadataUri = await metadataService.uploadTokenMetadata(metadata);
        logger.info('Token metadata uploaded:', { mint: mint.toString(), uri: metadataUri });
      } catch (metadataError) {
        logger.warn('Failed to upload token metadata:', metadataError);
        // Continue without metadata rather than failing the entire operation
      }
    }
    
    logger.info('SPL Token created:', { mint: mint.toString() });
    return mint;
  } catch (error) {
    logger.error('Error creating SPL token:', error);
    throw error;
  }
};

export const createTokenAccount = async (payer, mint, owner) => {
  try {
    const tokenAccount = await createAssociatedTokenAccount(
      connection,
      payer,
      mint,
      owner
    );
    
    logger.info('Token account created:', { 
      tokenAccount: tokenAccount.toString(),
      owner: owner.toString()
    });
    return tokenAccount;
  } catch (error) {
    logger.error('Error creating token account:', error);
    throw error;
  }
};

export const mintTokens = async (payer, mint, destination, amount) => {
  try {
    const signature = await mintTo(
      connection,
      payer,
      mint,
      destination,
      payer,
      amount
    );
    
    logger.info('Tokens minted:', { 
      amount,
      destination: destination.toString(),
      signature
    });
    return signature;
  } catch (error) {
    logger.error('Error minting tokens:', error);
    throw error;
  }
};

export const transferSOL = async (from, to, amount) => {
  try {
    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: from.publicKey,
        toPubkey: to,
        lamports: amount * LAMPORTS_PER_SOL
      })
    );
    
    const signature = await sendAndConfirmTransaction(
      connection,
      transaction,
      [from]
    );
    
    logger.info('SOL transferred:', { 
      amount,
      to: to.toString(),
      signature
    });
    return signature;
  } catch (error) {
    logger.error('Error transferring SOL:', error);
    throw error;
  }
};

export const getTokenInfo = async (mint) => {
  try {
    const mintInfo = await getMint(connection, mint);
    return {
      address: mint.toString(),
      decimals: mintInfo.decimals,
      supply: Number(mintInfo.supply),
      mintAuthority: mintInfo.mintAuthority?.toString(),
      freezeAuthority: mintInfo.freezeAuthority?.toString()
    };
  } catch (error) {
    logger.error('Error getting token info:', error);
    throw error;
  }
};

export const validateAddress = (address) => {
  try {
    new PublicKey(address);
    return true;
  } catch {
    return false;
  }
};

export const shortenAddress = (address, chars = 4) => {
  if (!address) return '';
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
};

// DLMM Pool utilities using Meteora service
export const createDLMMPool = async (baseToken, quoteToken, binStep, initialLiquidity, creator) => {
  try {
    return await meteoraService.createDLMMPool(baseToken, quoteToken, binStep, initialLiquidity, creator);
  } catch (error) {
    logger.error('Error creating DLMM pool:', error);
    throw error;
  }
};

export const getPoolInfo = async (poolAddress) => {
  try {
    return await meteoraService.getPoolInfo(poolAddress);
  } catch (error) {
    logger.error('Error getting pool info:', error);
    throw error;
  }
};

export const calculateSwapAmount = async (poolAddress, inputAmount, isBuy) => {
  try {
    return await meteoraService.calculateSwapAmount(poolAddress, inputAmount, isBuy);
  } catch (error) {
    logger.error('Error calculating swap amount:', error);
    throw error;
  }
};

// Token holder utilities
export const getTokenHolders = async (mint, options = {}) => {
  try {
    return await tokenHolderService.getTokenHolders(mint, options);
  } catch (error) {
    logger.error('Error getting token holders:', error);
    throw error;
  }
};

export const getTokenTransactions = async (mint, options = {}) => {
  try {
    return await tokenHolderService.getTokenTransactions(mint, options);
  } catch (error) {
    logger.error('Error getting token transactions:', error);
    throw error;
  }
};

export const getTokenPriceHistory = async (mint, period = '24h') => {
  try {
    return await tokenHolderService.getTokenPriceHistory(mint, period);
  } catch (error) {
    logger.error('Error getting token price history:', error);
    throw error;
  }
};

export const getTokenStats = async (mint) => {
  try {
    return await tokenHolderService.getTokenStats(mint);
  } catch (error) {
    logger.error('Error getting token stats:', error);
    throw error;
  }
};

export default {
  connection,
  platformWallet,
  createKeypair,
  getWalletBalance,
  getTokenBalance,
  createSPLToken,
  createTokenAccount,
  mintTokens,
  transferSOL,
  getTokenInfo,
  validateAddress,
  shortenAddress,
  createDLMMPool,
  getPoolInfo,
  calculateSwapAmount
};


