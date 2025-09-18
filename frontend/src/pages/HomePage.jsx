import React from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from 'react-query'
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
import { HeroSection } from '../components/home/HeroSection'
import { NFTShowcase } from '../components/home/NFTShowcase'
import { SearchAndFilter } from '../components/home/SearchAndFilter'
import { FeaturedProjects } from '../components/home/FeaturedProjects'
import { HowItWorks } from '../components/home/HowItWorks'
import { CreatorRewards } from '../components/home/CreatorRewards'
import { RecentNFTs } from '../components/home/RecentNFTs'
import { apiService } from '../services/api'

export const HomePage = () => {
  // Fetch active projects
  const { data: projectsData, isLoading: projectsLoading } = useQuery(
    'activeProjects',
    () => apiService.getActiveProjects(1, 8),
    {
      refetchInterval: 30000, // Refetch every 30 seconds
    }
  )

  // Fetch top projects
  const { data: topProjectsData } = useQuery(
    'topProjects',
    () => apiService.getTopProjects(6)
  )

  // Fetch recent NFTs
  const { data: recentNFTsData } = useQuery(
    'recentNFTs',
    () => apiService.getRecentNFTs(12)
  )

  const projects = projectsData?.data?.projects || []
  const topProjects = topProjectsData?.data || []
  const recentNFTs = recentNFTsData?.data || []

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* NFT Showcase */}
      <NFTShowcase nfts={recentNFTs} />

      {/* Search and Filter */}
      <SearchAndFilter />

      {/* Featured Projects */}
      <FeaturedProjects 
        projects={projects} 
        isLoading={projectsLoading}
        topProjects={topProjects}
      />

      {/* How It Works */}
      <HowItWorks />

      {/* Creator Rewards */}
      <CreatorRewards />

      {/* Recent NFTs */}
      <RecentNFTs nfts={recentNFTs} />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-500 to-mint-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Launch?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of creators launching tokens with instant trading, 
              auto-minted NFTs, and sustainable rewards.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/launch"
                className="btn btn-lg bg-white text-pink-500 hover:bg-gray-100 inline-flex items-center"
              >
                <Rocket className="w-5 h-5 mr-2" />
                Launch Your Project
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/projects"
                className="btn btn-lg btn-outline border-white text-white hover:bg-white hover:text-pink-500"
              >
                Browse Projects
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}







