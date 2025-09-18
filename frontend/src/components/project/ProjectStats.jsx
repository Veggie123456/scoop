import React from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  TrendingDown,
  Users, 
  Clock, 
  Coins,
  DollarSign,
  BarChart3,
  Zap
} from 'lucide-react'

export const ProjectStats = ({ project }) => {
  const formatNumber = (value) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`
    }
    return value.toLocaleString()
  }

  const formatPrice = (value) => {
    if (value >= 1) {
      return value.toFixed(2)
    } else if (value >= 0.01) {
      return value.toFixed(4)
    } else {
      return value.toFixed(6)
    }
  }

  const stats = [
    {
      label: 'Price',
      value: `$${formatPrice(project.pricing?.currentPrice || project.price || 0)}`,
      change: project.pricing?.change24h || project.change24h || 0,
      icon: DollarSign,
      color: 'from-green-500 to-green-600'
    },
    {
      label: 'Market Cap',
      value: `$${formatNumber(project.pricing?.marketCap || project.marketCap || 0)}`,
      change: null,
      icon: BarChart3,
      color: 'from-blue-500 to-blue-600'
    },
    {
      label: 'Volume 24h',
      value: `$${formatNumber(project.pricing?.volume24h || project.volume24h || 0)}`,
      change: null,
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600'
    },
    {
      label: 'Holders',
      value: formatNumber(project.stats?.holders || project.holders || 0),
      change: null,
      icon: Users,
      color: 'from-pink-500 to-pink-600'
    },
    {
      label: 'NFTs Minted',
      value: formatNumber(project.stats?.nftMints || 0),
      change: null,
      icon: Coins,
      color: 'from-yellow-500 to-yellow-600'
    },
    {
      label: 'Total Supply',
      value: formatNumber(project.supply?.total || 0),
      change: null,
      icon: Zap,
      color: 'from-mint-500 to-mint-600'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
    >
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div
            key={stat.label}
            className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
              {stat.change !== null && (
                <div className={`flex items-center text-sm font-medium ${
                  stat.change >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {stat.change >= 0 ? (
                    <TrendingUp className="w-3 h-3 mr-1" />
                  ) : (
                    <TrendingDown className="w-3 h-3 mr-1" />
                  )}
                  {Math.abs(stat.change).toFixed(1)}%
                </div>
              )}
            </div>
            
            <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {stat.value}
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {stat.label}
            </div>
          </div>
        )
      })}
    </motion.div>
  )
}







