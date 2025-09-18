#!/usr/bin/env node

import { spawn } from 'child_process';
import { logger } from '../utils/logger.js';
import DevnetTester from './devnet-test.js';
import LaunchTester from './launch-test.js';

class TestRunner {
  constructor() {
    this.testResults = [];
    this.startTime = Date.now();
  }

  /**
   * Run all tests
   */
  async runAllTests() {
    logger.info('🚀 Starting comprehensive test suite...');
    
    try {
      // Check if server is running
      await this.checkServerRunning();
      
      // Run devnet tests
      await this.runDevnetTests();
      
      // Run launch tests
      await this.runLaunchTests();
      
      // Print final results
      this.printFinalResults();
      
    } catch (error) {
      logger.error('Test suite failed:', error);
      process.exit(1);
    }
  }

  /**
   * Check if server is running
   */
  async checkServerRunning() {
    logger.info('Checking if server is running...');
    
    try {
      const response = await fetch('http://localhost:3000/health');
      if (response.ok) {
        logger.info('✅ Server is running');
        return true;
      } else {
        throw new Error('Server health check failed');
      }
    } catch (error) {
      logger.error('❌ Server is not running. Please start the server first:');
      logger.error('   npm run dev');
      throw error;
    }
  }

  /**
   * Run devnet tests
   */
  async runDevnetTests() {
    logger.info('\n🧪 Running devnet tests...');
    
    try {
      const devnetTester = new DevnetTester();
      await devnetTester.runAllTests();
      
      this.addTestResult('Devnet Tests', true, 'All devnet tests completed');
      
    } catch (error) {
      this.addTestResult('Devnet Tests', false, error.message);
    }
  }

  /**
   * Run launch tests
   */
  async runLaunchTests() {
    logger.info('\n🚀 Running launch tests...');
    
    try {
      const launchTester = new LaunchTester();
      await launchTester.runLaunchTests();
      
      this.addTestResult('Launch Tests', true, 'All launch tests completed');
      
    } catch (error) {
      this.addTestResult('Launch Tests', false, error.message);
    }
  }

  /**
   * Add test result
   */
  addTestResult(testSuite, passed, message) {
    this.testResults.push({
      testSuite,
      passed,
      message,
      timestamp: new Date()
    });
  }

  /**
   * Print final results
   */
  printFinalResults() {
    const endTime = Date.now();
    const duration = (endTime - this.startTime) / 1000;
    
    logger.info('\n' + '='.repeat(50));
    logger.info('🎯 FINAL TEST RESULTS');
    logger.info('='.repeat(50));
    
    let passed = 0;
    let failed = 0;
    
    this.testResults.forEach(result => {
      const status = result.passed ? '✅ PASS' : '❌ FAIL';
      logger.info(`${status} ${result.testSuite}: ${result.message}`);
      
      if (result.passed) {
        passed++;
      } else {
        failed++;
      }
    });
    
    logger.info('\n' + '-'.repeat(50));
    logger.info(`Total Test Suites: ${this.testResults.length}`);
    logger.info(`Passed: ${passed}`);
    logger.info(`Failed: ${failed}`);
    logger.info(`Success Rate: ${((passed / this.testResults.length) * 100).toFixed(1)}%`);
    logger.info(`Duration: ${duration.toFixed(2)}s`);
    logger.info('-'.repeat(50));
    
    if (failed > 0) {
      logger.error('\n❌ Some test suites failed. Check the logs above for details.');
      process.exit(1);
    } else {
      logger.info('\n🎉 All test suites passed! The backend is working correctly.');
      process.exit(0);
    }
  }
}

// Run tests if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  const runner = new TestRunner();
  runner.runAllTests().catch(console.error);
}

export default TestRunner;


