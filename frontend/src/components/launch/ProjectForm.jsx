import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { useDropzone } from 'react-dropzone'
import { 
  Upload, 
  Image, 
  AlertCircle, 
  CheckCircle,
  X
} from 'lucide-react'

export const ProjectForm = ({ onComplete, initialData }) => {
  const [uploadedImage, setUploadedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(initialData?.tokenMetadata?.image || '')

  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm({
    defaultValues: {
      tokenMetadata: {
        name: initialData?.tokenMetadata?.name || '',
        symbol: initialData?.tokenMetadata?.symbol || '',
        description: initialData?.tokenMetadata?.description || '',
        image: initialData?.tokenMetadata?.image || ''
      },
      supply: {
        total: initialData?.supply?.total || 500
      },
      metadata: {
        tags: initialData?.metadata?.tags || [],
        website: initialData?.metadata?.website || '',
        twitter: initialData?.metadata?.twitter || '',
        discord: initialData?.metadata?.discord || ''
      }
    }
  })

  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0]
    if (file) {
      setUploadedImage(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target.result)
        setValue('tokenMetadata.image', e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024 // 5MB
  })

  const removeImage = () => {
    setUploadedImage(null)
    setImagePreview('')
    setValue('tokenMetadata.image', '')
  }

  const onSubmit = (data) => {
    onComplete(data)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Token Details
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Token Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Token Name *
          </label>
          <input
            {...register('tokenMetadata.name', { 
              required: 'Token name is required',
              minLength: { value: 1, message: 'Name must be at least 1 character' },
              maxLength: { value: 32, message: 'Name must be less than 32 characters' }
            })}
            className="input w-full"
            placeholder="e.g., My Awesome Token"
          />
          {errors.tokenMetadata?.name && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.tokenMetadata.name.message}
            </p>
          )}
        </div>

        {/* Token Symbol */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Token Symbol *
          </label>
          <input
            {...register('tokenMetadata.symbol', { 
              required: 'Token symbol is required',
              minLength: { value: 1, message: 'Symbol must be at least 1 character' },
              maxLength: { value: 10, message: 'Symbol must be less than 10 characters' },
              pattern: {
                value: /^[A-Z0-9]+$/,
                message: 'Symbol must contain only uppercase letters and numbers'
              }
            })}
            className="input w-full"
            placeholder="e.g., MAT"
            style={{ textTransform: 'uppercase' }}
          />
          {errors.tokenMetadata?.symbol && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.tokenMetadata.symbol.message}
            </p>
          )}
        </div>

        {/* Token Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Description
          </label>
          <textarea
            {...register('tokenMetadata.description', {
              maxLength: { value: 500, message: 'Description must be less than 500 characters' }
            })}
            rows={4}
            className="input w-full resize-none"
            placeholder="Describe your token and its purpose..."
          />
          {errors.tokenMetadata?.description && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.tokenMetadata.description.message}
            </p>
          )}
        </div>

        {/* Token Image */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Token Image *
          </label>
          
          {imagePreview ? (
            <div className="relative">
              <img
                src={imagePreview}
                alt="Token preview"
                className="w-32 h-32 object-cover rounded-lg border border-gray-300 dark:border-gray-600"
              />
              <button
                type="button"
                onClick={removeImage}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                isDragActive
                  ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20'
                  : 'border-gray-300 dark:border-gray-600 hover:border-pink-500 hover:bg-pink-50 dark:hover:bg-pink-900/20'
              }`}
            >
              <input {...getInputProps()} />
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 mb-2">
                {isDragActive ? 'Drop the image here' : 'Drag & drop an image, or click to select'}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                PNG, JPG, GIF up to 5MB
              </p>
            </div>
          )}
          
          {errors.tokenMetadata?.image && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.tokenMetadata.image.message}
            </p>
          )}
        </div>

        {/* Supply */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Total Supply *
          </label>
          <select
            {...register('supply.total', { required: 'Supply is required' })}
            className="input w-full"
          >
            <option value={200}>200 tokens</option>
            <option value={500}>500 tokens</option>
            <option value={750}>750 tokens</option>
            <option value={1000}>1,000 tokens</option>
          </select>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Higher supply = more potential holders and NFT mints
          </p>
        </div>

        {/* Social Links */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            Social Links (Optional)
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Website
              </label>
              <input
                {...register('metadata.website', {
                  pattern: {
                    value: /^https?:\/\/.+/,
                    message: 'Please enter a valid URL'
                  }
                })}
                type="url"
                className="input w-full"
                placeholder="https://yourwebsite.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Twitter
              </label>
              <input
                {...register('metadata.twitter', {
                  pattern: {
                    value: /^@?[a-zA-Z0-9_]+$/,
                    message: 'Please enter a valid Twitter handle'
                  }
                })}
                className="input w-full"
                placeholder="@yourhandle"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Discord
              </label>
              <input
                {...register('metadata.discord')}
                className="input w-full"
                placeholder="Discord server invite"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-6">
          <button
            type="submit"
            className="btn btn-primary btn-lg inline-flex items-center"
          >
            Continue to NFT Collection
            <CheckCircle className="w-5 h-5 ml-2" />
          </button>
        </div>
      </form>
    </motion.div>
  )
}







