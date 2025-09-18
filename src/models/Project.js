import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Profile',
    required: true,
    index: true
  },
  tokenMint: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  tokenMetadata: {
    name: {
      type: String,
      required: true,
      maxlength: 32
    },
    symbol: {
      type: String,
      required: true,
      maxlength: 10
    },
    description: {
      type: String,
      maxlength: 500
    },
    image: {
      type: String,
      required: true
    },
    decimals: {
      type: Number,
      default: 9
    }
  },
  supply: {
    total: {
      type: Number,
      required: true
    },
    circulating: {
      type: Number,
      default: 0
    }
  },
  dlmmPool: {
    poolAddress: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    baseToken: {
      type: String,
      required: true
    },
    quoteToken: {
      type: String,
      required: true
    },
    binStep: {
      type: Number,
      required: true
    },
    activeId: {
      type: Number,
      default: 0
    },
    liquidity: {
      type: Number,
      default: 0
    }
  },
  nftCollection: {
    collectionMint: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    collectionMetadata: {
      name: String,
      symbol: String,
      description: String,
      image: String
    },
    nftType: {
      type: String,
      enum: ['single_image', 'layer_builder'],
      required: true
    },
    layers: [{
      name: String,
      rarity: Number,
      image: String,
      exclusionRules: [String]
    }],
    totalSupply: {
      type: Number,
      default: 0
    },
    minted: {
      type: Number,
      default: 0
    }
  },
  pricing: {
    launchPrice: {
      type: Number,
      required: true
    },
    currentPrice: {
      type: Number,
      default: 0
    },
    marketCap: {
      type: Number,
      default: 0
    },
    volume24h: {
      type: Number,
      default: 0
    }
  },
  fees: {
    launchFee: {
      type: Number,
      required: true
    },
    platformFee: {
      type: Number,
      required: true
    },
    totalFeesCollected: {
      type: Number,
      default: 0
    }
  },
  status: {
    type: String,
    enum: ['draft', 'launched', 'graduated', 'paused', 'cancelled'],
    default: 'draft',
    index: true
  },
  graduation: {
    isGraduated: {
      type: Boolean,
      default: false
    },
    graduatedAt: {
      type: Date,
      default: null
    },
    graduationMcap: {
      type: Number,
      default: null
    }
  },
  stats: {
    holders: {
      type: Number,
      default: 0
    },
    transactions: {
      type: Number,
      default: 0
    },
    volume: {
      type: Number,
      default: 0
    },
    nftMints: {
      type: Number,
      default: 0
    }
  },
  launchDate: {
    type: Date,
    default: null
  },
  metadata: {
    tags: [String],
    website: String,
    twitter: String,
    discord: String
  }
}, {
  timestamps: true
});

// Indexes
projectSchema.index({ creator: 1 });
projectSchema.index({ tokenMint: 1 });
projectSchema.index({ 'dlmmPool.poolAddress': 1 });
projectSchema.index({ status: 1 });
projectSchema.index({ 'pricing.marketCap': -1 });
projectSchema.index({ 'stats.volume': -1 });
projectSchema.index({ createdAt: -1 });

// Virtual for public project data
projectSchema.virtual('publicData').get(function() {
  return {
    id: this._id,
    creator: this.creator,
    tokenMetadata: this.tokenMetadata,
    supply: this.supply,
    dlmmPool: this.dlmmPool,
    nftCollection: this.nftCollection,
    pricing: this.pricing,
    status: this.status,
    graduation: this.graduation,
    stats: this.stats,
    launchDate: this.launchDate,
    metadata: this.metadata,
    createdAt: this.createdAt
  };
});

// Methods
projectSchema.methods.updatePricing = function(price, marketCap, volume24h) {
  this.pricing.currentPrice = price;
  this.pricing.marketCap = marketCap;
  this.pricing.volume24h = volume24h;
  
  // Check for graduation
  if (marketCap >= process.env.GRADUATION_MCAP && !this.graduation.isGraduated) {
    this.graduation.isGraduated = true;
    this.graduation.graduatedAt = new Date();
    this.graduation.graduationMcap = marketCap;
    this.status = 'graduated';
  }
  
  return this.save();
};

projectSchema.methods.updateStats = function(updates) {
  Object.keys(updates).forEach(key => {
    if (this.stats[key] !== undefined) {
      this.stats[key] += updates[key];
    }
  });
  return this.save();
};

projectSchema.methods.launch = function() {
  this.status = 'launched';
  this.launchDate = new Date();
  return this.save();
};

// Static methods
projectSchema.statics.findByTokenMint = function(tokenMint) {
  return this.findOne({ tokenMint }).populate('creator');
};

projectSchema.statics.findByPoolAddress = function(poolAddress) {
  return this.findOne({ 'dlmmPool.poolAddress': poolAddress }).populate('creator');
};

projectSchema.statics.getActiveProjects = function(limit = 20) {
  return this.find({ status: { $in: ['launched', 'graduated'] } })
    .populate('creator', 'wallet displayName avatar isVerified')
    .sort({ 'pricing.marketCap': -1 })
    .limit(limit);
};

projectSchema.statics.getTopProjects = function(limit = 10) {
  return this.find({ status: 'graduated' })
    .populate('creator', 'wallet displayName avatar isVerified')
    .sort({ 'stats.volume': -1 })
    .limit(limit);
};

export default mongoose.model('Project', projectSchema);

