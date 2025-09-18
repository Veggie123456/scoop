import React from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { motion } from 'framer-motion'
import { 
  User, 
  Coins, 
  TrendingUp, 
  Calendar,
  ExternalLink,
  MessageCircle,
  Twitter,
  Globe
} from 'lucide-react'
import { ProfileHeader } from '../components/profile/ProfileHeader'
import { ProfileStats } from '../components/profile/ProfileStats'
import { ProfileProjects } from '../components/profile/ProfileProjects'
import { apiService } from '../services/api'

export const ProfilePage = () => {
  const { wallet } = useParams()

  const { data: profileData, isLoading, error } = useQuery(
    ['profile', wallet],
    () => apiService.getProfileByWallet(wallet),
    {
      enabled: !!wallet,
    }
  )

  const profile = profileData?.data

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-32 bg-gray-300 dark:bg-gray-600 rounded-xl mb-8"></div>
            <div className="space-y-4">
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="text-red-500 mb-4">Profile not found</div>
            <p className="text-gray-600 dark:text-gray-400">
              The profile you're looking for doesn't exist or has been removed.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Profile Header */}
        <ProfileHeader profile={profile} />

        {/* Profile Stats */}
        <ProfileStats profile={profile} />

        {/* Profile Projects */}
        <ProfileProjects profile={profile} />
      </div>
    </div>
  )
}







