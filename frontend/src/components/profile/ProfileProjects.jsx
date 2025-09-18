import React from 'react'
import { useQuery } from 'react-query'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  ExternalLink, 
  TrendingUp, 
  Clock,
  Users,
  Coins
} from 'lucide-react'
import { apiService } from '../../services/api'

export const ProfileProjects = ({ profile }) => {
  const { data: projectsData, isLoading } = useQuery(
    ['profileProjects', profile.wallet],
    () => apiService.getProfileProjects(profile._id),
    {
      enabled: !!profile._id,
    }
  )

  const projects = projectsData?.data?.projects || []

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

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-1/4 mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-gray-200 dark:bg-gray-700 rounded-lg p-4">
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
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Projects ({projects.length})
      </h2>

      {projects.length === 0 ? (
        <div className="text-center py-12">
          <Coins className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No projects yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            This creator hasn't launched any projects yet.
          </p>
          <Link
            to="/launch"
            className="btn btn-primary"
          >
            Launch Your First Project
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project._id || project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-gradient-to-br from-pink-50 to-mint-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 border border-pink-200 dark:border-gray-600"
            >
              <Link to={`/project/${project._id || project.id}`} className="block">
                {/* Project Header */}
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

                {/* Price and Market Cap */}
                <div className="mb-4">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    ${formatPrice(project.pricing?.currentPrice || project.price || 0)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Market Cap: {formatMarketCap(project.pricing?.marketCap || project.marketCap || 0)}
                  </div>
                </div>

                {/* Stats */}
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

                {/* Launch Date */}
                <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                  <Clock className="w-3 h-3 mr-1" />
                  Launched {new Date(project.launchDate || project.createdAt).toLocaleDateString()}
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 to-mint-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}

