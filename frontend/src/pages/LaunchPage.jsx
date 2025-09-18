import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'
import { useWallet } from '@solana/wallet-adapter-react'
import { apiService } from '../services/api'
import toast from 'react-hot-toast'
import { 
  Rocket, 
  Upload, 
  Image, 
  Coins, 
  Settings,
  CheckCircle,
  AlertCircle,
  Loader
} from 'lucide-react'
import { ProjectForm } from '../components/launch/ProjectForm'
import { NFTCollectionForm } from '../components/launch/NFTCollectionForm'
import { LaunchSummary } from '../components/launch/LaunchSummary'
import { LaunchProgress } from '../components/launch/LaunchProgress'

export const LaunchPage = () => {
  const { user, isAuthenticated } = useAuth()
  const { publicKey, connected } = useWallet()
  const [currentStep, setCurrentStep] = useState(1)
  const [isLaunching, setIsLaunching] = useState(false)
  const [launchData, setLaunchData] = useState(null)
  const [launchResult, setLaunchResult] = useState(null)

  const steps = [
    { id: 1, title: 'Token Details', description: 'Basic token information' },
    { id: 2, title: 'NFT Collection', description: 'Configure NFT collection' },
    { id: 3, title: 'Review & Launch', description: 'Final review and launch' }
  ]

  const handleStepComplete = (stepData) => {
    setLaunchData(prev => ({ ...prev, ...stepData }))
    setCurrentStep(prev => prev + 1)
  }

  const handleLaunch = async (finalData) => {
    if (!connected || !publicKey) {
      toast.error('Please connect your wallet first')
      return
    }

    setIsLaunching(true)
    try {
      const projectData = {
        ...launchData,
        ...finalData,
        creatorWallet: publicKey.toString()
      }

      const result = await apiService.launchProject(projectData)
      setLaunchResult(result.data)
      setCurrentStep(4) // Success step
      toast.success('Project launched successfully!')
    } catch (error) {
      console.error('Launch error:', error)
      toast.error(error.response?.data?.error || 'Failed to launch project')
    } finally {
      setIsLaunching(false)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const handleRestart = () => {
    setCurrentStep(1)
    setLaunchData(null)
    setLaunchResult(null)
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="text-center">
          <Rocket className="w-16 h-16 text-pink-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Connect Your Wallet
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Please connect your wallet to launch a project
          </p>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Use the wallet connect button in the header
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-mint-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Launch Your Project
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Create a token with instant DLMM trading and auto-minted NFTs. 
            Launch in minutes, not hours.
          </p>
        </motion.div>

        {/* Progress Steps */}
        <LaunchProgress 
          steps={steps} 
          currentStep={currentStep} 
          onStepClick={setCurrentStep}
        />

        {/* Launch Content */}
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-8"
        >
          {currentStep === 1 && (
            <ProjectForm 
              onComplete={handleStepComplete}
              initialData={launchData}
            />
          )}
          
          {currentStep === 2 && (
            <NFTCollectionForm 
              onComplete={handleStepComplete}
              onBack={handleBack}
              initialData={launchData}
            />
          )}
          
          {currentStep === 3 && (
            <LaunchSummary 
              data={launchData}
              onLaunch={handleLaunch}
              onBack={handleBack}
              isLaunching={isLaunching}
            />
          )}
          
          {currentStep === 4 && launchResult && (
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle className="w-10 h-10 text-green-500" />
              </motion.div>
              
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Project Launched Successfully!
              </h2>
              
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                Your token is now live and trading on the DLMM pool. 
                NFTs will be auto-minted to holders.
              </p>
              
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 mb-8 text-left">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                  Project Details
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Token:</span>
                    <span className="font-mono">{launchResult.project?.tokenMetadata?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Symbol:</span>
                    <span className="font-mono">{launchResult.project?.tokenMetadata?.symbol}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Pool Address:</span>
                    <span className="font-mono text-xs">{launchResult.project?.dlmmPool?.poolAddress?.slice(0, 8)}...</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Collection:</span>
                    <span className="font-mono text-xs">{launchResult.collectionInfo?.collectionMint?.slice(0, 8)}...</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`/project/${launchResult.project?._id}`}
                  className="btn btn-primary inline-flex items-center"
                >
                  View Project
                </a>
                <button
                  onClick={handleRestart}
                  className="btn btn-outline"
                >
                  Launch Another
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}







