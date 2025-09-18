import React from 'react'
import { motion } from 'framer-motion'
import { 
  Coins, 
  TrendingUp, 
  Users,
  DollarSign,
  Star,
  Zap
} from 'lucide-react'

export const ProfileStats = ({ profile }) => {
  const formatNumber = (value) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(1)}K`
    }
    return value.toLocaleString()
  }

  const stats = [
    {
      label: 'Total Projects',
      value: profile.stats?.totalProjects || 0,
      icon: Coins,
      color: 'from-pink-500 to-pink-600'
    },
    {
      label: 'Total Volume',
      value: `$${formatNumber(profile.stats?.totalVolume || 0)}`,
      icon: TrendingUp,
      color: 'from-blue-500 to-blue-600'
    },
    {
      label: 'Total Rewards',
      value: `${(profile.stats?.totalRewards || 0).toFixed(2)} SOL`,
      icon: DollarSign,
      color: 'from-green-500 to-green-600'
    },
    {
      label: 'Followers',
      value: formatNumber(profile.stats?.followers || 0),
      icon: Users,
      color: 'from-purple-500 to-purple-600'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8"
    >
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div
            key={stat.label}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            </div>
            
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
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







