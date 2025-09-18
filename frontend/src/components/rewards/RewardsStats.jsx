import React from 'react'
import { motion } from 'framer-motion'
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Zap,
  CheckCircle
} from 'lucide-react'

export const RewardsStats = () => {
  // Mock data - would come from API
  const stats = [
    {
      label: 'Total Rewards Earned',
      value: '12.5 SOL',
      icon: DollarSign,
      color: 'from-green-500 to-green-600',
      change: '+15.2%'
    },
    {
      label: 'This Month',
      value: '3.2 SOL',
      icon: TrendingUp,
      color: 'from-blue-500 to-blue-600',
      change: '+8.7%'
    },
    {
      label: 'Active Projects',
      value: '3',
      icon: CheckCircle,
      color: 'from-purple-500 to-purple-600',
      change: '+1'
    },
    {
      label: 'Pending Rewards',
      value: '0.8 SOL',
      icon: Zap,
      color: 'from-yellow-500 to-yellow-600',
      change: 'Ready to claim'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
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
              <div className="text-right">
                <div className="text-sm font-medium text-green-600 dark:text-green-400">
                  {stat.change}
                </div>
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







