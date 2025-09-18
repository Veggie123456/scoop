import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Coins, 
  ExternalLink,
  Star,
  Zap
} from 'lucide-react'

export const ProjectNFTs = ({ project }) => {
  // Mock NFTs - would come from API
  const nfts = [
    {
      id: 1,
      name: `${project.tokenMetadata?.name || 'Token'} #1`,
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200&h=200&fit=crop&crop=center',
      rarity: 'Legendary',
      owner: '0x1234...5678',
      tokenBalance: 1500
    },
    {
      id: 2,
      name: `${project.tokenMetadata?.name || 'Token'} #2`,
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&crop=center',
      rarity: 'Rare',
      owner: '0x9876...5432',
      tokenBalance: 800
    },
    {
      id: 3,
      name: `${project.tokenMetadata?.name || 'Token'} #3`,
      image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop&crop=center',
      rarity: 'Epic',
      owner: '0xabcd...efgh',
      tokenBalance: 2000
    },
    {
      id: 4,
      name: `${project.tokenMetadata?.name || 'Token'} #4`,
      image: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=200&h=200&fit=crop&crop=center',
      rarity: 'Common',
      owner: '0x5678...9abc',
      tokenBalance: 500
    }
  ]

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'Legendary':
        return 'bg-yellow-500 text-white'
      case 'Epic':
        return 'bg-purple-500 text-white'
      case 'Rare':
        return 'bg-blue-500 text-white'
      case 'Uncommon':
        return 'bg-green-500 text-white'
      default:
        return 'bg-gray-500 text-white'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Project NFTs
        </h3>
        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
          <Coins className="w-4 h-4" />
          <span>{project.stats?.nftMints || 0} minted</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {nfts.map((nft, index) => (
          <motion.div
            key={nft.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group relative"
          >
            <Link to={`/nft/${nft.id}`} className="block">
              <div className="aspect-square rounded-lg overflow-hidden bg-gradient-to-br from-pink-100 to-mint-100 dark:from-gray-700 dark:to-gray-600 group-hover:shadow-lg transition-all duration-300">
                <img
                  src={nft.image}
                  alt={nft.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                
                {/* Rarity Badge */}
                <div className="absolute top-2 left-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(nft.rarity)}`}>
                    {nft.rarity}
                  </span>
                </div>

                {/* Auto-mint Badge */}
                <div className="absolute top-2 right-2">
                  <div className="flex items-center bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                    <Zap className="w-3 h-3 mr-1" />
                    Auto
                  </div>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="btn btn-sm bg-white/90 text-gray-900 hover:bg-white">
                      <ExternalLink className="w-4 h-4 mr-1" />
                      View
                    </div>
                  </div>
                </div>
              </div>

              {/* NFT Info */}
              <div className="mt-2">
                <h4 className="font-medium text-gray-900 dark:text-white text-sm truncate">
                  {nft.name}
                </h4>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {nft.tokenBalance.toLocaleString()} tokens
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* View All Button */}
      <div className="mt-6 text-center">
        <Link
          to={`/project/${project._id || project.id}/nfts`}
          className="btn btn-outline btn-sm inline-flex items-center"
        >
          View All NFTs
          <ExternalLink className="w-4 h-4 ml-2" />
        </Link>
      </div>
    </motion.div>
  )
}







