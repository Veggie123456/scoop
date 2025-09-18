import React from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  TrendingDown,
  Users, 
  Clock, 
  Coins,
  Star,
  CheckCircle
} from 'lucide-react'

export const ProjectHeader = ({ project }) => {
  const formatMarketCap = (value) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(1)}K`
    }
    return `$${value.toFixed(0)}`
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

  const getChangeColor = (change) => {
    return change >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'graduated':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'launched':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 mb-8"
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-6">
        {/* Project Info */}
        <div className="flex items-center space-x-6 mb-6 lg:mb-0">
          <img
            src={project.tokenMetadata?.image || project.image}
            alt={project.tokenMetadata?.name || project.name}
            className="w-20 h-20 rounded-full object-cover border-4 border-white dark:border-gray-700 shadow-lg"
          />
          
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {project.tokenMetadata?.name || project.name}
              </h1>
              <span className="text-xl text-gray-600 dark:text-gray-400 font-mono">
                {project.tokenMetadata?.symbol || project.symbol}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                {project.status === 'graduated' ? 'Graduated' : 'Live'}
              </span>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
              {project.tokenMetadata?.description || project.description || 'No description available'}
            </p>
          </div>
        </div>

        {/* Price and Change */}
        <div className="text-right">
          <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            ${formatPrice(project.pricing?.currentPrice || project.price || 0)}
          </div>
          
          <div className={`flex items-center justify-end text-lg font-medium ${getChangeColor(project.pricing?.change24h || project.change24h || 0)}`}>
            {project.pricing?.change24h || project.change24h || 0 >= 0 ? (
              <TrendingUp className="w-5 h-5 mr-1" />
            ) : (
              <TrendingDown className="w-5 h-5 mr-1" />
            )}
            {Math.abs(project.pricing?.change24h || project.change24h || 0).toFixed(1)}%
            <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">24h</span>
          </div>
          
          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Market Cap: {formatMarketCap(project.pricing?.marketCap || project.marketCap || 0)}
          </div>
        </div>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-pink-100 dark:bg-pink-900 rounded-full mx-auto mb-3">
            <DollarSign className="w-6 h-6 text-pink-500" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {formatMarketCap(project.pricing?.volume24h || project.volume24h || 0)}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Volume 24h</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-mint-100 dark:bg-mint-900 rounded-full mx-auto mb-3">
            <Users className="w-6 h-6 text-mint-500" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {project.stats?.holders || project.holders || 0}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Holders</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full mx-auto mb-3">
            <Coins className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {project.stats?.nftMints || 0}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">NFTs Minted</div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full mx-auto mb-3">
            <Star className="w-6 h-6 text-purple-500" />
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
            {(project.supply?.total || 0).toLocaleString()}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Supply</div>
        </div>
      </div>
    </motion.div>
  )
}







