import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ExternalLink, Star, Clock } from 'lucide-react'

export const NFTShowcase = ({ nfts = [] }) => {
  // Mock NFTs if none provided
  const mockNFTs = [
    {
      id: 1,
      name: "Ice Cream #1",
      image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=300&h=300&fit=crop&crop=center",
      project: "Sweet Tokens",
      rarity: "Legendary"
    },
    {
      id: 2,
      name: "Popsicle #42",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center",
      project: "Frozen Assets",
      rarity: "Rare"
    },
    {
      id: 3,
      name: "Cookie #1337",
      image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&h=300&fit=crop&crop=center",
      project: "Crypto Cookies",
      rarity: "Epic"
    },
    {
      id: 4,
      name: "Popcorn #69",
      image: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=300&h=300&fit=crop&crop=center",
      project: "Movie Tokens",
      rarity: "Common"
    },
    {
      id: 5,
      name: "Smile #420",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center",
      project: "Happy Coins",
      rarity: "Uncommon"
    }
  ]

  const displayNFTs = nfts.length > 0 ? nfts.slice(0, 5) : mockNFTs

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
            Auto-Minted NFTs
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Hold tokens and automatically receive unique NFTs. No claiming needed - 
            they're delivered straight to your wallet via Telegram.
          </p>
        </motion.div>

        {/* NFT Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {displayNFTs.map((nft, index) => (
            <motion.div
              key={nft.id || nft.mint}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-pink-100 to-mint-100 dark:from-gray-800 dark:to-gray-700 group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                <img
                  src={nft.image || nft.metadata?.image || `https://images.unsplash.com/photo-${1558961363 + index}?w=300&h=300&fit=crop&crop=center`}
                  alt={nft.name || nft.metadata?.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Link
                      to={`/nft/${nft.mint || nft.id}`}
                      className="btn btn-sm bg-white/90 text-gray-900 hover:bg-white"
                    >
                      <ExternalLink className="w-4 h-4 mr-1" />
                      View
                    </Link>
                  </div>
                </div>

                {/* Rarity Badge */}
                <div className="absolute top-2 left-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    nft.rarity === 'Legendary' ? 'bg-yellow-500 text-white' :
                    nft.rarity === 'Epic' ? 'bg-purple-500 text-white' :
                    nft.rarity === 'Rare' ? 'bg-blue-500 text-white' :
                    nft.rarity === 'Uncommon' ? 'bg-green-500 text-white' :
                    'bg-gray-500 text-white'
                  }`}>
                    {nft.rarity || 'Common'}
                  </span>
                </div>
              </div>

              {/* NFT Info */}
              <div className="mt-3">
                <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                  {nft.name || nft.metadata?.name || `NFT #${nft.id}`}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                  {nft.project || nft.project?.tokenMetadata?.name || 'Unknown Project'}
                </p>
              </div>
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







