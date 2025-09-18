import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, Clock, TrendingUp, Star, List } from 'lucide-react'

export const SearchAndFilter = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('LAST_TRADE')

  const filters = [
    { id: 'LAST_TRADE', label: 'Last Trade', icon: Clock },
    { id: 'CREATION_TIME', label: 'Creation Time', icon: Clock },
    { id: 'HEATING_UP', label: 'Heating Up', icon: TrendingUp },
    { id: 'WATCHLIST', label: 'Watchlist', icon: Star },
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    // Implement search functionality
    console.log('Searching for:', searchQuery)
  }

  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row gap-6 items-center justify-between"
        >
          {/* Search Bar */}
          <div className="flex-1 max-w-md">
            <form onSubmit={handleSearch} className="relative">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search tokens..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors"
                />
              </div>
            </form>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center">
              <Filter className="w-4 h-4 mr-2" />
              Filter:
            </span>
            {filters.map((filter) => {
              const Icon = filter.icon
              return (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center ${
                    activeFilter === filter.id
                      ? 'bg-pink-500 text-white shadow-lg'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {filter.label}
                </button>
              )
            })}
          </div>

          {/* View Toggle */}
          <div className="flex items-center space-x-2">
            <button className="p-2 rounded-lg bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
              <List className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg bg-pink-500 text-white shadow-lg">
              <div className="w-5 h-5 grid grid-cols-2 gap-0.5">
                <div className="bg-white rounded-sm"></div>
                <div className="bg-white rounded-sm"></div>
                <div className="bg-white rounded-sm"></div>
                <div className="bg-white rounded-sm"></div>
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}







