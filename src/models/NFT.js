import mongoose from 'mongoose';

const nftSchema = new mongoose.Schema({
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true,
    index: true
  },
  owner: {
    type: String,
    required: true,
    index: true
  },
  mint: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  metadata: {
    name: {
      type: String,
      required: true
    },
    symbol: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    image: {
      type: String,
      required: true
    },
    attributes: [{
      trait_type: String,
      value: String,
      rarity: Number
    }],
    properties: {
      files: [{
        uri: String,
        type: String
      }],
      category: {
        type: String,
        default: 'image'
      }
    }
  },
  compressedNFT: {
    leafIndex: {
      type: Number,
      required: true
    },
    merkleTree: {
      type: String,
      required: true
    },
    proof: [String],
    root: {
      type: String,
      required: true
    }
  },
  rarity: {
    score: {
      type: Number,
      default: 0
    },
    rank: {
      type: Number,
      default: 0
    },
    tier: {
      type: String,
      enum: ['common', 'uncommon', 'rare', 'epic', 'legendary'],
      default: 'common'
    }
  },
  status: {
    type: String,
    enum: ['minting', 'minted', 'transferred', 'burned'],
    default: 'minting',
    index: true
  },
  mintedAt: {
    type: Date,
    default: null
  },
  transferredAt: {
    type: Date,
    default: null
  },
  burnedAt: {
    type: Date,
    default: null
  },
  tokenBalance: {
    type: Number,
    default: 0
  },
  isEligible: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes
nftSchema.index({ project: 1 });
nftSchema.index({ owner: 1 });
nftSchema.index({ mint: 1 });
nftSchema.index({ status: 1 });
nftSchema.index({ 'rarity.score': -1 });
nftSchema.index({ mintedAt: -1 });

// Virtual for public NFT data
nftSchema.virtual('publicData').get(function() {
  return {
    id: this._id,
    project: this.project,
    owner: this.owner,
    mint: this.mint,
    metadata: this.metadata,
    rarity: this.rarity,
    status: this.status,
    mintedAt: this.mintedAt,
    tokenBalance: this.tokenBalance,
    isEligible: this.isEligible
  };
});

// Methods
nftSchema.methods.updateStatus = function(status) {
  this.status = status;
  
  switch (status) {
    case 'minted':
      this.mintedAt = new Date();
      break;
    case 'transferred':
      this.transferredAt = new Date();
      break;
    case 'burned':
      this.burnedAt = new Date();
      break;
  }
  
  return this.save();
};

nftSchema.methods.updateTokenBalance = function(balance) {
  this.tokenBalance = balance;
  this.isEligible = balance >= process.env.MIN_TOKEN_HOLDING;
  return this.save();
};

nftSchema.methods.calculateRarity = function() {
  // Calculate rarity based on attributes
  let score = 0;
  this.metadata.attributes.forEach(attr => {
    if (attr.rarity) {
      score += attr.rarity;
    }
  });
  
  this.rarity.score = score;
  
  // Determine tier based on score
  if (score >= 90) this.rarity.tier = 'legendary';
  else if (score >= 70) this.rarity.tier = 'epic';
  else if (score >= 50) this.rarity.tier = 'rare';
  else if (score >= 30) this.rarity.tier = 'uncommon';
  else this.rarity.tier = 'common';
  
  return this.save();
};

// Static methods
nftSchema.statics.findByOwner = function(owner, limit = 20) {
  return this.find({ owner, status: { $ne: 'burned' } })
    .populate('project', 'tokenMetadata nftCollection')
    .sort({ mintedAt: -1 })
    .limit(limit);
};

nftSchema.statics.findByProject = function(projectId, limit = 20) {
  return this.find({ project: projectId })
    .populate('project', 'tokenMetadata nftCollection')
    .sort({ mintedAt: -1 })
    .limit(limit);
};

nftSchema.statics.findEligibleForMinting = function(projectId, owner) {
  return this.findOne({ 
    project: projectId, 
    owner, 
    status: 'minting',
    isEligible: true 
  });
};

nftSchema.statics.getRarityLeaderboard = function(projectId, limit = 10) {
  return this.find({ project: projectId, status: 'minted' })
    .sort({ 'rarity.score': -1 })
    .limit(limit);
};

export default mongoose.model('NFT', nftSchema);

