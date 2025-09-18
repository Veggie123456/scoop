import {
  createUmi,
  generateSigner,
  keypairIdentity,
  publicKey,
  some,
  none
} from '@metaplex-foundation/umi';
import {
  createUmi as createUmiBundlr,
  bundlrUploader
} from '@metaplex-foundation/umi-bundle-defaults';
import {
  createBubblegumTree,
  createMintV1,
  mintV1,
  findMerkleTreePda,
  findLeafAssetIdPda
} from '@metaplex-foundation/mpl-bubblegum';
import {
  createMetadataAccountV3,
  findMetadataPda
} from '@metaplex-foundation/mpl-token-metadata';
import { connection, platformWallet } from '../utils/solana.js';
import { logger } from '../utils/logger.js';
import Project from '../models/Project.js';
import NFT from '../models/NFT.js';

// Initialize UMI
const umi = createUmi(process.env.SOLANA_RPC_URL)
  .use(bundlrUploader({
    address: 'https://node1.bundlr.network',
    providerUrl: process.env.SOLANA_RPC_URL,
    timeout: 60000
  }))
  .use(keypairIdentity(platformWallet));

export class CNFTService {
  constructor() {
    this.merkleTrees = new Map(); // Cache for merkle trees
  }

  // Create a new cNFT collection
  async createCollection(projectId, collectionData) {
    try {
      const project = await Project.findById(projectId);
      if (!project) {
        throw new Error('Project not found');
      }

      // Create merkle tree for the collection
      const merkleTree = generateSigner(umi);
      const merkleTreePda = findMerkleTreePda(umi, {
        merkleTree: merkleTree.publicKey
      });

      // Create the merkle tree
      await createBubblegumTree(umi, {
        merkleTree,
        maxDepth: 14,
        maxBufferSize: 64,
        canopyDepth: 0
      }).sendAndConfirm(umi);

      // Upload collection metadata
      const collectionMetadata = {
        name: collectionData.name,
        symbol: collectionData.symbol,
        description: collectionData.description,
        image: collectionData.image,
        attributes: [],
        properties: {
          files: [{
            uri: collectionData.image,
            type: 'image/png'
          }],
          category: 'image'
        }
      };

      const metadataUri = await umi.uploader.uploadJson(collectionMetadata);
      logger.info('Collection metadata uploaded:', { metadataUri });

      // Create collection metadata account
      const collectionMetadataPda = findMetadataPda(umi, {
        mint: merkleTree.publicKey
      });

      await createMetadataAccountV3(umi, {
        metadata: collectionMetadataPda,
        mint: merkleTree.publicKey,
        mintAuthority: umi.identity,
        payer: umi.identity,
        updateAuthority: umi.identity,
        data: {
          name: collectionData.name,
          symbol: collectionData.symbol,
          uri: metadataUri,
          sellerFeeBasisPoints: 0,
          creators: some([{
            address: umi.identity.publicKey,
            verified: true,
            share: 100
          }]),
          collection: none(),
          uses: none()
        },
        isMutable: true,
        collectionDetails: none()
      }).sendAndConfirm(umi);

      // Update project with collection info
      project.nftCollection.collectionMint = merkleTree.publicKey.toString();
      project.nftCollection.collectionMetadata = collectionMetadata;
      await project.save();

      // Cache merkle tree info
      this.merkleTrees.set(projectId.toString(), {
        merkleTree: merkleTree.publicKey.toString(),
        merkleTreePda: merkleTreePda.toString(),
        maxDepth: 14,
        maxBufferSize: 64
      });

      logger.info('cNFT Collection created:', {
        projectId,
        merkleTree: merkleTree.publicKey.toString(),
        metadataUri
      });

      return {
        collectionMint: merkleTree.publicKey.toString(),
        merkleTreePda: merkleTreePda.toString(),
        metadataUri
      };
    } catch (error) {
      logger.error('Error creating cNFT collection:', error);
      throw error;
    }
  }

  // Generate NFT metadata based on type
  async generateNFTMetadata(projectId, owner, tokenBalance, nftType, layers = []) {
    try {
      const project = await Project.findById(projectId);
      if (!project) {
        throw new Error('Project not found');
      }

      let metadata;
      let attributes = [];

      if (nftType === 'single_image') {
        // Single image NFT
        metadata = {
          name: `${project.tokenMetadata.name} #${Date.now()}`,
          symbol: project.nftCollection.collectionMetadata.symbol,
          description: `Hold ${tokenBalance} ${project.tokenMetadata.symbol} tokens to earn this NFT`,
          image: project.nftCollection.collectionMetadata.image,
          attributes: [
            { trait_type: 'Token Balance', value: tokenBalance.toString() },
            { trait_type: 'Project', value: project.tokenMetadata.name },
            { trait_type: 'Rarity', value: this.calculateRarity(tokenBalance) }
          ]
        };
      } else if (nftType === 'layer_builder') {
        // Layer-based NFT
        const selectedLayers = this.selectLayers(layers);
        const image = await this.generateLayeredImage(selectedLayers);
        
        metadata = {
          name: `${project.tokenMetadata.name} #${Date.now()}`,
          symbol: project.nftCollection.collectionMetadata.symbol,
          description: `Hold ${tokenBalance} ${project.tokenMetadata.symbol} tokens to earn this NFT`,
          image: image,
          attributes: selectedLayers.map(layer => ({
            trait_type: layer.name,
            value: layer.name,
            rarity: layer.rarity
          }))
        };
      }

      return metadata;
    } catch (error) {
      logger.error('Error generating NFT metadata:', error);
      throw error;
    }
  }

  // Mint a cNFT to a user
  async mintCNFT(projectId, owner, tokenBalance) {
    try {
      const project = await Project.findById(projectId);
      if (!project) {
        throw new Error('Project not found');
      }

      // Check if user already has an NFT for this project
      const existingNFT = await NFT.findOne({
        project: projectId,
        owner,
        status: { $ne: 'burned' }
      });

      if (existingNFT) {
        logger.info('User already has NFT for this project:', { projectId, owner });
        return existingNFT;
      }

      // Get merkle tree info
      const merkleTreeInfo = this.merkleTrees.get(projectId.toString());
      if (!merkleTreeInfo) {
        throw new Error('Merkle tree not found for project');
      }

      // Generate NFT metadata
      const metadata = await this.generateNFTMetadata(
        projectId,
        owner,
        tokenBalance,
        project.nftCollection.nftType,
        project.nftCollection.layers
      );

      // Upload metadata to IPFS/Arweave
      const metadataUri = await umi.uploader.uploadJson(metadata);
      logger.info('NFT metadata uploaded:', { metadataUri });

      // Create leaf asset ID
      const leafAssetId = findLeafAssetIdPda(umi, {
        merkleTree: publicKey(merkleTreeInfo.merkleTree),
        leafIndex: project.nftCollection.minted
      });

      // Mint the cNFT
      await mintV1(umi, {
        leafOwner: publicKey(owner),
        merkleTree: publicKey(merkleTreeInfo.merkleTree),
        metadata: {
          name: metadata.name,
          symbol: metadata.symbol,
          uri: metadataUri,
          sellerFeeBasisPoints: 0,
          creators: some([{
            address: umi.identity.publicKey,
            verified: true,
            share: 100
          }]),
          collection: none(),
          uses: none()
        }
      }).sendAndConfirm(umi);

      // Create NFT record in database
      const nft = new NFT({
        project: projectId,
        owner,
        mint: leafAssetId.toString(),
        metadata: {
          name: metadata.name,
          symbol: metadata.symbol,
          description: metadata.description,
          image: metadata.image,
          attributes: metadata.attributes,
          properties: {
            files: [{
              uri: metadata.image,
              type: 'image/png'
            }],
            category: 'image'
          }
        },
        compressedNFT: {
          leafIndex: project.nftCollection.minted,
          merkleTree: merkleTreeInfo.merkleTree,
          proof: [], // Would be populated by actual proof
          root: merkleTreeInfo.merkleTreePda
        },
        tokenBalance,
        status: 'minted'
      });

      await nft.save();

      // Update project stats
      project.nftCollection.minted += 1;
      project.stats.nftMints += 1;
      await project.save();

      logger.info('cNFT minted successfully:', {
        projectId,
        owner,
        mint: leafAssetId.toString(),
        leafIndex: project.nftCollection.minted - 1
      });

      return nft;
    } catch (error) {
      logger.error('Error minting cNFT:', error);
      throw error;
    }
  }

  // Calculate rarity based on token balance
  calculateRarity(tokenBalance) {
    if (tokenBalance >= 1000) return 'Legendary';
    if (tokenBalance >= 500) return 'Epic';
    if (tokenBalance >= 100) return 'Rare';
    if (tokenBalance >= 10) return 'Uncommon';
    return 'Common';
  }

  // Select layers for layer-based NFTs
  selectLayers(layers) {
    const selectedLayers = [];
    
    for (const layer of layers) {
      const random = Math.random() * 100;
      if (random <= layer.rarity) {
        selectedLayers.push(layer);
      }
    }
    
    return selectedLayers;
  }

  // Generate layered image (placeholder - would use actual image processing)
  async generateLayeredImage(layers) {
    // This would use canvas or sharp to composite layers
    // For now, return the first layer's image
    return layers[0]?.image || 'https://via.placeholder.com/512x512';
  }

  // Get NFT by mint address
  async getNFTByMint(mint) {
    try {
      const nft = await NFT.findOne({ mint }).populate('project');
      return nft;
    } catch (error) {
      logger.error('Error getting NFT by mint:', error);
      throw error;
    }
  }

  // Get user's NFTs
  async getUserNFTs(owner, limit = 20) {
    try {
      const nfts = await NFT.find({ owner, status: { $ne: 'burned' } })
        .populate('project', 'tokenMetadata nftCollection')
        .sort({ mintedAt: -1 })
        .limit(limit);
      
      return nfts;
    } catch (error) {
      logger.error('Error getting user NFTs:', error);
      throw error;
    }
  }

  // Update NFT token balance
  async updateNFTBalance(mint, newBalance) {
    try {
      const nft = await NFT.findOne({ mint });
      if (!nft) {
        throw new Error('NFT not found');
      }

      nft.tokenBalance = newBalance;
      nft.isEligible = newBalance >= process.env.MIN_TOKEN_HOLDING;
      
      // If balance drops below minimum, mark as ineligible
      if (newBalance < process.env.MIN_TOKEN_HOLDING) {
        nft.isEligible = false;
      }

      await nft.save();
      return nft;
    } catch (error) {
      logger.error('Error updating NFT balance:', error);
      throw error;
    }
  }
}

export default new CNFTService();


