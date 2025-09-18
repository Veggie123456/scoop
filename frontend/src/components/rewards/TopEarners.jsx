import React from 'react'
import { motion } from 'framer-motion'
import { 
  Trophy, 
  Star, 
  TrendingUp,
  ExternalLink
} from 'lucide-react'

export const TopEarners = () => {
  // Mock data - would come from API
  const topEarners = [
    {
      rank: 1,
      name: 'ChessMaster',
      wallet: '0x1234...5678',
      totalRewards: 45.2,
      projects: 3,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
    },
    {
      rank: 2,
      name: 'SweetCreator',
      wallet: '0x9876...5432',
      totalRewards: 38.7,
      projects: 2,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
    },
    {
      rank: 3,
      name: 'CryptoBaker',
      wallet: '0xabcd...efgh',
      totalRewards: 32.1,
      projects: 4,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
    },
    {
      rank: 4,
      name: 'FilmMaker',
      wallet: '0x5678...9abc',
      totalRewards: 28.9,
      projects: 2,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face'
    },
    {
      rank: 5,
      name: 'TokenKing',
      wallet: '0xdef0...1234',
      totalRewards: 25.3,
      projects: 1,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face'
    }
  ]

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-5 h-5 text-yellow-500" />
      case 2:
        return <Star className="w-5 h-5 text-gray-400" />
      case 3:
        return <Star className="w-5 h-5 text-orange-500" />
      default:
        return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-gray-500">{rank}</span>
    }
  }

  const getRankColor = (rank) => {
    switch (rank) {
      case 1:
        return 'from-yellow-400 to-yellow-600'
      case 2:
        return 'from-gray-300 to-gray-500'
      case 3:
        return 'from-orange-400 to-orange-600'
      default:
        return 'from-gray-200 to-gray-400'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Top Earners
        </h2>
        <button className="btn btn-outline btn-sm inline-flex items-center">
          View All
          <ExternalLink className="w-4 h-4 ml-2" />
        </button>
      </div>

      <div className="space-y-4">
        {topEarners.map((earner, index) => (
          <motion.div
            key={earner.wallet}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${getRankColor(earner.rank)} flex items-center justify-center text-white`}>
                {getRankIcon(earner.rank)}
              </div>
              
              <img
                src={earner.avatar}
                alt={earner.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">
                  {earner.name}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {earner.wallet} • {earner.projects} projects
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-lg font-bold text-gray-900 dark:text-white">
                {earner.totalRewards} SOL
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Total earned
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="mt-8 text-center">
        <div className="bg-gradient-to-r from-pink-50 to-mint-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Start Earning Today
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Launch your first project and start earning from trading volume.
          </p>
          <button className="btn btn-primary inline-flex items-center">
            <TrendingUp className="w-4 h-4 mr-2" />
            Launch Project
          </button>
        </div>
      </div>
    </motion.div>
  )
}







