# Installation Guide

## Prerequisites

- Node.js 18+ 
- MongoDB 5.0+
- Solana CLI tools
- Git

## Quick Setup

1. **Clone and Install**
   ```bash
   git clone <your-repo>
   cd meteora-launchpad-backend
   npm install
   ```

2. **Environment Configuration**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

3. **Database Setup**
   ```bash
   # Start MongoDB
   mongod
   
   # Create database
   mongo
   use meteora-launchpad
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```

## Environment Variables

### Required Variables
```env
# Server
PORT=3000
NODE_ENV=development

# Solana
SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
PRIVATE_KEY=[your-wallet-private-key-array]

# Database
MONGODB_URI=mongodb://localhost:27017/meteora-launchpad

# Security
JWT_SECRET=your-super-secret-jwt-key
```

### Optional Variables
```env
# Telegram Bot
TELEGRAM_BOT_TOKEN=your-telegram-bot-token
TELEGRAM_WEBHOOK_URL=https://yourdomain.com/api/telegram/webhook

# Helius API
HELIUS_API_KEY=your-helius-api-key
HELIUS_WEBHOOK_ID=your-webhook-id

# Metaplex
BUNDLR_PRIVATE_KEY=your-bundlr-private-key

# Platform Settings
PLATFORM_FEE_PERCENTAGE=1
LAUNCH_FEE_SOL=0.2
GRADUATION_MCAP=50000
MIN_TOKEN_HOLDING=1
```

## Production Deployment

### 1. Environment Setup
```bash
export NODE_ENV=production
export MONGODB_URI=mongodb://your-production-db
export SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
```

### 2. Database Indexes
```javascript
// Run in MongoDB shell
db.profiles.createIndex({ "wallet": 1 })
db.profiles.createIndex({ "telegramHandle": 1 })
db.projects.createIndex({ "tokenMint": 1 })
db.projects.createIndex({ "dlmmPool.poolAddress": 1 })
db.nfts.createIndex({ "mint": 1 })
db.nfts.createIndex({ "owner": 1 })
```

### 3. Webhook Configuration

#### Helius Webhook
- URL: `https://yourdomain.com/api/webhooks/helius`
- Events: TRANSFER, SWAP, NFT_MINT, TOKEN_MINT

#### DAS Webhook  
- URL: `https://yourdomain.com/api/webhooks/das`
- Events: NFT_MINT, NFT_TRANSFER

#### Telegram Webhook
- URL: `https://yourdomain.com/api/telegram/webhook`

### 4. SSL Certificate
```bash
# Using Let's Encrypt
certbot --nginx -d yourdomain.com
```

### 5. Process Management
```bash
# Using PM2
npm install -g pm2
pm2 start src/index.js --name meteora-backend
pm2 save
pm2 startup
```

## API Testing

### Health Check
```bash
curl http://localhost:3000/health
```

### Launch Project
```bash
curl -X POST http://localhost:3000/api/launch/launch \
  -H "Content-Type: application/json" \
  -d '{
    "tokenMetadata": {
      "name": "Test Token",
      "symbol": "TEST",
      "description": "A test token",
      "image": "https://example.com/image.png"
    },
    "supply": {
      "total": 500
    },
    "nftCollection": {
      "nftType": "single_image",
      "collectionMetadata": {
        "name": "Test Collection",
        "symbol": "TESTNFT",
        "description": "A test collection",
        "image": "https://example.com/collection.png"
      }
    },
    "creatorWallet": "your-wallet-address"
  }'
```

## Monitoring

### Logs
```bash
# View logs
pm2 logs meteora-backend

# View error logs
tail -f logs/error.log
```

### Health Monitoring
- Endpoint: `/health`
- Database connection status
- Service initialization status

### Metrics
- Request count and response times
- Database query performance
- Error rates and types

## Troubleshooting

### Common Issues

1. **MongoDB Connection Failed**
   - Check MongoDB is running
   - Verify connection string
   - Check network connectivity

2. **Solana RPC Errors**
   - Verify RPC URL is accessible
   - Check rate limits
   - Use backup RPC endpoints

3. **Telegram Bot Not Working**
   - Verify bot token
   - Check webhook URL
   - Ensure HTTPS is enabled

4. **NFT Minting Fails**
   - Check Metaplex configuration
   - Verify Bundlr setup
   - Check wallet balance

### Debug Mode
```bash
NODE_ENV=development LOG_LEVEL=debug npm run dev
```

## Security Checklist

- [ ] Environment variables secured
- [ ] JWT secret is strong
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Input validation in place
- [ ] Error handling implemented
- [ ] Logging configured
- [ ] SSL certificate installed
- [ ] Database access restricted
- [ ] API endpoints protected

## Performance Optimization

1. **Database**
   - Add appropriate indexes
   - Use connection pooling
   - Monitor query performance

2. **Caching**
   - Implement Redis for session storage
   - Cache frequently accessed data
   - Use CDN for static assets

3. **Rate Limiting**
   - Configure appropriate limits
   - Implement backoff strategies
   - Monitor usage patterns

## Support

For issues and questions:
- Check logs first
- Review configuration
- Test with minimal setup
- Contact support team







