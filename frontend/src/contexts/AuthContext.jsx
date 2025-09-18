import React, { createContext, useContext, useEffect, useState } from 'react'
import { useWallet as useSolanaWallet } from '@solana/wallet-adapter-react'
import { apiService } from '../services/api'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const { publicKey, signMessage, connected } = useSolanaWallet()
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Check for existing session on mount
  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      verifyToken(token)
    }
  }, [])

  // Handle wallet connection changes
  useEffect(() => {
    if (connected && publicKey) {
      // Auto-login when wallet connects
      handleWalletConnect()
    } else if (!connected) {
      // Logout when wallet disconnects
      logout()
    }
  }, [connected, publicKey])

  const verifyToken = async (token) => {
    try {
      const response = await apiService.get('/auth/verify', {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      if (response.data.success) {
        setUser(response.data.data.profile)
        setIsAuthenticated(true)
      } else {
        localStorage.removeItem('auth_token')
      }
    } catch (error) {
      console.error('Token verification failed:', error)
      localStorage.removeItem('auth_token')
    }
  }

  const handleWalletConnect = async () => {
    if (!publicKey || !signMessage) return

    try {
      setIsLoading(true)
      
      // Create message to sign
      const message = `Sign this message to authenticate with Meteora Launchpad.\n\nWallet: ${publicKey.toString()}\nTimestamp: ${Date.now()}`
      
      // Sign the message
      const signature = await signMessage(new TextEncoder().encode(message))
      
      // Convert signature to base64
      const signatureBase64 = btoa(String.fromCharCode(...signature))
      
      // Authenticate with backend
      const response = await apiService.post('/auth/wallet', {
        wallet: publicKey.toString(),
        signature: signatureBase64,
        message: message
      })

      if (response.data.success) {
        const { token, profile } = response.data.data
        localStorage.setItem('auth_token', token)
        setUser(profile)
        setIsAuthenticated(true)
        toast.success('Wallet connected successfully!')
      }
    } catch (error) {
      console.error('Authentication failed:', error)
      toast.error('Failed to connect wallet')
    } finally {
      setIsLoading(false)
    }
  }

  const login = async () => {
    if (!publicKey) {
      toast.error('Please connect your wallet first')
      return
    }
    await handleWalletConnect()
  }

  const logout = () => {
    localStorage.removeItem('auth_token')
    setUser(null)
    setIsAuthenticated(false)
  }

  const updateProfile = (profileData) => {
    setUser(prev => ({ ...prev, ...profileData }))
  }

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    updateProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

