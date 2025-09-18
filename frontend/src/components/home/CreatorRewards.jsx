import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Zap,
  ArrowRight,
  Star,
  Coins,
  Shield
} from 'lucide-react'

export const CreatorRewards = () => {
  const rewards = [
    {
      icon: DollarSign,
      title: "1% Platform Fee",
      description: "Earn from every trade on your token's DLMM pool",
      value: "1%",
      color: "from-green-500 to-green-600"
    },
    {
      icon: TrendingUp,
      title: "Volume-Based Earnings",
      description: "Higher volume = higher rewards. Scale with your success",
      value: "∞",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Users,
      title: "Holder Rewards",
      description: "Reward your community with auto-minted NFTs",
      value: "Auto",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Zap,
      title: "Instant Payouts",
      description: "Claim your rewards anytime with bonded vault",
      value: "24/7",
      color: "from-yellow-500 to-yellow-600"
    }
  ]

  const stats = [
    { label: "Total Rewards Paid", value: "$125,000", icon: DollarSign },
    { label: "Active Creators", value: "456", icon: Users },
    { label: "Average Monthly", value: "$2,500", icon: TrendingUp },
    { label: "Success Rate", value: "94%", icon: Star }
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-pink-500 to-mint-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Creator Rewards
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Earn sustainable rewards from your token's trading volume. 
            The more your community trades, the more you earn.
          </p>
        </motion.div>

        {/* Rewards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {rewards.map((reward, index) => {
            const Icon = reward.icon
            return (
              <motion.div
                key={reward.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${reward.color} text-white mb-4 shadow-lg`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {reward.title}
                </h3>
                <p className="text-white/80 mb-4">
                  {reward.description}
                </p>
                <div className="text-3xl font-bold text-white">
                  {reward.value}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 rounded-full mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-white/80 text-sm">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Start Earning?
            </h3>
            <p className="text-white/80 mb-6 max-w-2xl mx-auto">
              Launch your token today and start earning from trading volume. 
              Bond your vault to unlock rewards and grow with your community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/launch"
                className="btn btn-lg bg-white text-pink-500 hover:bg-gray-100 inline-flex items-center justify-center"
              >
                <Rocket className="w-5 h-5 mr-2" />
                Launch Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/rewards"
                className="btn btn-lg btn-outline border-2 border-white text-white hover:bg-white hover:text-pink-500"
              >
                View Rewards
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}







