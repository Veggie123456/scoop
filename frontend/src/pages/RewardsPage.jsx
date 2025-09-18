import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { motion } from 'framer-motion'
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Zap,
  CheckCircle,
  AlertCircle,
  ExternalLink
} from 'lucide-react'
import { RewardsHeader } from '../components/rewards/RewardsHeader'
import { RewardsStats } from '../components/rewards/RewardsStats'
import { RewardsVault } from '../components/rewards/RewardsVault'
import { TopEarners } from '../components/rewards/TopEarners'

export const RewardsPage = () => {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="text-center">
          <DollarSign className="w-16 h-16 text-pink-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Connect Your Wallet
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Please connect your wallet to view your rewards
          </p>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Use the wallet connect button in the header
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <RewardsHeader />

        {/* Stats */}
        <RewardsStats />

        {/* Vault Management */}
        <RewardsVault />

        {/* Top Earners */}
        <TopEarners />
      </div>
    </div>
  )
}







