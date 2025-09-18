import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Home, 
  ArrowLeft, 
  Search,
  Rocket
} from 'lucide-react'

export const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
      <div className="text-center max-w-md mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* 404 Animation */}
          <div className="text-8xl font-bold text-pink-500 mb-4">
            404
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Page Not Found
          </h1>
          
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            The page you're looking for doesn't exist or has been moved. 
            Let's get you back on track!
          </p>
          
          {/* Action Buttons */}
          <div className="space-y-4">
            <Link
              to="/"
              className="btn btn-primary btn-lg w-full inline-flex items-center justify-center"
            >
              <Home className="w-5 h-5 mr-2" />
              Go Home
            </Link>
            
            <div className="flex space-x-4">
              <Link
                to="/projects"
                className="btn btn-outline flex-1 inline-flex items-center justify-center"
              >
                <Search className="w-4 h-4 mr-2" />
                Browse Projects
              </Link>
              
              <Link
                to="/launch"
                className="btn btn-outline flex-1 inline-flex items-center justify-center"
              >
                <Rocket className="w-4 h-4 mr-2" />
                Launch Project
              </Link>
            </div>
          </div>
          
          {/* Fun Message */}
          <div className="mt-8 p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              💡 <strong>Pro tip:</strong> Use the search bar to find projects, 
              or check out our featured launches on the homepage!
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}







