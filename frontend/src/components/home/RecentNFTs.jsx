import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ExternalLink, 
  Star, 
  Clock,
  User,
  Zap
} from 'lucide-react'

export const RecentNFTs = ({ nfts = [] }) => {
  // Mock NFTs if none provided
  const mockNFTs = [
    {
      id: 1,
      name: "Ice Cream #1",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200&h=200&fit=crop&crop=center",
      project: "Sweet Tokens",
      rarity: "Legendary",
      owner: "0x1234...5678",
      mintedAt: "2h ago",
      tokenBalance: 1500
    },
    {
      id: 2,
      name: "Popsicle #42",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&crop=center",
      project: "Frozen Assets",
      rarity: "Rare",
      owner: "0x9876...5432",
      mintedAt: "4h ago",
      tokenBalance: 800
    },
    {
      id: 3,
      name: "Cookie #1337",
      image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&h=200&fit=crop&crop=center",
      project: "Crypto Cookies",
      rarity: "Epic",
      owner: "0xabcd...efgh",
      mintedAt: "6h ago",
      tokenBalance: 2000
    },
    {
      id: 4,
      name: "Popcorn #69",
      image: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=200&h=200&fit=crop&crop=center",
      project: "Movie Tokens",
      rarity: "Common",
      owner: "0x5678...9abc",
      mintedAt: "8h ago",
      tokenBalance: 500
    },
    {
      id: 5,
      name: "Smile #420",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&crop=center",
      project: "Happy Coins",
      rarity: "Uncommon",
      owner: "0xdef0...1234",
      mintedAt: "12h ago",
      tokenBalance: 1200
    },
    {
      id: 6,
      name: "Cake #999",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1c9581?w=200&h=200&fit=crop&crop=center",
      project: "Sweet Tokens",
      rarity: "Legendary",
      owner: "0x2468...ace0",
      mintedAt: "1d ago",
      tokenBalance: 3000
    }
  ]

  const displayNFTs = nfts.length > 0 ? nfts.slice(0, 6) : mockNFTs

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
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Recent NFT Mints
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            See the latest NFTs auto-minted for token holders. 
            Each one is unique and delivered instantly via Telegram.
          </p>
        </motion.div>

        {/* NFTs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {displayNFTs.map((nft, index) => (
            <motion.div
              key={nft.id || nft.mint}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <Link
                to={`/nft/${nft.mint || nft.id}`}
                className="block bg-gradient-to-br from-pink-50 to-mint-50 dark:from-gray-800 dark:to-gray-700 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 border border-pink-200 dark:border-gray-600"
              >
                {/* NFT Image */}
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={nft.image || nft.metadata?.image || `https://images.unsplash.com/photo-${1558961363 + index}?w=200&h=200&fit=crop&crop=center`}
                    alt={nft.name || nft.metadata?.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="btn btn-sm bg-white/90 text-gray-900 hover:bg-white">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        View
                      </div>
                    </div>
                  </div>

                  {/* Rarity Badge */}
                  <div className="absolute top-2 left-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(nft.rarity)}`}>
                      {nft.rarity || 'Common'}
                    </span>
                  </div>

                  {/* Auto-mint Badge */}
                  <div className="absolute top-2 right-2">
                    <div className="flex items-center bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                      <Zap className="w-3 h-3 mr-1" />
                      Auto
                    </div>
                  </div>
                </div>

                {/* NFT Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white truncate mb-1">
                    {nft.name || nft.metadata?.name || `NFT #${nft.id}`}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate mb-2">
                    {nft.project || nft.project?.tokenMetadata?.name || 'Unknown Project'}
                  </p>
                  
                  {/* Owner and Time */}
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <div className="flex items-center">
                      <User className="w-3 h-3 mr-1" />
                      {nft.owner?.slice(0, 6)}...{nft.owner?.slice(-4)}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {nft.mintedAt || 'Just now'}
                    </div>
                  </div>

                  {/* Token Balance */}
                  {nft.tokenBalance && (
                    <div className="mt-2 text-xs text-gray-600 dark:text-gray-400">
                      Balance: {nft.tokenBalance.toLocaleString()} tokens
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/nfts"
            className="btn btn-outline border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white inline-flex items-center"
          >
            View All NFTs
            <ExternalLink className="w-4 h-4 ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}







