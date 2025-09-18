import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { useDropzone } from 'react-dropzone'
import { 
  Upload, 
  Image, 
  AlertCircle, 
  CheckCircle,
  X,
  Plus,
  Trash2,
  Palette
} from 'lucide-react'

export const NFTCollectionForm = ({ onComplete, onBack, initialData }) => {
  const [nftType, setNftType] = useState(initialData?.nftCollection?.nftType || 'single_image')
  const [layers, setLayers] = useState(initialData?.nftCollection?.layers || [])
  const [collectionImage, setCollectionImage] = useState(initialData?.nftCollection?.collectionMetadata?.image || '')

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm({
    defaultValues: {
      nftCollection: {
        nftType: initialData?.nftCollection?.nftType || 'single_image',
        collectionMetadata: {
          name: initialData?.nftCollection?.collectionMetadata?.name || '',
          symbol: initialData?.nftCollection?.collectionMetadata?.symbol || '',
          description: initialData?.nftCollection?.collectionMetadata?.description || '',
          image: initialData?.nftCollection?.collectionMetadata?.image || ''
        },
        layers: initialData?.nftCollection?.layers || []
      }
    }
  })

  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setCollectionImage(e.target.result)
        setValue('nftCollection.collectionMetadata.image', e.target.result)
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

  const addLayer = () => {
    const newLayer = {
      id: Date.now(),
      name: '',
      rarity: 50,
      image: '',
      exclusionRules: []
    }
    setLayers([...layers, newLayer])
  }

  const updateLayer = (id, field, value) => {
    setLayers(layers.map(layer => 
      layer.id === id ? { ...layer, [field]: value } : layer
    ))
  }

  const removeLayer = (id) => {
    setLayers(layers.filter(layer => layer.id !== id))
  }

  const onLayerImageDrop = (layerId, acceptedFiles) => {
    const file = acceptedFiles[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        updateLayer(layerId, 'image', e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const onSubmit = (data) => {
    const formData = {
      ...data,
      nftCollection: {
        ...data.nftCollection,
        layers: layers
      }
    }
    onComplete(formData)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        NFT Collection
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* NFT Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
            NFT Type *
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setNftType('single_image')}
              className={`p-4 rounded-lg border-2 transition-all ${
                nftType === 'single_image'
                  ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20'
                  : 'border-gray-300 dark:border-gray-600 hover:border-pink-300'
              }`}
            >
              <Image className="w-8 h-8 mx-auto mb-2 text-pink-500" />
              <h3 className="font-medium text-gray-900 dark:text-white">Single Image</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                One artwork for all NFTs
              </p>
            </button>
            
            <button
              type="button"
              onClick={() => setNftType('layer_builder')}
              className={`p-4 rounded-lg border-2 transition-all ${
                nftType === 'layer_builder'
                  ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20'
                  : 'border-gray-300 dark:border-gray-600 hover:border-pink-300'
              }`}
            >
              <Palette className="w-8 h-8 mx-auto mb-2 text-pink-500" />
              <h3 className="font-medium text-gray-900 dark:text-white">Layer Builder</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Multiple layers with rarity
              </p>
            </button>
          </div>
        </div>

        {/* Collection Metadata */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">
            Collection Details
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Collection Name *
              </label>
              <input
                {...register('nftCollection.collectionMetadata.name', { 
                  required: 'Collection name is required',
                  maxLength: { value: 32, message: 'Name must be less than 32 characters' }
                })}
                className="input w-full"
                placeholder="e.g., My Awesome NFTs"
              />
              {errors.nftCollection?.collectionMetadata?.name && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.nftCollection.collectionMetadata.name.message}
                </p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Collection Symbol *
              </label>
              <input
                {...register('nftCollection.collectionMetadata.symbol', { 
                  required: 'Collection symbol is required',
                  maxLength: { value: 10, message: 'Symbol must be less than 10 characters' },
                  pattern: {
                    value: /^[A-Z0-9]+$/,
                    message: 'Symbol must contain only uppercase letters and numbers'
                  }
                })}
                className="input w-full"
                placeholder="e.g., MAN"
                style={{ textTransform: 'uppercase' }}
              />
              {errors.nftCollection?.collectionMetadata?.symbol && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {errors.nftCollection.collectionMetadata.symbol.message}
                </p>
              )}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Collection Description
            </label>
            <textarea
              {...register('nftCollection.collectionMetadata.description', {
                maxLength: { value: 500, message: 'Description must be less than 500 characters' }
              })}
              rows={3}
              className="input w-full resize-none"
              placeholder="Describe your NFT collection..."
            />
          </div>
        </div>

        {/* Collection Image */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Collection Image *
          </label>
          
          {collectionImage ? (
            <div className="relative">
              <img
                src={collectionImage}
                alt="Collection preview"
                className="w-32 h-32 object-cover rounded-lg border border-gray-300 dark:border-gray-600"
              />
              <button
                type="button"
                onClick={() => {
                  setCollectionImage('')
                  setValue('nftCollection.collectionMetadata.image', '')
                }}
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
                {isDragActive ? 'Drop the image here' : 'Drag & drop collection image'}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500">
                PNG, JPG, GIF up to 5MB
              </p>
            </div>
          )}
        </div>

        {/* Layer Builder */}
        {nftType === 'layer_builder' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                Layers
              </h3>
              <button
                type="button"
                onClick={addLayer}
                className="btn btn-outline btn-sm inline-flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Layer
              </button>
            </div>
            
            <div className="space-y-4">
              {layers.map((layer, index) => (
                <div key={layer.id} className="border border-gray-300 dark:border-gray-600 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium text-gray-900 dark:text-white">
                      Layer {index + 1}
                    </h4>
                    <button
                      type="button"
                      onClick={() => removeLayer(layer.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Name
                      </label>
                      <input
                        value={layer.name}
                        onChange={(e) => updateLayer(layer.id, 'name', e.target.value)}
                        className="input w-full"
                        placeholder="e.g., Background"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Rarity (%)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="100"
                        value={layer.rarity}
                        onChange={(e) => updateLayer(layer.id, 'rarity', parseInt(e.target.value))}
                        className="input w-full"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Image
                      </label>
                      <div
                        {...getRootProps()}
                        className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 text-center cursor-pointer hover:border-pink-500 transition-colors"
                      >
                        <input {...getInputProps()} />
                        {layer.image ? (
                          <img
                            src={layer.image}
                            alt="Layer preview"
                            className="w-16 h-16 object-cover rounded mx-auto mb-2"
                          />
                        ) : (
                          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        )}
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          {layer.image ? 'Change' : 'Upload'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {layers.length === 0 && (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No layers added yet. Click "Add Layer" to get started.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex justify-between pt-6">
          <button
            type="button"
            onClick={onBack}
            className="btn btn-outline"
          >
            Back
          </button>
          
          <button
            type="submit"
            className="btn btn-primary inline-flex items-center"
          >
            Continue to Review
            <CheckCircle className="w-5 h-5 ml-2" />
          </button>
        </div>
      </form>
    </motion.div>
  )
}







