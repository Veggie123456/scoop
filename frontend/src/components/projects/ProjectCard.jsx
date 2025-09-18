import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  TrendingDown,
  Users, 
  Clock, 
  ExternalLink,
  Star,
  Zap,
  Coins
} from 'lucide-react'

export const ProjectCard = ({ project, viewMode = 'grid' }) => {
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

  const getChangeColor = (change) => {
    return change >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
  }

  if (viewMode === 'list') {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
      >
        <Link to={`/project/${project._id || project.id}`} className="block p-6">
          <div className="flex items-center space-x-4">
            {/* Project Image */}
            <div className="flex-shrink-0">
              <img
                src={project.tokenMetadata?.image || project.image}
                alt={project.tokenMetadata?.name || project.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
            </div>

            {/* Project Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-3 mb-2">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                  {project.tokenMetadata?.name || project.name}
                </h3>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-mono">
                  {project.tokenMetadata?.symbol || project.symbol}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                  {project.status === 'graduated' ? 'Graduated' : 'Live'}
                </span>
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 truncate mb-3">
                {project.tokenMetadata?.description || project.description}
              </p>

              {/* Stats */}
              <div className="flex items-center space-x-6 text-sm">
                <div className="flex items-center space-x-1">
                  <span className="text-gray-500 dark:text-gray-400">Price:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    ${formatPrice(project.pricing?.currentPrice || project.price || 0)}
                  </span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <span className="text-gray-500 dark:text-gray-400">Market Cap:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatMarketCap(project.pricing?.marketCap || project.marketCap || 0)}
                  </span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-500 dark:text-gray-400">
                    {project.stats?.holders || project.holders || 0} holders
                  </span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Coins className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-500 dark:text-gray-400">
                    {project.stats?.nftMints || 0} NFTs
                  </span>
                </div>
              </div>
            </div>

            {/* Price Change */}
            <div className="flex-shrink-0 text-right">
              <div className={`text-lg font-semibold ${getChangeColor(project.pricing?.change24h || project.change24h || 0)}`}>
                {project.pricing?.change24h || project.change24h || 0 >= 0 ? (
                  <TrendingUp className="w-5 h-5 inline mr-1" />
                ) : (
                  <TrendingDown className="w-5 h-5 inline mr-1" />
                )}
                {Math.abs(project.pricing?.change24h || project.change24h || 0).toFixed(1)}%
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                24h change
              </div>
            </div>

            {/* External Link */}
            <div className="flex-shrink-0">
              <ExternalLink className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="group relative bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden"
    >
      <Link to={`/project/${project._id || project.id}`} className="block">
        {/* Project Header */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <img
                src={project.tokenMetadata?.image || project.image}
                alt={project.tokenMetadata?.name || project.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                  {project.tokenMetadata?.name || project.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-mono">
                  {project.tokenMetadata?.symbol || project.symbol}
                </p>
              </div>
            </div>
            
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
              {project.status === 'graduated' ? 'Graduated' : 'Live'}
            </span>
          </div>

          {/* Price and Change */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                ${formatPrice(project.pricing?.currentPrice || project.price || 0)}
              </span>
              <div className={`flex items-center text-sm font-medium ${getChangeColor(project.pricing?.change24h || project.change24h || 0)}`}>
                {project.pricing?.change24h || project.change24h || 0 >= 0 ? (
                  <TrendingUp className="w-4 h-4 mr-1" />
                ) : (
                  <TrendingDown className="w-4 h-4 mr-1" />
                )}
                {Math.abs(project.pricing?.change24h || project.change24h || 0).toFixed(1)}%
              </div>
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Market Cap: {formatMarketCap(project.pricing?.marketCap || project.marketCap || 0)}
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Volume 24h</div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {formatMarketCap(project.pricing?.volume24h || project.volume24h || 0)}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Holders</div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {project.stats?.holders || project.holders || 0}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">NFTs Minted</div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {project.stats?.nftMints || 0}
              </div>
            </div>
            <div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Supply</div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {(project.supply?.total || 0).toLocaleString()}
              </div>
            </div>
          </div>

          {/* Creator */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img
                src={project.creator?.avatar || `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face`}
                alt={project.creator?.displayName}
                className="w-6 h-6 rounded-full"
              />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {project.creator?.displayName || 'Unknown'}
              </span>
            </div>
            
            <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
              <Clock className="w-3 h-3 mr-1" />
              {project.launchedAt || 'Just now'}
            </div>
          </div>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 to-mint-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </Link>
    </motion.div>
  )
}







