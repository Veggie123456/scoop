# Meteora Launchpad Frontend

A modern, responsive frontend for the Meteora Launchpad platform - a Solana-based token launch platform with instant DLMM trading, auto-minted NFTs, and creator rewards.

## 🚀 Features

- **Instant Token Launches**: Deploy tokens with DLMM pools for immediate trading
- **Auto-Minted NFTs**: Compressed NFTs automatically minted to token holders
- **Creator Rewards**: Earn 1% platform fees from trading volume
- **Telegram Integration**: Automatic NFT delivery via Telegram DMs
- **Profile System**: Pump.fun-style creator and user profiles
- **Real-time Data**: Live price updates and trading statistics
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Dark Mode**: Built-in theme switching

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **TypeScript** - Type safety and better DX
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **React Query** - Server state management
- **React Router** - Client-side routing
- **Solana Wallet Adapter** - Wallet connection
- **Axios** - HTTP client for API calls

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/meteora-launchpad/frontend.git
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` with your configuration:
   ```env
   VITE_API_URL=http://localhost:3000/api
   VITE_SOLANA_NETWORK=mainnet-beta
   VITE_SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3001`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── home/           # Homepage components
│   ├── launch/         # Project launch flow
│   ├── project/        # Project detail components
│   ├── profile/        # Profile components
│   └── rewards/        # Rewards components
├── contexts/           # React contexts
│   ├── AuthContext.jsx # Authentication state
│   ├── ThemeContext.jsx # Theme management
│   └── WalletContext.jsx # Wallet connection
├── pages/              # Page components
│   ├── HomePage.jsx    # Landing page
│   ├── LaunchPage.jsx  # Project launch
│   ├── ProjectPage.jsx # Project details
│   ├── ProfilePage.jsx # User profiles
│   └── RewardsPage.jsx # Creator rewards
├── services/           # API and external services
│   └── api.js          # API client and endpoints
├── utils/              # Utility functions
└── App.jsx             # Main app component
```

## 🎨 Design System

The frontend uses a consistent design system based on the SCOOPfun design:

- **Colors**: Pink and mint green primary colors
- **Typography**: Inter and Poppins fonts
- **Components**: Reusable button, card, and form components
- **Animations**: Smooth transitions with Framer Motion
- **Responsive**: Mobile-first responsive design

## 🔌 API Integration

The frontend integrates with the Meteora Launchpad backend API:

- **Authentication**: Wallet-based authentication
- **Projects**: CRUD operations for token projects
- **NFTs**: NFT metadata and minting status
- **Profiles**: User and creator profile management
- **Rewards**: Creator rewards and vault management

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Set environment variables** in Vercel dashboard
3. **Deploy** - Vercel will automatically build and deploy

### Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to Netlify

### Docker

1. **Build the Docker image**
   ```bash
   docker build -t meteora-launchpad-frontend .
   ```

2. **Run the container**
   ```bash
   docker run -p 3001:3001 meteora-launchpad-frontend
   ```

## 🧪 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- Use functional components with hooks
- Follow React best practices
- Use TypeScript for type safety
- Write meaningful component and variable names
- Add comments for complex logic

### Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:3000/api` |
| `VITE_SOLANA_NETWORK` | Solana network | `mainnet-beta` |
| `VITE_SOLANA_RPC_URL` | Solana RPC endpoint | `https://api.mainnet-beta.solana.com` |

### Wallet Configuration

The app supports multiple Solana wallets:
- Phantom
- Solflare
- Backpack
- And more via wallet adapter

## 📱 Mobile Support

The frontend is fully responsive and optimized for mobile devices:
- Touch-friendly interface
- Mobile-optimized navigation
- Responsive grid layouts
- Mobile wallet connection

## 🌙 Dark Mode

Built-in dark mode support:
- Automatic system preference detection
- Manual theme switching
- Persistent theme selection
- Smooth theme transitions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.meteora-launchpad.com](https://docs.meteora-launchpad.com)
- **Discord**: [discord.gg/meteora-launchpad](https://discord.gg/meteora-launchpad)
- **Twitter**: [@meteora_launchpad](https://twitter.com/meteora_launchpad)
- **Email**: support@meteora-launchpad.com

## 🙏 Acknowledgments

- Solana Foundation for the blockchain infrastructure
- Metaplex for NFT standards and tools
- Meteora for DLMM technology
- The open-source community for amazing tools and libraries

