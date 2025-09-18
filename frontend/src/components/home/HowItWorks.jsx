import React from 'react'
import { motion } from 'framer-motion'
import { 
  Rocket, 
  Zap, 
  Coins, 
  Users, 
  ArrowRight,
  CheckCircle
} from 'lucide-react'

export const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      title: "Create Your Project",
      description: "Set up your token metadata, upload NFT collection, and configure launch parameters.",
      icon: Rocket,
      color: "from-pink-500 to-pink-600"
    },
    {
      number: 2,
      title: "Launch Instantly",
      description: "Deploy your token with DLMM pool for instant trading. No waiting, no delays.",
      icon: Zap,
      color: "from-mint-500 to-mint-600"
    },
    {
      number: 3,
      title: "Auto-Mint NFTs",
      description: "Holders automatically receive unique NFTs when they reach the threshold.",
      icon: Coins,
      color: "from-blue-500 to-blue-600"
    },
    {
      number: 4,
      title: "Earn Rewards",
      description: "Collect 1% platform fees from all trades. Bond your vault to claim rewards.",
      icon: Users,
      color: "from-purple-500 to-purple-600"
    }
  ]

  const features = [
    "Instant DLMM pool deployment",
    "Auto-minted compressed NFTs",
    "Telegram delivery system",
    "Creator rewards vault",
    "Real-time price updates",
    "No claiming required"
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Launch your token in minutes with our streamlined process. 
            No technical knowledge required.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-pink-200 to-mint-200 dark:from-gray-700 dark:to-gray-700 -z-10">
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-white dark:bg-gray-800 rounded-full border-2 border-pink-200 dark:border-gray-700"></div>
                  </div>
                )}

                <div className="text-center">
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${step.color} text-white mb-6 shadow-lg`}>
                    <Icon className="w-8 h-8" />
                  </div>

                  {/* Step Number */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {step.number}
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              What Makes Us Different
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Built for creators, by creators. Experience the future of token launches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center space-x-3"
              >
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}







