import React from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  ExternalLink,
  TrendingUp,
  Coins
} from 'lucide-react'

export const ProjectHolders = ({ project }) => {
  // Mock holders data - would come from API
  const holders = [
    {
      address: '0x1234...5678',
      balance: 15000,
      percentage: 15.0,
      nfts: 3
    },
    {
      address: '0x9876...5432',
      balance: 12000,
      percentage: 12.0,
      nfts: 2
    },
    {
      address: '0xabcd...efgh',
      balance: 8000,
      percentage: 8.0,
      nfts: 1
    },
    {
      address: '0x5678...9abc',
      balance: 5000,
      percentage: 5.0,
      nfts: 1
    },
    {
      address: '0xdef0...1234',
      balance: 3000,
      percentage: 3.0,
      nfts: 0
    }
  ]

  const formatBalance = (balance) => {
    if (balance >= 1000) {
      return `${(balance / 1000).toFixed(1)}K`
    }
    return balance.toLocaleString()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Top Holders
        </h3>
        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
          <Users className="w-4 h-4" />
          <span>{project.stats?.holders || 0} total</span>
        </div>
      </div>

      <div className="space-y-3">
        {holders.map((holder, index) => (
          <motion.div
            key={holder.address}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-mint-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {index + 1}
              </div>
              
              <div>
                <div className="font-medium text-gray-900 dark:text-white text-sm">
                  {holder.address}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {holder.percentage}% of supply
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="font-semibold text-gray-900 dark:text-white text-sm">
                {formatBalance(holder.balance)} tokens
              </div>
              <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                <Coins className="w-3 h-3 mr-1" />
                {holder.nfts} NFTs
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View All Button */}
      <div className="mt-6 text-center">
        <button className="btn btn-outline btn-sm inline-flex items-center">
          View All Holders
          <ExternalLink className="w-4 h-4 ml-2" />
        </button>
      </div>

      {/* Stats */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {holders.reduce((sum, holder) => sum + holder.percentage, 0).toFixed(1)}%
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              Top 5 holders
            </div>
          </div>
          
          <div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {holders.reduce((sum, holder) => sum + holder.nfts, 0)}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              NFTs owned
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}







