import React from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from 'react-query'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  ExternalLink, 
  User, 
  Clock,
  Star,
  Coins,
  Share2
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { apiService } from '../services/api'

export const NFTPage = () => {
  const { mint } = useParams()

  const { data: nftData, isLoading, error } = useQuery(
    ['nft', mint],
    () => apiService.getNFTByMint(mint),
    {
      enabled: !!mint,
    }
  )

  const nft = nftData?.data

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-96 bg-gray-300 dark:bg-gray-600 rounded-xl"></div>
              <div className="space-y-4">
                <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2"></div>
                <div className="h-32 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !nft) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="text-red-500 mb-4">NFT not found</div>
            <Link to="/nfts" className="btn btn-primary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to NFTs
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Link 
            to="/nfts" 
            className="btn btn-outline inline-flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to NFTs
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* NFT Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-pink-100 to-mint-100 dark:from-gray-800 dark:to-gray-700">
              <img
                src={nft.metadata?.image || nft.image}
                alt={nft.metadata?.name || nft.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Rarity Badge */}
            {nft.rarity && (
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  nft.rarity.tier === 'Legendary' ? 'bg-yellow-500 text-white' :
                  nft.rarity.tier === 'Epic' ? 'bg-purple-500 text-white' :
                  nft.rarity.tier === 'Rare' ? 'bg-blue-500 text-white' :
                  nft.rarity.tier === 'Uncommon' ? 'bg-green-500 text-white' :
                  'bg-gray-500 text-white'
                }`}>
                  {nft.rarity.tier}
                </span>
              </div>
            )}
          </motion.div>

          {/* NFT Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {nft.metadata?.name || nft.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {nft.metadata?.description || nft.description}
              </p>
            </div>

            {/* Project Info */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Project</h3>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-mint-500 rounded-full flex items-center justify-center text-white font-bold">
                  {nft.project?.tokenMetadata?.symbol?.charAt(0) || 'P'}
                </div>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {nft.project?.tokenMetadata?.name || 'Unknown Project'}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {nft.project?.tokenMetadata?.symbol || 'UNKNOWN'}
                  </div>
                </div>
              </div>
            </div>

            {/* Owner Info */}
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Owner</h3>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-gray-500" />
                </div>
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {nft.owner?.slice(0, 6)}...{nft.owner?.slice(-4)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Wallet Address
                  </div>
                </div>
              </div>
            </div>

            {/* Token Balance */}
            {nft.tokenBalance && (
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Token Balance</h3>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <Coins className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">
                      {nft.tokenBalance.toLocaleString()} tokens
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      Required for this NFT
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Attributes */}
            {nft.metadata?.attributes && nft.metadata.attributes.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Attributes</h3>
                <div className="grid grid-cols-2 gap-3">
                  {nft.metadata.attributes.map((attr, index) => (
                    <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                        {attr.trait_type}
                      </div>
                      <div className="font-medium text-gray-900 dark:text-white">
                        {attr.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-3">
              <a
                href={`https://tensor.trade/item/${nft.mint}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full justify-center"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View on Tensor
              </a>
              
              <a
                href={`https://magiceden.io/item-details/${nft.mint}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline w-full justify-center"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View on Magic Eden
              </a>
              
              <button className="btn btn-outline w-full justify-center">
                <Share2 className="w-4 h-4 mr-2" />
                Share NFT
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}







