import React from 'react'
import { motion } from 'framer-motion'
import { 
  CheckCircle, 
  AlertCircle, 
  Rocket, 
  Coins, 
  Image,
  DollarSign,
  Zap,
  ExternalLink
} from 'lucide-react'

export const LaunchSummary = ({ data, onLaunch, onBack, isLaunching }) => {
  const launchFee = 0.2 // SOL
  const platformFee = 1 // %

  const formatSupply = (supply) => {
    return supply.toLocaleString()
  }

  const calculateEstimatedRewards = (supply) => {
    // Rough estimate: 10% of holders trade, average $100 volume per holder
    const estimatedTraders = Math.floor(supply * 0.1)
    const estimatedVolume = estimatedTraders * 100
    const dailyRewards = (estimatedVolume * platformFee) / 100
    return {
      daily: dailyRewards,
      monthly: dailyRewards * 30,
      yearly: dailyRewards * 365
    }
  }

  const rewards = calculateEstimatedRewards(data?.supply?.total || 500)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Token Summary */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Launch Summary
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Token Details */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Coins className="w-5 h-5 mr-2 text-pink-500" />
              Token Details
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Name:</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {data?.tokenMetadata?.name}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Symbol:</span>
                <span className="font-mono text-gray-900 dark:text-white">
                  {data?.tokenMetadata?.symbol}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Supply:</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {formatSupply(data?.supply?.total)} tokens
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Description:</span>
                <span className="text-gray-900 dark:text-white text-right max-w-xs">
                  {data?.tokenMetadata?.description || 'No description'}
                </span>
              </div>
            </div>

            {/* Token Image */}
            {data?.tokenMetadata?.image && (
              <div className="mt-4">
                <img
                  src={data.tokenMetadata.image}
                  alt="Token preview"
                  className="w-20 h-20 object-cover rounded-lg border border-gray-300 dark:border-gray-600"
                />
              </div>
            )}
          </div>

          {/* NFT Collection */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Image className="w-5 h-5 mr-2 text-mint-500" />
              NFT Collection
            </h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Type:</span>
                <span className="font-medium text-gray-900 dark:text-white capitalize">
                  {data?.nftCollection?.nftType?.replace('_', ' ')}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Name:</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {data?.nftCollection?.collectionMetadata?.name}
                </span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Symbol:</span>
                <span className="font-mono text-gray-900 dark:text-white">
                  {data?.nftCollection?.collectionMetadata?.symbol}
                </span>
              </div>
              
              {data?.nftCollection?.nftType === 'layer_builder' && (
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Layers:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {data?.nftCollection?.layers?.length || 0} layers
                  </span>
                </div>
              )}
            </div>

            {/* Collection Image */}
            {data?.nftCollection?.collectionMetadata?.image && (
              <div className="mt-4">
                <img
                  src={data.nftCollection.collectionMetadata.image}
                  alt="Collection preview"
                  className="w-20 h-20 object-cover rounded-lg border border-gray-300 dark:border-gray-600"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fees and Rewards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Launch Fees */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <DollarSign className="w-5 h-5 mr-2 text-red-500" />
            Launch Fees
          </h3>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Launch Fee:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {launchFee} SOL
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Platform Fee:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {platformFee}% of trades
              </span>
            </div>
            
            <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
              <div className="flex justify-between font-semibold">
                <span className="text-gray-900 dark:text-white">Total Cost:</span>
                <span className="text-gray-900 dark:text-white">
                  {launchFee} SOL
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Estimated Rewards */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <Zap className="w-5 h-5 mr-2 text-green-500" />
            Estimated Rewards
          </h3>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Daily:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                ~${rewards.daily.toFixed(2)}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Monthly:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                ~${rewards.monthly.toFixed(2)}
              </span>
            </div>
            
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Yearly:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                ~${rewards.yearly.toFixed(2)}
              </span>
            </div>
            
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              *Estimates based on 10% holder trading activity
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-gradient-to-r from-pink-50 to-mint-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          What You Get
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-gray-700 dark:text-gray-300">Instant DLMM pool deployment</span>
          </div>
          
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-gray-700 dark:text-gray-300">Auto-minted compressed NFTs</span>
          </div>
          
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-gray-700 dark:text-gray-300">Telegram delivery system</span>
          </div>
          
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-gray-700 dark:text-gray-300">Creator rewards vault</span>
          </div>
          
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-gray-700 dark:text-gray-300">Real-time price updates</span>
          </div>
          
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <span className="text-gray-700 dark:text-gray-300">No claiming required</span>
          </div>
        </div>
      </div>

      {/* Warning */}
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
          <div>
            <h4 className="font-medium text-yellow-800 dark:text-yellow-200">
              Important Notice
            </h4>
            <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
              Once launched, your token will be immediately tradable on the DLMM pool. 
              Make sure all details are correct before proceeding.
            </p>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-between pt-6">
        <button
          onClick={onBack}
          disabled={isLaunching}
          className="btn btn-outline"
        >
          Back
        </button>
        
        <button
          onClick={() => onLaunch(data)}
          disabled={isLaunching}
          className="btn btn-primary btn-lg inline-flex items-center"
        >
          {isLaunching ? (
            <>
              <div className="spinner mr-2" />
              Launching...
            </>
          ) : (
            <>
              <Rocket className="w-5 h-5 mr-2" />
              Launch Project
            </>
          )}
        </button>
      </div>
    </motion.div>
  )
}







