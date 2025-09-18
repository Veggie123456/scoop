import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  DollarSign, 
  Lock, 
  Unlock,
  ExternalLink,
  AlertCircle,
  CheckCircle,
  Zap
} from 'lucide-react'

export const RewardsVault = () => {
  const [isBonded, setIsBonded] = useState(false)
  const [isClaiming, setIsClaiming] = useState(false)

  // Mock data - would come from API
  const vaultData = {
    totalRewards: 12.5,
    claimedRewards: 8.2,
    pendingRewards: 4.3,
    isBonded: isBonded,
    projects: [
      {
        name: 'My Awesome Token',
        symbol: 'MAT',
        rewards: 2.1,
        lastClaimed: '2024-01-15'
      },
      {
        name: 'Crypto Cookies',
        symbol: 'COOKIE',
        rewards: 1.8,
        lastClaimed: '2024-01-10'
      },
      {
        name: 'Sweet Tokens',
        symbol: 'SWEET',
        rewards: 0.4,
        lastClaimed: null
      }
    ]
  }

  const handleBond = async () => {
    // Mock bonding process
    setIsClaiming(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsBonded(true)
    setIsClaiming(false)
  }

  const handleClaim = async (projectId) => {
    // Mock claiming process
    setIsClaiming(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsClaiming(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 mb-8"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Rewards Vault
        </h2>
        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${
          vaultData.isBonded 
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
        }`}>
          {vaultData.isBonded ? (
            <>
              <CheckCircle className="w-4 h-4" />
              Bonded
            </>
          ) : (
            <>
              <AlertCircle className="w-4 h-4" />
              Not Bonded
            </>
          )}
        </div>
      </div>

      {/* Vault Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="text-center">
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {vaultData.totalRewards} SOL
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Rewards</div>
        </div>
        
        <div className="text-center">
          <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {vaultData.claimedRewards} SOL
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Claimed</div>
        </div>
        
        <div className="text-center">
          <div className="text-3xl font-bold text-pink-500 mb-2">
            {vaultData.pendingRewards} SOL
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Pending</div>
        </div>
      </div>

      {/* Bond/Unbond Section */}
      <div className="bg-gradient-to-r from-pink-50 to-mint-50 dark:from-gray-700 dark:to-gray-600 rounded-lg p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {vaultData.isBonded ? 'Vault is Bonded' : 'Bond Your Vault'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {vaultData.isBonded 
                ? 'Your vault is bonded and you can claim rewards anytime.'
                : 'Bond your vault to unlock rewards claiming. This is a one-time action.'
              }
            </p>
          </div>
          
          <button
            onClick={handleBond}
            disabled={isClaiming || vaultData.isBonded}
            className={`btn btn-lg ${
              vaultData.isBonded 
                ? 'btn-outline' 
                : 'btn-primary'
            } inline-flex items-center`}
          >
            {isClaiming ? (
              <>
                <div className="spinner mr-2" />
                Processing...
              </>
            ) : vaultData.isBonded ? (
              <>
                <CheckCircle className="w-5 h-5 mr-2" />
                Bonded
              </>
            ) : (
              <>
                <Lock className="w-5 h-5 mr-2" />
                Bond Vault
              </>
            )}
          </button>
        </div>
      </div>

      {/* Project Rewards */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Project Rewards
        </h3>
        
        <div className="space-y-4">
          {vaultData.projects.map((project, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-mint-500 rounded-full flex items-center justify-center text-white font-bold">
                  {project.symbol.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {project.name}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {project.symbol} • {project.lastClaimed ? `Last claimed: ${project.lastClaimed}` : 'Never claimed'}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">
                    {project.rewards} SOL
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Available
                  </div>
                </div>
                
                <button
                  onClick={() => handleClaim(index)}
                  disabled={isClaiming || !vaultData.isBonded || project.rewards === 0}
                  className="btn btn-outline btn-sm inline-flex items-center"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Claim
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}







