import axios from 'axios';
import { logger } from '../utils/logger.js';

export class TokenHolderService {
  constructor() {
    this.heliusApiKey = process.env.HELIUS_API_KEY;
    this.heliusBaseUrl = 'https://api.helius.xyz/v0';
    this.dasApiUrl = 'https://api.helius.xyz/v0';
  }

  /**
   * Get token holders using DAS API
   * @param {string} mint - Token mint address
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Token holders data
   */
  async getTokenHolders(mint, options = {}) {
    try {
      const {
        page = 1,
        limit = 20,
        sortBy = 'balance',
        sortOrder = 'desc'
      } = options;

      logger.info('Fetching token holders:', { mint, page, limit });

      // Use Helius DAS API to get token accounts
      const response = await axios.get(`${this.dasApiUrl}/token-accounts`, {
        params: {
          mint,
          page,
          limit,
          sortBy,
          sortOrder
        },
        headers: {
          'Authorization': `Bearer ${this.heliusApiKey}`
        }
      });

      const holders = response.data.map(account => ({
        address: account.owner,
        balance: account.amount,
        percentage: 0, // Will be calculated below
        tokenAccount: account.address,
        lastUpdated: new Date()
      }));

      // Calculate total supply and percentages
      const totalSupply = await this.getTokenSupply(mint);
      const holdersWithPercentage = holders.map(holder => ({
        ...holder,
        percentage: totalSupply > 0 ? (holder.balance / totalSupply) * 100 : 0
      }));

      // Sort by balance if not already sorted
      if (sortBy === 'balance') {
        holdersWithPercentage.sort((a, b) => {
          return sortOrder === 'desc' ? b.balance - a.balance : a.balance - b.balance;
        });
      }

      return {
        holders: holdersWithPercentage,
        pagination: {
          page,
          limit,
          total: holders.length,
          pages: Math.ceil(holders.length / limit)
        },
        totalSupply,
        lastUpdated: new Date()
      };

    } catch (error) {
      logger.error('Error fetching token holders:', error);
      
      // Fallback to mock data if API fails
      return this.getMockTokenHolders(mint, options);
    }
  }

  /**
   * Get token supply
   * @param {string} mint - Token mint address
   * @returns {Promise<number>} Token supply
   */
  async getTokenSupply(mint) {
    try {
      const response = await axios.get(`${this.dasApiUrl}/token-supply`, {
        params: { mint },
        headers: {
          'Authorization': `Bearer ${this.heliusApiKey}`
        }
      });

      return response.data.supply || 0;
    } catch (error) {
      logger.error('Error fetching token supply:', error);
      return 0;
    }
  }

  /**
   * Get token transactions
   * @param {string} mint - Token mint address
   * @param {Object} options - Query options
   * @returns {Promise<Object>} Token transactions data
   */
  async getTokenTransactions(mint, options = {}) {
    try {
      const {
        page = 1,
        limit = 20,
        type = 'all' // 'all', 'swap', 'transfer', 'mint', 'burn'
      } = options;

      logger.info('Fetching token transactions:', { mint, page, limit, type });

      // Use Helius API to get token transactions
      const response = await axios.get(`${this.dasApiUrl}/token-transactions`, {
        params: {
          mint,
          page,
          limit,
          type
        },
        headers: {
          'Authorization': `Bearer ${this.heliusApiKey}`
        }
      });

      const transactions = response.data.map(tx => ({
        signature: tx.signature,
        type: tx.type,
        amount: tx.amount,
        price: tx.price || 0,
        timestamp: new Date(tx.timestamp),
        from: tx.from,
        to: tx.to,
        fee: tx.fee || 0,
        status: tx.status || 'confirmed'
      }));

      return {
        transactions,
        pagination: {
          page,
          limit,
          total: transactions.length,
          pages: Math.ceil(transactions.length / limit)
        },
        lastUpdated: new Date()
      };

    } catch (error) {
      logger.error('Error fetching token transactions:', error);
      
      // Fallback to mock data if API fails
      return this.getMockTokenTransactions(mint, options);
    }
  }

  /**
   * Get token price history
   * @param {string} mint - Token mint address
   * @param {string} period - Time period ('1h', '24h', '7d', '30d')
   * @returns {Promise<Object>} Price history data
   */
  async getTokenPriceHistory(mint, period = '24h') {
    try {
      logger.info('Fetching token price history:', { mint, period });

      // Use Helius API to get price history
      const response = await axios.get(`${this.dasApiUrl}/token-price-history`, {
        params: {
          mint,
          period
        },
        headers: {
          'Authorization': `Bearer ${this.heliusApiKey}`
        }
      });

      const priceHistory = response.data.map(point => ({
        timestamp: new Date(point.timestamp),
        price: point.price,
        volume: point.volume || 0,
        marketCap: point.marketCap || 0
      }));

      return {
        period,
        prices: priceHistory,
        lastUpdated: new Date()
      };

    } catch (error) {
      logger.error('Error fetching token price history:', error);
      
      // Fallback to mock data if API fails
      return this.getMockPriceHistory(mint, period);
    }
  }

  /**
   * Get token statistics
   * @param {string} mint - Token mint address
   * @returns {Promise<Object>} Token statistics
   */
  async getTokenStats(mint) {
    try {
      logger.info('Fetching token stats:', { mint });

      // Get multiple data points in parallel
      const [supply, holders, transactions, priceHistory] = await Promise.all([
        this.getTokenSupply(mint),
        this.getTokenHolders(mint, { limit: 1 }),
        this.getTokenTransactions(mint, { limit: 1 }),
        this.getTokenPriceHistory(mint, '24h')
      ]);

      const stats = {
        supply,
        holders: holders.holders.length,
        transactions: transactions.transactions.length,
        volume24h: priceHistory.prices.reduce((sum, point) => sum + point.volume, 0),
        price: priceHistory.prices[priceHistory.prices.length - 1]?.price || 0,
        marketCap: supply * (priceHistory.prices[priceHistory.prices.length - 1]?.price || 0),
        priceChange24h: this.calculatePriceChange(priceHistory.prices),
        lastUpdated: new Date()
      };

      return stats;

    } catch (error) {
      logger.error('Error fetching token stats:', error);
      throw new Error(`Failed to get token stats: ${error.message}`);
    }
  }

  /**
   * Calculate price change percentage
   * @param {Array} prices - Price history array
   * @returns {number} Price change percentage
   */
  calculatePriceChange(prices) {
    if (prices.length < 2) return 0;
    
    const firstPrice = prices[0].price;
    const lastPrice = prices[prices.length - 1].price;
    
    return ((lastPrice - firstPrice) / firstPrice) * 100;
  }

  /**
   * Get mock token holders (fallback)
   * @param {string} mint - Token mint address
   * @param {Object} options - Query options
   * @returns {Object} Mock token holders data
   */
  getMockTokenHolders(mint, options = {}) {
    const { page = 1, limit = 20 } = options;
    
    const mockHolders = [
      {
        address: '11111111111111111111111111111111',
        balance: 1000000,
        percentage: 50.0,
        tokenAccount: '11111111111111111111111111111111',
        lastUpdated: new Date()
      },
      {
        address: '22222222222222222222222222222222',
        balance: 500000,
        percentage: 25.0,
        tokenAccount: '22222222222222222222222222222222',
        lastUpdated: new Date()
      },
      {
        address: '33333333333333333333333333333333',
        balance: 250000,
        percentage: 12.5,
        tokenAccount: '33333333333333333333333333333333',
        lastUpdated: new Date()
      }
    ];

    return {
      holders: mockHolders.slice((page - 1) * limit, page * limit),
      pagination: {
        page,
        limit,
        total: mockHolders.length,
        pages: Math.ceil(mockHolders.length / limit)
      },
      totalSupply: 2000000,
      lastUpdated: new Date()
    };
  }

  /**
   * Get mock token transactions (fallback)
   * @param {string} mint - Token mint address
   * @param {Object} options - Query options
   * @returns {Object} Mock token transactions data
   */
  getMockTokenTransactions(mint, options = {}) {
    const { page = 1, limit = 20 } = options;
    
    const mockTransactions = [
      {
        signature: '1111111111111111111111111111111111111111111111111111111111111111',
        type: 'swap',
        amount: 1000,
        price: 0.001,
        timestamp: new Date(),
        from: '11111111111111111111111111111111',
        to: '22222222222222222222222222222222',
        fee: 0.003,
        status: 'confirmed'
      },
      {
        signature: '2222222222222222222222222222222222222222222222222222222222222222',
        type: 'transfer',
        amount: 500,
        price: 0.001,
        timestamp: new Date(Date.now() - 3600000),
        from: '22222222222222222222222222222222',
        to: '33333333333333333333333333333333',
        fee: 0.000005,
        status: 'confirmed'
      }
    ];

    return {
      transactions: mockTransactions.slice((page - 1) * limit, page * limit),
      pagination: {
        page,
        limit,
        total: mockTransactions.length,
        pages: Math.ceil(mockTransactions.length / limit)
      },
      lastUpdated: new Date()
    };
  }

  /**
   * Get mock price history (fallback)
   * @param {string} mint - Token mint address
   * @param {string} period - Time period
   * @returns {Object} Mock price history data
   */
  getMockPriceHistory(mint, period = '24h') {
    const now = Date.now();
    const periodMs = this.getPeriodMs(period);
    const points = 24; // 24 data points
    
    const prices = [];
    for (let i = 0; i < points; i++) {
      const timestamp = now - (periodMs / points) * i;
      const price = 0.001 + (Math.random() - 0.5) * 0.0002; // Random price around 0.001
      
      prices.push({
        timestamp: new Date(timestamp),
        price,
        volume: Math.random() * 1000,
        marketCap: 2000000 * price
      });
    }

    return {
      period,
      prices: prices.reverse(), // Oldest first
      lastUpdated: new Date()
    };
  }

  /**
   * Get period in milliseconds
   * @param {string} period - Time period
   * @returns {number} Period in milliseconds
   */
  getPeriodMs(period) {
    const periods = {
      '1h': 60 * 60 * 1000,
      '24h': 24 * 60 * 60 * 1000,
      '7d': 7 * 24 * 60 * 60 * 1000,
      '30d': 30 * 24 * 60 * 60 * 1000
    };
    
    return periods[period] || periods['24h'];
  }
}

export default new TokenHolderService();



