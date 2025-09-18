# Meteora Launchpad Backend

A comprehensive Solana launchpad backend that integrates DLMM pools, compressed NFTs, user profiles, and Telegram notifications.

## Features

- 🚀 **Token Launch**: Deploy SPL tokens with instant DLMM pool creation
- 🖼️ **Compressed NFTs**: Auto-mint cNFTs using Metaplex Bubblegum
- 👤 **User Profiles**: Pump.fun-style profiles with Telegram integration
- 💸 **Creator Rewards**: 1% platform fee with bonding mechanism
- 🤖 **Telegram Bot**: Automatic NFT delivery and notifications
- ⚡ **Real-time**: Webhook-based event processing

## Architecture

```
src/
├── models/           # Database models
├── routes/           # API endpoints
├── services/         # Business logic
├── utils/            # Utility functions
├── middleware/       # Express middleware
└── index.js          # Main server file
```

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

3. **Database Setup**
   ```bash
   # Start MongoDB
   mongod
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```

## Environment Variables

### Required
- `SOLANA_RPC_URL`: Solana RPC endpoint
- `PRIVATE_KEY`: Platform wallet private key
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: JWT signing secret

### Optional
- `TELEGRAM_BOT_TOKEN`: Telegram bot token
- `HELIUS_API_KEY`: Helius API key for webhooks
- `BUNDLR_PRIVATE_KEY`: Bundlr private key for uploads

## API Endpoints

### Authentication
- `POST /api/auth/wallet` - Authenticate with wallet signature
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/refresh` - Refresh JWT token

### Profiles
- `GET /api/profiles/wallet/:wallet` - Get profile by wallet
- `POST /api/profiles/profile` - Create/update profile
- `GET /api/profiles/creators/top` - Get top creators

### Launch
- `POST /api/launch/launch` - Launch new project
- `GET /api/launch/projects/active` - Get active projects
- `GET /api/launch/project/:id` - Get project details

### NFTs
- `GET /api/nfts/owner/:owner` - Get user's NFTs
- `GET /api/nfts/project/:projectId` - Get project's NFTs
- `GET /api/nfts/mint/:mint` - Get NFT by mint address

### Rewards
- `GET /api/rewards/vault/:creatorId` - Get creator's rewards vault
- `POST /api/rewards/vault/:vaultId/bond` - Bond rewards vault
- `POST /api/rewards/vault/:vaultId/claim` - Claim rewards

### Tokens
- `GET /api/tokens/info/:mint` - Get token info
- `GET /api/tokens/pool/:address` - Get pool info
- `POST /api/tokens/swap/calculate` - Calculate swap amounts

## Services

### CNFT Service
Handles compressed NFT creation and management using Metaplex Bubblegum.

### Telegram Bot Service
Manages Telegram bot for NFT delivery and notifications.

### Eligibility Watcher
Monitors token balances and auto-mints NFTs for eligible holders.

### Webhook Handlers
Processes events from Helius and DAS APIs.

## Database Models

### Profile
User profiles with wallet, Telegram, and social links.

### Project
Token projects with DLMM pool and NFT collection info.

### NFT
Compressed NFTs with metadata and eligibility status.

### RewardsVault
Creator rewards vault with bonding and claiming logic.

## Development

### Running Tests
```bash
npm test
```

### Linting
```bash
npm run lint
```

### Building
```bash
npm run build
```

## Production Deployment

1. **Environment Setup**
   - Set `NODE_ENV=production`
   - Configure production database
   - Set up SSL certificates

2. **Database Migration**
   - Run database migrations
   - Set up indexes

3. **Webhook Configuration**
   - Configure Helius webhooks
   - Set up DAS webhooks
   - Configure Telegram webhook

4. **Monitoring**
   - Set up logging
   - Configure health checks
   - Set up alerts

## Security

- JWT-based authentication
- Rate limiting on sensitive endpoints
- Input validation and sanitization
- CORS configuration
- Helmet security headers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

MIT License - see LICENSE file for details.







