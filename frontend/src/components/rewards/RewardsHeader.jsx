import React from 'react'
import { motion } from 'framer-motion'
import { 
  DollarSign, 
  TrendingUp, 
  Zap,
  CheckCircle
} from 'lucide-react'

export const RewardsHeader = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center mb-12"
    >
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
        Creator Rewards
      </h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
        Earn sustainable rewards from your token's trading volume. 
        The more your community trades, the more you earn.
      </p>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-center space-x-3">
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-green-500" />
          </div>
          <div className="text-left">
            <div className="font-semibold text-gray-900 dark:text-white">1% Platform Fee</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">From every trade</div>
          </div>
        </div>
        
        <div className="flex items-center justify-center space-x-3">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-blue-500" />
          </div>
          <div className="text-left">
            <div className="font-semibold text-gray-900 dark:text-white">Volume-Based</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Scale with success</div>
          </div>
        </div>
        
        <div className="flex items-center justify-center space-x-3">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
            <Zap className="w-6 h-6 text-purple-500" />
          </div>
          <div className="text-left">
            <div className="font-semibold text-gray-900 dark:text-white">Instant Payouts</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Claim anytime</div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}







