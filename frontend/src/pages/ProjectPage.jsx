import React from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  ExternalLink, 
  TrendingUp, 
  TrendingDown,
  Users, 
  Clock, 
  Coins,
  DollarSign,
  BarChart3,
  Share2
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProjectHeader } from '../components/project/ProjectHeader'
import { ProjectStats } from '../components/project/ProjectStats'
import { ProjectChart } from '../components/project/ProjectChart'
import { ProjectNFTs } from '../components/project/ProjectNFTs'
import { ProjectHolders } from '../components/project/ProjectHolders'
import { apiService } from '../services/api'

export const ProjectPage = () => {
  const { id } = useParams()

  const { data: projectData, isLoading, error } = useQuery(
    ['project', id],
    () => apiService.getProject(id),
    {
      refetchInterval: 30000, // Refetch every 30 seconds
    }
  )

  const project = projectData?.data

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-1/4 mb-8"></div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8">
              <div className="h-32 bg-gray-300 dark:bg-gray-600 rounded mb-6"></div>
              <div className="space-y-4">
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-2/3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="text-red-500 mb-4">Project not found</div>
            <Link to="/projects" className="btn btn-primary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Projects
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Link 
            to="/projects" 
            className="btn btn-outline inline-flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Link>
        </motion.div>

        {/* Project Header */}
        <ProjectHeader project={project} />

        {/* Project Stats */}
        <ProjectStats project={project} />

        {/* Chart and Additional Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Price Chart */}
          <div className="lg:col-span-2">
            <ProjectChart project={project} />
          </div>

          {/* Project Info */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <a
                  href={`https://dexscreener.com/solana/${project.dlmmPool?.poolAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline w-full justify-center"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View on DexScreener
                </a>
                <a
                  href={`https://tensor.trade/item/${project.nftCollection?.collectionMint}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline w-full justify-center"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View NFTs on Tensor
                </a>
                <button className="btn btn-outline w-full justify-center">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Project
                </button>
              </div>
            </div>

            {/* Project Details */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Project Details
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Status:</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    project.status === 'graduated' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                  }`}>
                    {project.status === 'graduated' ? 'Graduated' : 'Live'}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Launch Date:</span>
                  <span className="text-gray-900 dark:text-white">
                    {new Date(project.launchDate || project.createdAt).toLocaleDateString()}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Creator:</span>
                  <Link 
                    to={`/profile/${project.creator?.wallet}`}
                    className="text-pink-500 hover:text-pink-600 font-medium"
                  >
                    {project.creator?.displayName || 'Unknown'}
                  </Link>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Pool Address:</span>
                  <span className="font-mono text-xs text-gray-500 dark:text-gray-400">
                    {project.dlmmPool?.poolAddress?.slice(0, 8)}...{project.dlmmPool?.poolAddress?.slice(-8)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* NFTs and Holders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <ProjectNFTs project={project} />
          <ProjectHolders project={project} />
        </div>
      </div>
    </div>
  )
}







