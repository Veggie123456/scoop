import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Rocket, 
  Zap, 
  Coins, 
  Users, 
  TrendingUp,
  ArrowRight,
  Star,
  Clock,
  DollarSign
} from 'lucide-react'

export const HeroSection = () => {
  const stats = [
    { label: 'Projects Launched', value: '1,234', icon: Rocket },
    { label: 'Total Volume', value: '$2.5M', icon: DollarSign },
    { label: 'Active Creators', value: '456', icon: Users },
    { label: 'NFTs Minted', value: '12.8K', icon: Coins },
  ]

  return (
    <section className="relative py-20 bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-mint-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-6xl md:text-8xl font-bold text-pink-500 mb-4">
              Meteora Launchpad
            </h1>
            <p className="text-2xl md:text-3xl text-gray-900 dark:text-white font-medium">
              MAKE LAUNCHES FUN AGAIN
            </p>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto"
          >
            Launch tokens with instant DLMM trading, auto-minted NFTs, and creator rewards. 
            The future of token launches on Solana.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
          >
            <Link
              to="/launch"
              className="btn btn-lg bg-pink-500 hover:bg-pink-600 text-white inline-flex items-center justify-center group"
            >
              <Rocket className="w-6 h-6 mr-2 group-hover:animate-bounce" />
              Launch Your Project
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/projects"
              className="btn btn-lg btn-outline border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white"
            >
              Browse Projects
            </Link>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="text-center group"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-white dark:bg-gray-800 rounded-full shadow-lg group-hover:shadow-xl transition-shadow mb-4">
                    <Icon className="w-8 h-8 text-pink-500" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}







