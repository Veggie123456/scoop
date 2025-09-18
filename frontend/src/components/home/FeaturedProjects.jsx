import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  Users, 
  Clock, 
  ExternalLink,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  Zap
} from 'lucide-react'

export const FeaturedProjects = ({ projects = [], isLoading = false, topProjects = [] }) => {
  // Mock data for demonstration
  const mockProjects = [
    {
      id: 1,
      name: "CHECKMATE",
      symbol: "CHESS",
      image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=100&h=100&fit=crop&crop=center",
      marketCap: 125000,
      price: 0.00125,
      change24h: 15.6,
      volume24h: 45000,
      holders: 234,
      launchedAt: "4d ago",
      status: "graduated",
      creator: {
        displayName: "ChessMaster",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
      }
    },
    {
      id: 2,
      name: "SWEET TOKENS",
      symbol: "CANDY",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop&crop=center",
      marketCap: 89000,
      price: 0.00089,
      change24h: -5.2,
      volume24h: 23000,
      holders: 156,
      launchedAt: "2d ago",
      status: "launched",
      creator: {
        displayName: "SweetCreator",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face"
      }
    },
    {
      id: 3,
      name: "CRYPTO COOKIES",
      symbol: "COOKIE",
      image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=100&h=100&fit=crop&crop=center",
      marketCap: 67000,
      price: 0.00067,
      change24h: 8.3,
      volume24h: 18000,
      holders: 98,
      launchedAt: "1d ago",
      status: "launched",
      creator: {
        displayName: "CookieBaker",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
      }
    },
    {
      id: 4,
      name: "MOVIE TOKENS",
      symbol: "FILM",
      image: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=100&h=100&fit=crop&crop=center",
      marketCap: 45000,
      price: 0.00045,
      change24h: 12.1,
      volume24h: 12000,
      holders: 67,
      launchedAt: "6h ago",
      status: "launched",
      creator: {
        displayName: "FilmMaker",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face"
      }
    }
  ]

  const displayProjects = projects.length > 0 ? projects : mockProjects

  const formatMarketCap = (value) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(1)}K`
    }
    return `$${value.toFixed(0)}`
  }

  const formatPrice = (value) => {
    return value.toFixed(6)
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

  if (isLoading) {
    return (
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              FEATURED COINS
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-gray-200 dark:bg-gray-700 rounded-lg p-6 animate-pulse">
                <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-full mb-4"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
                <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded mb-4"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
                  <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            FEATURED COINS
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Discover the hottest token launches with instant trading and auto-minted NFTs
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayProjects.map((project, index) => (
            <motion.div
              key={project.id || project._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <Link
                to={`/project/${project.id || project._id}`}
                className="block bg-gradient-to-br from-pink-50 to-mint-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 border border-pink-200 dark:border-gray-600"
              >
                {/* Project Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-pink-200 to-mint-200">
                      <img
                        src={project.image || project.tokenMetadata?.image}
                        alt={project.name || project.tokenMetadata?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-lg">
                        {project.name || project.tokenMetadata?.name}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {project.symbol || project.tokenMetadata?.symbol}
                      </p>
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                    {project.status === 'graduated' ? 'Graduated' : 'Live'}
                  </span>
                </div>

                {/* Price and Change */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">
                      ${formatPrice(project.price || project.pricing?.currentPrice || 0)}
                    </span>
                    <div className={`flex items-center text-sm font-medium ${
                      (project.change24h || project.pricing?.change24h || 0) >= 0 
                        ? 'text-green-600 dark:text-green-400' 
                        : 'text-red-600 dark:text-red-400'
                    }`}>
                      {(project.change24h || project.pricing?.change24h || 0) >= 0 ? (
                        <ArrowUpRight className="w-4 h-4 mr-1" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4 mr-1" />
                      )}
                      {Math.abs(project.change24h || project.pricing?.change24h || 0).toFixed(1)}%
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Market Cap: {formatMarketCap(project.marketCap || project.pricing?.marketCap || 0)}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Volume 24h</div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {formatMarketCap(project.volume24h || project.pricing?.volume24h || 0)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Holders</div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {project.holders || project.stats?.holders || 0}
                    </div>
                  </div>
                </div>

                {/* Creator */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <img
                      src={project.creator?.avatar || `https://images.unsplash.com/photo-${1472099645785 + index}?w=32&h=32&fit=crop&crop=face`}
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

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 to-mint-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/projects"
            className="btn btn-outline border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white inline-flex items-center"
          >
            View All Projects
            <ExternalLink className="w-4 h-4 ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}







