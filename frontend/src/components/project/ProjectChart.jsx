import React from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  BarChart3,
  Activity
} from 'lucide-react'

export const ProjectChart = ({ project }) => {
  // Mock price data - would come from API
  const priceData = [
    { time: '00:00', price: 0.0012 },
    { time: '04:00', price: 0.0015 },
    { time: '08:00', price: 0.0018 },
    { time: '12:00', price: 0.0021 },
    { time: '16:00', price: 0.0019 },
    { time: '20:00', price: 0.0023 },
    { time: '24:00', price: 0.0025 },
  ]

  const maxPrice = Math.max(...priceData.map(d => d.price))
  const minPrice = Math.min(...priceData.map(d => d.price))

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Price Chart
        </h3>
        <div className="flex items-center space-x-2">
          <Activity className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-500 dark:text-gray-400">24h</span>
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-64">
        <svg className="w-full h-full" viewBox="0 0 400 200">
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f3f4f6" strokeWidth="1" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Price line */}
          <polyline
            fill="none"
            stroke="#ec4899"
            strokeWidth="2"
            points={priceData.map((point, index) => {
              const x = (index / (priceData.length - 1)) * 360 + 20
              const y = 180 - ((point.price - minPrice) / (maxPrice - minPrice)) * 160
              return `${x},${y}`
            }).join(' ')}
          />
          
          {/* Data points */}
          {priceData.map((point, index) => {
            const x = (index / (priceData.length - 1)) * 360 + 20
            const y = 180 - ((point.price - minPrice) / (maxPrice - minPrice)) * 160
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="3"
                fill="#ec4899"
                className="hover:r-4 transition-all"
              />
            )
          })}
        </svg>
        
        {/* Price labels */}
        <div className="absolute top-0 right-0 text-right">
          <div className="text-lg font-bold text-gray-900 dark:text-white">
            ${maxPrice.toFixed(6)}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            High
          </div>
        </div>
        
        <div className="absolute bottom-0 right-0 text-right">
          <div className="text-lg font-bold text-gray-900 dark:text-white">
            ${minPrice.toFixed(6)}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Low
          </div>
        </div>
      </div>

      {/* Time labels */}
      <div className="flex justify-between mt-4 text-xs text-gray-500 dark:text-gray-400">
        {priceData.map((point, index) => (
          <span key={index}>{point.time}</span>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            +12.5%
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">24h Change</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            $2.1K
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">24h Volume</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            156
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Trades</div>
        </div>
      </div>
    </motion.div>
  )
}







