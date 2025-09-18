import React from 'react'
import { motion } from 'framer-motion'
import { 
  User, 
  Calendar,
  ExternalLink,
  MessageCircle,
  Twitter,
  Globe,
  CheckCircle
} from 'lucide-react'

export const ProfileHeader = ({ profile }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const shortenAddress = (address) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 mb-8"
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
        {/* Avatar */}
        <div className="relative">
          <img
            src={profile.avatar || `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=face`}
            alt={profile.displayName}
            className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-gray-700 shadow-lg"
          />
          {profile.isVerified && (
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-4 border-white dark:border-gray-800">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
          )}
        </div>

        {/* Profile Info */}
        <div className="flex-1">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {profile.displayName}
              </h1>
              <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-400">
                <span className="font-mono text-sm">
                  {shortenAddress(profile.wallet)}
                </span>
                <span className="text-sm">
                  Joined {formatDate(profile.createdAt)}
                </span>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              {profile.socialLinks?.twitter && (
                <a
                  href={`https://twitter.com/${profile.socialLinks.twitter.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              )}
              
              {profile.socialLinks?.discord && (
                <a
                  href={profile.socialLinks.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                </a>
              )}
              
              {profile.socialLinks?.x && (
                <a
                  href={profile.socialLinks.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  <Globe className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          {/* Bio */}
          {profile.bio && (
            <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-2xl">
              {profile.bio}
            </p>
          )}

          {/* Telegram */}
          {profile.telegramHandle && (
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              <MessageCircle className="w-4 h-4" />
              <span>Telegram: {profile.telegramHandle}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}







