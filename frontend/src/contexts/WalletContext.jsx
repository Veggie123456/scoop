import React, { createContext, useContext, useEffect, useState } from 'react'
import { ConnectionProvider, WalletProvider as SolanaWalletProvider } from '@solana/wallet-adapter-react'
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base'
import { PhantomWalletAdapter, SolflareWalletAdapter, BackpackWalletAdapter } from '@solana/wallet-adapter-wallets'
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui'
import { clusterApiUrl } from '@solana/web3.js'
import { useAuth } from './AuthContext'

// Import wallet adapter CSS
import '@solana/wallet-adapter-react-ui/styles.css'

const WalletContext = createContext()

export const useWallet = () => {
  const context = useContext(WalletContext)
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider')
  }
  return context
}

export const WalletProvider = ({ children }) => {
  const { user, login, logout } = useAuth()
  const [isConnecting, setIsConnecting] = useState(false)
  const [connectionError, setConnectionError] = useState(null)

  // The network can be set to 'devnet', 'testnet', or 'mainnet-beta'
  const network = WalletAdapterNetwork.Mainnet
  const endpoint = clusterApiUrl(network)

  // You can also provide a custom RPC endpoint
  const wallets = [
    new PhantomWalletAdapter(),
    new SolflareWalletAdapter(),
    new BackpackWalletAdapter(),
  ]

  const connectWallet = async () => {
    try {
      setIsConnecting(true)
      setConnectionError(null)
      // Wallet connection is handled by the wallet adapter
    } catch (error) {
      console.error('Error connecting wallet:', error)
      setConnectionError(error.message)
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Error disconnecting wallet:', error)
    }
  }

  const value = {
    user,
    isConnecting,
    connectionError,
    connectWallet,
    disconnectWallet,
    login,
    logout
  }

  return (
    <ConnectionProvider endpoint={endpoint}>
      <SolanaWalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <WalletContext.Provider value={value}>
            {children}
          </WalletContext.Provider>
        </WalletModalProvider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  )
}







