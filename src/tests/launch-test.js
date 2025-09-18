import { Connection, Keypair, PublicKey, LAMPORTS_PER_SOL } from '@solana/web3.js';
import { createMint, createAssociatedTokenAccount, mintTo } from '@solana/spl-token';
import axios from 'axios';
import { logger } from '../utils/logger.js';

// Devnet configuration
const DEVNET_RPC = 'https://api.devnet.solana.com';
const connection = new Connection(DEVNET_RPC, 'confirmed');
const API_BASE_URL = 'http://localhost:3000/api';

// Test wallets
const testWallets = {
  creator: Keypair.generate(),
  user1: Keypair.generate(),
  user2: Keypair.generate()
};

export class LaunchTester {
  constructor() {
    this.connection = connection;
    this.testResults = [];
  }

  /**
   * Run launch tests
   */
  async runLaunchTests() {
    logger.info('Starting launch tests...');
    
    try {
      // Setup test environment
      await this.setupTestEnvironment();
      
      // Test project launch
      await this.testProjectLaunch();
      
      // Test token operations
      await this.testTokenOperations();
      
      // Test pool operations
      await this.testPoolOperations();
      
      // Print results
      this.printTestResults();
      
    } catch (error) {
      logger.error('Launch tests failed:', error);
      throw error;
    }
  }

  /**
   * Setup test environment
   */
  async setupTestEnvironment() {
    logger.info('Setting up test environment...');
    
    try {
      // Airdrop SOL to test wallets
      const airdropAmount = 2 * LAMPORTS_PER_SOL; // 2 SOL each
      
      for (const [name, wallet] of Object.entries(testWallets)) {
        const signature = await this.connection.requestAirdrop(wallet.publicKey, airdropAmount);
        await this.connection.confirmTransaction(signature);
        
        const balance = await this.connection.getBalance(wallet.publicKey);
        logger.info(`Airdropped ${balance / LAMPORTS_PER_SOL} SOL to ${name}: ${wallet.publicKey.toString()}`);
      }
      
      this.addTestResult('Environment Setup', true, 'Test wallets funded successfully');
      
    } catch (error) {
      this.addTestResult('Environment Setup', false, error.message);
      throw error;
    }
  }

  /**
   * Test project launch
   */
  async testProjectLaunch() {
    logger.info('Testing project launch...');
    
    try {
      const launchData = {
        tokenMetadata: {
          name: 'Test Launch Token',
          symbol: 'TLT',
          description: 'A test token for launch testing on devnet',
          image: 'https://via.placeholder.com/512x512.png?text=Test+Launch+Token',
          website: 'https://testlaunch.com',
          twitter: 'https://twitter.com/testlaunch'
        },
        supply: {
          total: 1000
        },
        nftCollection: {
          nftType: 'single_image',
          collectionMetadata: {
            name: 'Test Launch Collection',
            symbol: 'TLC',
            description: 'A test NFT collection for launch testing',
            image: 'https://via.placeholder.com/512x512.png?text=Test+Collection'
          }
        },
        metadata: {
          tags: ['test', 'devnet', 'launch'],
          website: 'https://testlaunch.com',
          twitter: 'https://twitter.com/testlaunch'
        },
        creatorWallet: testWallets.creator.publicKey.toString()
      };

      const response = await axios.post(`${API_BASE_URL}/launch/launch`, launchData);
      
      if (response.data.success) {
        this.addTestResult('Project Launch', true, `Project launched: ${response.data.data.project.id}`);
        this.launchedProject = response.data.data.project;
      } else {
        throw new Error('Launch failed: ' + response.data.error);
      }
      
    } catch (error) {
      this.addTestResult('Project Launch', false, error.message);
    }
  }

  /**
   * Test token operations
   */
  async testTokenOperations() {
    logger.info('Testing token operations...');
    
    try {
      if (!this.launchedProject) {
        throw new Error('No launched project found');
      }

      const tokenMint = this.launchedProject.tokenMint;
      
      // Test token info
      const tokenInfoResponse = await axios.get(`${API_BASE_URL}/tokens/info/${tokenMint}`);
      if (!tokenInfoResponse.data.success) {
        throw new Error('Failed to get token info');
      }
      
      // Test token stats
      const tokenStatsResponse = await axios.get(`${API_BASE_URL}/tokens/stats/${tokenMint}`);
      if (!tokenStatsResponse.data.success) {
        throw new Error('Failed to get token stats');
      }
      
      // Test token holders
      const tokenHoldersResponse = await axios.get(`${API_BASE_URL}/tokens/holders/${tokenMint}`);
      if (!tokenHoldersResponse.data.success) {
        throw new Error('Failed to get token holders');
      }
      
      // Test token transactions
      const tokenTransactionsResponse = await axios.get(`${API_BASE_URL}/tokens/transactions/${tokenMint}`);
      if (!tokenTransactionsResponse.data.success) {
        throw new Error('Failed to get token transactions');
      }
      
      // Test token price history
      const tokenPriceHistoryResponse = await axios.get(`${API_BASE_URL}/tokens/price-history/${tokenMint}`);
      if (!tokenPriceHistoryResponse.data.success) {
        throw new Error('Failed to get token price history');
      }
      
      this.addTestResult('Token Operations', true, 'All token operations successful');
      
    } catch (error) {
      this.addTestResult('Token Operations', false, error.message);
    }
  }

  /**
   * Test pool operations
   */
  async testPoolOperations() {
    logger.info('Testing pool operations...');
    
    try {
      if (!this.launchedProject) {
        throw new Error('No launched project found');
      }

      const poolAddress = this.launchedProject.dlmmPool.poolAddress;
      
      // Test pool info
      const poolInfoResponse = await axios.get(`${API_BASE_URL}/tokens/pool/${poolAddress}`);
      if (!poolInfoResponse.data.success) {
        throw new Error('Failed to get pool info');
      }
      
      // Test swap calculation
      const swapCalculationResponse = await axios.post(`${API_BASE_URL}/tokens/swap/calculate`, {
        poolAddress,
        inputAmount: 1000,
        isBuy: true
      });
      if (!swapCalculationResponse.data.success) {
        throw new Error('Failed to calculate swap');
      }
      
      this.addTestResult('Pool Operations', true, 'All pool operations successful');
      
    } catch (error) {
      this.addTestResult('Pool Operations', false, error.message);
    }
  }

  /**
   * Test project retrieval
   */
  async testProjectRetrieval() {
    logger.info('Testing project retrieval...');
    
    try {
      if (!this.launchedProject) {
        throw new Error('No launched project found');
      }

      const projectId = this.launchedProject.id;
      
      // Test project by ID
      const projectResponse = await axios.get(`${API_BASE_URL}/launch/project/${projectId}`);
      if (!projectResponse.data.success) {
        throw new Error('Failed to get project by ID');
      }
      
      // Test project by token mint
      const tokenMint = this.launchedProject.tokenMint;
      const projectByTokenResponse = await axios.get(`${API_BASE_URL}/launch/project/token/${tokenMint}`);
      if (!projectByTokenResponse.data.success) {
        throw new Error('Failed to get project by token mint');
      }
      
      // Test project by pool address
      const poolAddress = this.launchedProject.dlmmPool.poolAddress;
      const projectByPoolResponse = await axios.get(`${API_BASE_URL}/launch/project/pool/${poolAddress}`);
      if (!projectByPoolResponse.data.success) {
        throw new Error('Failed to get project by pool address');
      }
      
      this.addTestResult('Project Retrieval', true, 'All project retrieval operations successful');
      
    } catch (error) {
      this.addTestResult('Project Retrieval', false, error.message);
    }
  }

  /**
   * Test active projects
   */
  async testActiveProjects() {
    logger.info('Testing active projects...');
    
    try {
      // Test active projects
      const activeProjectsResponse = await axios.get(`${API_BASE_URL}/launch/projects/active`);
      if (!activeProjectsResponse.data.success) {
        throw new Error('Failed to get active projects');
      }
      
      // Test top projects
      const topProjectsResponse = await axios.get(`${API_BASE_URL}/launch/projects/top`);
      if (!topProjectsResponse.data.success) {
        throw new Error('Failed to get top projects');
      }
      
      this.addTestResult('Active Projects', true, 'All active projects operations successful');
      
    } catch (error) {
      this.addTestResult('Active Projects', false, error.message);
    }
  }

  /**
   * Add test result
   */
  addTestResult(testName, passed, message) {
    this.testResults.push({
      test: testName,
      passed,
      message,
      timestamp: new Date()
    });
  }

  /**
   * Print test results
   */
  printTestResults() {
    logger.info('\n=== LAUNCH TEST RESULTS ===');
    
    let passed = 0;
    let failed = 0;
    
    this.testResults.forEach(result => {
      const status = result.passed ? '✅ PASS' : '❌ FAIL';
      logger.info(`${status} ${result.test}: ${result.message}`);
      
      if (result.passed) {
        passed++;
      } else {
        failed++;
      }
    });
    
    logger.info(`\nTotal: ${this.testResults.length} tests`);
    logger.info(`Passed: ${passed}`);
    logger.info(`Failed: ${failed}`);
    logger.info(`Success Rate: ${((passed / this.testResults.length) * 100).toFixed(1)}%`);
    
    if (failed > 0) {
      logger.error('Some tests failed. Check the logs above for details.');
    } else {
      logger.info('All tests passed! 🎉');
    }
  }
}

// Run tests if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const tester = new LaunchTester();
  tester.runLaunchTests().catch(console.error);
}

export default LaunchTester;


