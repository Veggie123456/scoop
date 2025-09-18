# Backend Testing Guide

This directory contains comprehensive tests for the Meteora Launchpad backend, including devnet testing and launch functionality validation.

## Test Structure

### Test Files

- `devnet-test.js` - Core functionality tests on Solana devnet
- `launch-test.js` - End-to-end launch process tests
- `run-tests.js` - Test runner that executes all tests
- `README.md` - This documentation

### Test Categories

1. **Environment Setup**
   - Wallet funding via airdrop
   - Connection validation
   - Configuration verification

2. **Token Operations**
   - SPL token creation
   - Metadata upload to IPFS/Arweave
   - Token account management
   - Token supply tracking

3. **DLMM Pool Operations**
   - Pool creation via Meteora
   - Pool information retrieval
   - Swap calculations
   - Liquidity management

4. **Project Launch**
   - Project creation and validation
   - Token and NFT collection setup
   - Pool initialization
   - Launch process execution

5. **Token Holder Tracking**
   - Holder data retrieval via DAS API
   - Transaction history tracking
   - Price history monitoring
   - Statistics calculation

6. **API Endpoints**
   - Token information endpoints
   - Pool data endpoints
   - Project management endpoints
   - Statistics and analytics endpoints

## Running Tests

### Prerequisites

1. **Start the backend server:**
   ```bash
   npm run dev
   ```

2. **Ensure environment variables are set:**
   - `SOLANA_RPC_URL` (should point to devnet)
   - `HELIUS_API_KEY` (for DAS API access)
   - `BUNDLR_PRIVATE_KEY` (for metadata upload)
   - `MONGODB_URI` (for database)

3. **Install dependencies:**
   ```bash
   npm install
   ```

### Test Commands

#### Run All Tests
```bash
npm run test:all
```

#### Run Individual Test Suites
```bash
# Devnet functionality tests
npm run test:devnet

# Launch process tests
npm run test:launch

# Watch mode for devnet tests
npm run test:devnet:watch
```

#### Run Tests Directly
```bash
# Run devnet tests
node src/tests/devnet-test.js

# Run launch tests
node src/tests/launch-test.js

# Run test runner
node src/tests/run-tests.js
```

## Test Configuration

### Devnet Configuration

The tests use Solana devnet for safe testing. Key configuration:

- **RPC URL:** `https://api.devnet.solana.com`
- **Launch Fee:** 0.1 SOL (lower than mainnet)
- **Graduation Threshold:** 10,000 market cap
- **Platform Fee:** 1%

### Test Wallets

Each test run creates fresh test wallets:
- `creator` - Project creator wallet
- `user1` - Test user wallet
- `user2` - Test user wallet
- `platform` - Platform wallet

### Test Data

Tests use predefined test data:
- Token metadata with placeholder images
- Collection metadata for NFTs
- Mock social links and descriptions
- Standard token parameters (9 decimals, 1000 total supply)

## Test Results

### Success Indicators

- ✅ All test operations complete without errors
- ✅ API endpoints return expected data
- ✅ Blockchain operations succeed
- ✅ Database operations complete
- ✅ Metadata uploads succeed

### Failure Indicators

- ❌ API calls fail or return errors
- ❌ Blockchain transactions fail
- ❌ Database operations fail
- ❌ Metadata uploads fail
- ❌ Validation errors occur

### Test Output

Tests provide detailed output including:
- Test execution status
- Error messages and stack traces
- Performance metrics
- Success/failure counts
- Overall test suite results

## Troubleshooting

### Common Issues

1. **Server Not Running**
   - Error: "Server is not running"
   - Solution: Start the backend server with `npm run dev`

2. **Insufficient SOL**
   - Error: "Insufficient funds"
   - Solution: Tests automatically airdrop SOL to test wallets

3. **API Key Missing**
   - Error: "API key not found"
   - Solution: Set `HELIUS_API_KEY` environment variable

4. **Database Connection**
   - Error: "Database connection failed"
   - Solution: Ensure MongoDB is running and `MONGODB_URI` is set

5. **RPC Connection**
   - Error: "RPC connection failed"
   - Solution: Check `SOLANA_RPC_URL` and network connectivity

### Debug Mode

Enable debug logging by setting:
```bash
export DEBUG=meteora-launchpad:*
```

### Test Isolation

Each test run is isolated:
- Fresh test wallets are generated
- No persistent state between runs
- Clean database state
- Independent test execution

## Continuous Integration

### GitHub Actions

Tests can be integrated into CI/CD pipelines:

```yaml
name: Backend Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run test:all
        env:
          SOLANA_RPC_URL: https://api.devnet.solana.com
          HELIUS_API_KEY: ${{ secrets.HELIUS_API_KEY }}
          MONGODB_URI: ${{ secrets.MONGODB_URI }}
```

### Pre-commit Hooks

Add test execution to pre-commit hooks:

```json
{
  "husky": {
    "hooks": {
      "pre-commit": "npm run test:devnet"
    }
  }
}
```

## Performance Testing

### Load Testing

For load testing, use tools like:
- Artillery
- K6
- Apache Bench

### Memory Testing

Monitor memory usage during tests:
```bash
node --inspect src/tests/run-tests.js
```

### Network Testing

Test with different network conditions:
- High latency
- Low bandwidth
- Intermittent connectivity

## Best Practices

1. **Test Isolation:** Each test should be independent
2. **Clean State:** Start with fresh state for each test
3. **Error Handling:** Test both success and failure scenarios
4. **Performance:** Monitor test execution time
5. **Documentation:** Keep test documentation updated
6. **Maintenance:** Regularly update tests for new features

## Contributing

When adding new tests:

1. Follow the existing test structure
2. Add appropriate error handling
3. Include both positive and negative test cases
4. Update this documentation
5. Ensure tests are deterministic
6. Add performance considerations

## Support

For test-related issues:
1. Check the troubleshooting section
2. Review test logs for specific errors
3. Verify environment configuration
4. Check network connectivity
5. Contact the development team


