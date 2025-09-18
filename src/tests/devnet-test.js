import { Connection, Keypair, PublicKey, LAMPORTS_PER_SOL } from '@solana/web3.js';
import { createMint, createAssociatedTokenAccount, mintTo, getAssociatedTokenAddress } from '@solana/spl-token';
import { logger } from '../utils/logger.js';
import meteoraService from '../services/meteoraService.js';
import metadataService from '../services/metadataService.js';
import tokenHolderService from '../services/tokenHolderService.js';
import Project from '../models/Project.js';
import Profile from '../models/Profile.js';

// Devnet configuration
const DEVNET_RPC = 'https://api.devnet.solana.com';
const connection = new Connection(DEVNET_RPC, 'confirmed');

// Test wallets
const testWallets = {
  creator: Keypair.generate(),
  user1: Keypair.generate(),
  user2: Keypair.generate(),
  platform: Keypair.generate()
};

// Test data
const testTokenMetadata = {
  name: 'Test Token',
  symbol: 'TEST',
  description: 'A test token for devnet testing',
  image: 'https://via.placeholder.com/512x512.png?text=Test+Token',
  website: 'https://test.com',
  twitter: 'https://twitter.com/test',
  decimals: 9
};

const testCollectionMetadata = {
  name: 'Test Collection',
  symbol: 'TST',
  description: 'A test NFT collection for devnet testing',
  image: 'https://via.placeholder.com/512x512.png?text=Test+Collection',
  totalSupply: 1000
};

export class DevnetTester {
  constructor() {
    this.connection = connection;
    this.testResults = [];
  }

  /**
   * Run all devnet tests
   */
  async runAllTests() {
    logger.info('Starting devnet tests...');
    
    try {
      // Setup test environment
      await this.setupTestEnvironment();
      
      // Run individual tests
      await this.testTokenCreation();
      await this.testMetadataUpload();
      await this.testDLMMPoolCreation();
      await this.testTokenHolderTracking();
      await this.testProjectLaunch();
      await this.testTokenStats();
      await this.testSwapCalculations();
      
      // Print results
      this.printTestResults();
      
    } catch (error) {
      logger.error('Test suite failed:', error);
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
   * Test token creation
   */
  async testTokenCreation() {
    logger.info('Testing token creation...');
    
    try {
      const mint = await createMint(
        this.connection,
        testWallets.creator,
        testWallets.creator.publicKey,
        null,
        9
      );
      
      // Verify mint exists
      const mintInfo = await this.connection.getAccountInfo(mint);
      if (!mintInfo) {
        throw new Error('Token mint not found');
      }
      
      this.addTestResult('Token Creation', true, `Token created: ${mint.toString()}`);
      
    } catch (error) {
      this.addTestResult('Token Creation', false, error.message);
    }
  }

  /**
   * Test metadata upload
   */
  async testMetadataUpload() {
    logger.info('Testing metadata upload...');
    
    try {
      // Test token metadata upload
      const tokenUri = await metadataService.uploadTokenMetadata(testTokenMetadata, 'ipfs');
      if (!tokenUri) {
        throw new Error('Token metadata upload failed');
      }
      
      // Test collection metadata upload
      const collectionUri = await metadataService.uploadCollectionMetadata(testCollectionMetadata, 'ipfs');
      if (!collectionUri) {
        throw new Error('Collection metadata upload failed');
      }
      
      this.addTestResult('Metadata Upload', true, `Token URI: ${tokenUri}, Collection URI: ${collectionUri}`);
      
    } catch (error) {
      this.addTestResult('Metadata Upload', false, error.message);
    }
  }

  /**
   * Test DLMM pool creation
   */
  async testDLMMPoolCreation() {
    logger.info('Testing DLMM pool creation...');
    
    try {
      // Create a test token
      const testToken = await createMint(
        this.connection,
        testWallets.creator,
        testWallets.creator.publicKey,
        null,
        9
      );
      
      // Create DLMM pool
      const poolInfo = await meteoraService.createDLMMPool(
        testToken,
        new PublicKey('EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'), // USDC
        25, // binStep
        1000000, // initial liquidity
        testWallets.creator.publicKey
      );
      
      if (!poolInfo.poolAddress) {
        throw new Error('Pool creation failed');
      }
      
      this.addTestResult('DLMM Pool Creation', true, `Pool created: ${poolInfo.poolAddress}`);
      
    } catch (error) {
      this.addTestResult('DLMM Pool Creation', false, error.message);
    }
  }

  /**
   * Test token holder tracking
   */
  async testTokenHolderTracking() {
    logger.info('Testing token holder tracking...');
    
    try {
      // Create a test token
      const testToken = await createMint(
        this.connection,
        testWallets.creator,
        testWallets.creator.publicKey,
        null,
        9
      );
      
      // Create token accounts for users
      const user1Account = await createAssociatedTokenAccount(
        this.connection,
        testWallets.creator,
        testToken,
        testWallets.user1.publicKey
      );
      
      const user2Account = await createAssociatedTokenAccount(
        this.connection,
        testWallets.creator,
        testToken,
        testWallets.user2.publicKey
      );
      
      // Mint tokens to users
      await mintTo(
        this.connection,
        testWallets.creator,
        testToken,
        user1Account,
        testWallets.creator,
        1000000 // 1M tokens
      );
      
      await mintTo(
        this.connection,
        testWallets.creator,
        testToken,
        user2Account,
        testWallets.creator,
        500000 // 500K tokens
      );
      
      // Test holder tracking
      const holdersData = await tokenHolderService.getTokenHolders(testToken.toString());
      
      if (holdersData.holders.length === 0) {
        throw new Error('No holders found');
      }
      
      this.addTestResult('Token Holder Tracking', true, `Found ${holdersData.holders.length} holders`);
      
    } catch (error) {
      this.addTestResult('Token Holder Tracking', false, error.message);
    }
  }

  /**
   * Test project launch
   */
  async testProjectLaunch() {
    logger.info('Testing project launch...');
    
    try {
      // Create test creator profile
      const creator = new Profile({
        wallet: testWallets.creator.publicKey.toString(),
        displayName: 'Test Creator',
        settings: {
          showHoldings: true,
          dmOptIn: true
        }
      });
      await creator.save();
      
      // Create test project
      const project = new Project({
        creator: creator._id,
        tokenMint: 'test_mint_address',
        tokenMetadata: testTokenMetadata,
        supply: {
          total: 1000,
          circulating: 0
        },
        dlmmPool: {
          poolAddress: 'test_pool_address',
          baseToken: 'test_mint_address',
          quoteToken: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
          binStep: 25,
          activeId: 0,
          liquidity: 1000000
        },
        nftCollection: {
          collectionMint: 'test_collection_mint',
          collectionMetadata: testCollectionMetadata,
          nftType: 'single_image',
          totalSupply: 1000,
          minted: 0
        },
        pricing: {
          launchPrice: 0.001,
          currentPrice: 0.001,
          marketCap: 0
        },
        fees: {
          launchFee: 0.2,
          platformFee: 1,
          totalFeesCollected: 0
        },
        status: 'draft',
        metadata: {}
      });
      
      await project.save();
      
      // Test project launch
      await project.launch();
      
      if (project.status !== 'launched') {
        throw new Error('Project launch failed');
      }
      
      this.addTestResult('Project Launch', true, `Project launched: ${project._id}`);
      
    } catch (error) {
      this.addTestResult('Project Launch', false, error.message);
    }
  }

  /**
   * Test token stats
   */
  async testTokenStats() {
    logger.info('Testing token stats...');
    
    try {
      // Create a test token
      const testToken = await createMint(
        this.connection,
        testWallets.creator,
        testWallets.creator.publicKey,
        null,
        9
      );
      
      // Test token stats
      const stats = await tokenHolderService.getTokenStats(testToken.toString());
      
      if (!stats) {
        throw new Error('Token stats not found');
      }
      
      this.addTestResult('Token Stats', true, `Stats retrieved: ${JSON.stringify(stats)}`);
      
    } catch (error) {
      this.addTestResult('Token Stats', false, error.message);
    }
  }

  /**
   * Test swap calculations
   */
  async testSwapCalculations() {
    logger.info('Testing swap calculations...');
    
    try {
      // Create a test pool
      const testToken = await createMint(
        this.connection,
        testWallets.creator,
        testWallets.creator.publicKey,
        null,
        9
      );
      
      const poolInfo = await meteoraService.createDLMMPool(
        testToken,
        new PublicKey('EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'),
        25,
        1000000,
        testWallets.creator.publicKey
      );
      
      // Test buy calculation
      const buyCalculation = await meteoraService.calculateSwapAmount(
        poolInfo.poolAddress.toString(),
        1000, // 1000 USDC
        true // buy
      );
      
      if (!buyCalculation.outputAmount) {
        throw new Error('Buy calculation failed');
      }
      
      // Test sell calculation
      const sellCalculation = await meteoraService.calculateSwapAmount(
        poolInfo.poolAddress.toString(),
        1000, // 1000 tokens
        false // sell
      );
      
      if (!sellCalculation.outputAmount) {
        throw new Error('Sell calculation failed');
      }
      
      this.addTestResult('Swap Calculations', true, `Buy: ${buyCalculation.outputAmount}, Sell: ${sellCalculation.outputAmount}`);
      
    } catch (error) {
      this.addTestResult('Swap Calculations', false, error.message);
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
    logger.info('\n=== DEVNET TEST RESULTS ===');
    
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
  const tester = new DevnetTester();
  tester.runAllTests().catch(console.error);
}

export default DevnetTester;


