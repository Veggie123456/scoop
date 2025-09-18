import React, { useState } from 'react'
import { useQuery } from 'react-query'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Search, 
  Filter, 
  Grid, 
  List,
  TrendingUp,
  Clock,
  Star,
  ExternalLink
} from 'lucide-react'
import { ProjectCard } from '../components/projects/ProjectCard'
import { SearchAndFilter } from '../components/projects/SearchAndFilter'
import { apiService } from '../services/api'

export const ProjectsPage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('marketCap')
  const [viewMode, setViewMode] = useState('grid')
  const [page, setPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState('all')

  // Fetch projects
  const { data: projectsData, isLoading, error } = useQuery(
    ['projects', page, sortBy, statusFilter],
    () => apiService.getActiveProjects(page, 20, sortBy),
    {
      refetchInterval: 30000, // Refetch every 30 seconds
    }
  )

  const projects = projectsData?.data?.projects || []
  const pagination = projectsData?.data?.pagination

  const handleSearch = (query) => {
    setSearchQuery(query)
    setPage(1)
  }

  const handleSort = (sort) => {
    setSortBy(sort)
    setPage(1)
  }

  const handleStatusFilter = (status) => {
    setStatusFilter(status)
    setPage(1)
  }

  const filteredProjects = projects.filter(project => {
    if (statusFilter !== 'all' && project.status !== statusFilter) {
      return false
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      return (
        project.tokenMetadata?.name?.toLowerCase().includes(query) ||
        project.tokenMetadata?.symbol?.toLowerCase().includes(query) ||
        project.creator?.displayName?.toLowerCase().includes(query)
      )
    }
    
    return true
  })

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">Failed to load projects</div>
          <button 
            onClick={() => window.location.reload()}
            className="btn btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Live Projects
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover tokens with instant trading and auto-minted NFTs. 
            Find your next investment opportunity.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <SearchAndFilter
          searchQuery={searchQuery}
          onSearch={handleSearch}
          sortBy={sortBy}
          onSort={handleSort}
          statusFilter={statusFilter}
          onStatusFilter={handleStatusFilter}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {/* Projects Grid/List */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-6 animate-pulse">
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
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 dark:text-gray-400 mb-4">
              {searchQuery ? 'No projects found matching your search' : 'No projects available'}
            </div>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="btn btn-outline"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'projects-grid' : 'space-y-4'}>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project._id || project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ProjectCard 
                  project={project} 
                  viewMode={viewMode}
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination && pagination.pages > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex justify-center mt-12"
          >
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                disabled={page === 1}
                className="btn btn-outline btn-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              <div className="flex items-center space-x-1">
                {[...Array(Math.min(5, pagination.pages))].map((_, i) => {
                  const pageNum = i + 1
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      className={`btn btn-sm ${
                        page === pageNum 
                          ? 'btn-primary' 
                          : 'btn-outline'
                      }`}
                    >
                      {pageNum}
                    </button>
                  )
                })}
              </div>
              
              <button
                onClick={() => setPage(prev => Math.min(prev + 1, pagination.pages))}
                disabled={page === pagination.pages}
                className="btn btn-outline btn-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}







