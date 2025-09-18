import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';
import { createBundlrUploader } from '@metaplex-foundation/umi-uploader-bundlr';
import { createIrfUploader } from '@metaplex-foundation/umi-uploader-ipfs';
import { logger } from '../utils/logger.js';

export class MetadataService {
  constructor() {
    this.umi = createUmi(process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com');
    this.initializeUploaders();
  }

  initializeUploaders() {
    try {
      // Initialize Bundlr uploader for Arweave
      if (process.env.BUNDLR_PRIVATE_KEY) {
        this.bundlrUploader = createBundlrUploader(this.umi, {
          address: 'https://node1.bundlr.network',
          currency: 'sol',
          identity: this.umi.identity
        });
      }

      // Initialize IPFS uploader
      this.ipfsUploader = createIrfUploader(this.umi, {
        endpoint: process.env.IPFS_GATEWAY || 'https://ipfs.io/ipfs'
      });

      logger.info('Metadata uploaders initialized');
    } catch (error) {
      logger.error('Error initializing uploaders:', error);
    }
  }

  /**
   * Upload token metadata to IPFS/Arweave
   * @param {Object} metadata - Token metadata object
   * @param {string} type - Upload type ('ipfs' or 'arweave')
   * @returns {Promise<string>} Metadata URI
   */
  async uploadMetadata(metadata, type = 'ipfs') {
    try {
      logger.info('Uploading metadata:', { type, metadata });

      let uri;
      
      if (type === 'arweave' && this.bundlrUploader) {
        uri = await this.bundlrUploader.upload(metadata);
      } else {
        // Default to IPFS
        uri = await this.ipfsUploader.upload(metadata);
      }

      logger.info('Metadata uploaded successfully:', { uri });
      return uri;
    } catch (error) {
      logger.error('Error uploading metadata:', error);
      throw new Error(`Failed to upload metadata: ${error.message}`);
    }
  }

  /**
   * Create token metadata object
   * @param {Object} tokenData - Token data
   * @returns {Object} Metadata object
   */
  createTokenMetadata(tokenData) {
    const {
      name,
      symbol,
      description,
      image,
      decimals = 9,
      website,
      twitter,
      discord,
      telegram
    } = tokenData;

    const metadata = {
      name,
      symbol,
      description,
      image,
      decimals,
      attributes: [
        {
          trait_type: 'Decimals',
          value: decimals.toString()
        }
      ],
      properties: {
        files: [
          {
            uri: image,
            type: 'image/png'
          }
        ],
        category: 'image'
      }
    };

    // Add social links if provided
    if (website) {
      metadata.website = website;
    }
    if (twitter) {
      metadata.twitter = twitter;
    }
    if (discord) {
      metadata.discord = discord;
    }
    if (telegram) {
      metadata.telegram = telegram;
    }

    return metadata;
  }

  /**
   * Create NFT collection metadata
   * @param {Object} collectionData - Collection data
   * @returns {Object} Collection metadata object
   */
  createCollectionMetadata(collectionData) {
    const {
      name,
      symbol,
      description,
      image,
      website,
      twitter,
      discord,
      telegram,
      totalSupply
    } = collectionData;

    const metadata = {
      name,
      symbol,
      description,
      image,
      attributes: [
        {
          trait_type: 'Total Supply',
          value: totalSupply.toString()
        }
      ],
      properties: {
        files: [
          {
            uri: image,
            type: 'image/png'
          }
        ],
        category: 'image'
      }
    };

    // Add social links if provided
    if (website) {
      metadata.website = website;
    }
    if (twitter) {
      metadata.twitter = twitter;
    }
    if (discord) {
      metadata.discord = discord;
    }
    if (telegram) {
      metadata.telegram = telegram;
    }

    return metadata;
  }

  /**
   * Upload token metadata and return URI
   * @param {Object} tokenData - Token data
   * @param {string} uploadType - Upload type ('ipfs' or 'arweave')
   * @returns {Promise<string>} Metadata URI
   */
  async uploadTokenMetadata(tokenData, uploadType = 'ipfs') {
    try {
      const metadata = this.createTokenMetadata(tokenData);
      const uri = await this.uploadMetadata(metadata, uploadType);
      
      logger.info('Token metadata uploaded:', { uri, tokenData });
      return uri;
    } catch (error) {
      logger.error('Error uploading token metadata:', error);
      throw error;
    }
  }

  /**
   * Upload collection metadata and return URI
   * @param {Object} collectionData - Collection data
   * @param {string} uploadType - Upload type ('ipfs' or 'arweave')
   * @returns {Promise<string>} Metadata URI
   */
  async uploadCollectionMetadata(collectionData, uploadType = 'ipfs') {
    try {
      const metadata = this.createCollectionMetadata(collectionData);
      const uri = await this.uploadMetadata(metadata, uploadType);
      
      logger.info('Collection metadata uploaded:', { uri, collectionData });
      return uri;
    } catch (error) {
      logger.error('Error uploading collection metadata:', error);
      throw error;
    }
  }

  /**
   * Validate metadata object
   * @param {Object} metadata - Metadata object to validate
   * @returns {Object} Validation result
   */
  validateMetadata(metadata) {
    const errors = [];
    const warnings = [];

    // Required fields
    if (!metadata.name || metadata.name.length === 0) {
      errors.push('Name is required');
    } else if (metadata.name.length > 32) {
      errors.push('Name must be 32 characters or less');
    }

    if (!metadata.symbol || metadata.symbol.length === 0) {
      errors.push('Symbol is required');
    } else if (metadata.symbol.length > 10) {
      errors.push('Symbol must be 10 characters or less');
    }

    if (!metadata.description || metadata.description.length === 0) {
      errors.push('Description is required');
    } else if (metadata.description.length > 500) {
      errors.push('Description must be 500 characters or less');
    }

    if (!metadata.image || metadata.image.length === 0) {
      errors.push('Image is required');
    } else if (!this.isValidUrl(metadata.image)) {
      errors.push('Image must be a valid URL');
    }

    // Optional validations
    if (metadata.website && !this.isValidUrl(metadata.website)) {
      warnings.push('Website URL format may be invalid');
    }

    if (metadata.twitter && !this.isValidTwitterUrl(metadata.twitter)) {
      warnings.push('Twitter URL format may be invalid');
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }

  /**
   * Check if URL is valid
   * @param {string} url - URL to validate
   * @returns {boolean} Is valid URL
   */
  isValidUrl(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Check if Twitter URL is valid
   * @param {string} url - Twitter URL to validate
   * @returns {boolean} Is valid Twitter URL
   */
  isValidTwitterUrl(url) {
    try {
      const urlObj = new URL(url);
      return urlObj.hostname === 'twitter.com' || urlObj.hostname === 'x.com';
    } catch {
      return false;
    }
  }
}

export default new MetadataService();



