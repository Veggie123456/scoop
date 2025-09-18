import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  wallet: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  displayName: {
    type: String,
    required: true,
    maxlength: 50
  },
  avatar: {
    type: String,
    default: null
  },
  bio: {
    type: String,
    maxlength: 500,
    default: ''
  },
  telegramHandle: {
    type: String,
    default: null,
    index: true
  },
  telegramUserId: {
    type: String,
    default: null,
    index: true
  },
  socialLinks: {
    x: { type: String, default: null },
    discord: { type: String, default: null }
  },
  settings: {
    showHoldings: {
      type: Boolean,
      default: true
    },
    dmOptIn: {
      type: Boolean,
      default: true
    },
    notifications: {
      newFollower: { type: Boolean, default: true },
      newProject: { type: Boolean, default: true },
      rewardsUpdate: { type: Boolean, default: true }
    }
  },
  stats: {
    totalProjects: {
      type: Number,
      default: 0
    },
    totalVolume: {
      type: Number,
      default: 0
    },
    totalRewards: {
      type: Number,
      default: 0
    },
    followers: {
      type: Number,
      default: 0
    }
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isBanned: {
    type: Boolean,
    default: false
  },
  lastActive: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes
profileSchema.index({ wallet: 1 });
profileSchema.index({ telegramHandle: 1 });
profileSchema.index({ telegramUserId: 1 });
profileSchema.index({ 'stats.totalVolume': -1 });
profileSchema.index({ createdAt: -1 });

// Virtual for public profile data
profileSchema.virtual('publicData').get(function() {
  return {
    wallet: this.wallet,
    displayName: this.displayName,
    avatar: this.avatar,
    bio: this.bio,
    socialLinks: this.socialLinks,
    stats: this.stats,
    isVerified: this.isVerified,
    createdAt: this.createdAt
  };
});

// Methods
profileSchema.methods.updateStats = function(updates) {
  Object.keys(updates).forEach(key => {
    if (this.stats[key] !== undefined) {
      this.stats[key] += updates[key];
    }
  });
  return this.save();
};

profileSchema.methods.linkTelegram = function(telegramHandle, telegramUserId) {
  this.telegramHandle = telegramHandle;
  this.telegramUserId = telegramUserId;
  return this.save();
};

profileSchema.methods.unlinkTelegram = function() {
  this.telegramHandle = null;
  this.telegramUserId = null;
  return this.save();
};

// Static methods
profileSchema.statics.findByWallet = function(wallet) {
  return this.findOne({ wallet });
};

profileSchema.statics.findByTelegram = function(telegramHandle) {
  return this.findOne({ telegramHandle });
};

profileSchema.statics.getTopCreators = function(limit = 10) {
  return this.find({ isBanned: false })
    .sort({ 'stats.totalVolume': -1 })
    .limit(limit)
    .select('wallet displayName avatar stats isVerified');
};

export default mongoose.model('Profile', profileSchema);

