import mongoose from 'mongoose';

const rewardsVaultSchema = new mongoose.Schema({
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Profile',
    required: true,
    unique: true,
    index: true
  },
  vaultAddress: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  isBonded: {
    type: Boolean,
    default: false
  },
  bondedAt: {
    type: Date,
    default: null
  },
  bondingTransaction: {
    type: String,
    default: null
  },
  totalRewards: {
    type: Number,
    default: 0
  },
  claimedRewards: {
    type: Number,
    default: 0
  },
  pendingRewards: {
    type: Number,
    default: 0
  },
  projects: [{
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true
    },
    rewards: {
      type: Number,
      default: 0
    },
    lastClaimed: {
      type: Date,
      default: null
    }
  }],
  claimHistory: [{
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project'
    },
    amount: {
      type: Number,
      required: true
    },
    transaction: {
      type: String,
      required: true
    },
    claimedAt: {
      type: Date,
      default: Date.now
    }
  }],
  settings: {
    autoClaim: {
      type: Boolean,
      default: false
    },
    claimThreshold: {
      type: Number,
      default: 0.01 // SOL
    },
    notificationEnabled: {
      type: Boolean,
      default: true
    }
  }
}, {
  timestamps: true
});

// Indexes
rewardsVaultSchema.index({ creator: 1 });
rewardsVaultSchema.index({ vaultAddress: 1 });
rewardsVaultSchema.index({ isBonded: 1 });
rewardsVaultSchema.index({ totalRewards: -1 });

// Virtual for available rewards
rewardsVaultSchema.virtual('availableRewards').get(function() {
  return this.totalRewards - this.claimedRewards;
});

// Methods
rewardsVaultSchema.methods.addRewards = function(projectId, amount) {
  this.totalRewards += amount;
  this.pendingRewards += amount;
  
  // Update or add project rewards
  const projectIndex = this.projects.findIndex(p => p.project.toString() === projectId.toString());
  if (projectIndex >= 0) {
    this.projects[projectIndex].rewards += amount;
  } else {
    this.projects.push({
      project: projectId,
      rewards: amount
    });
  }
  
  return this.save();
};

rewardsVaultSchema.methods.claimRewards = function(projectId, amount, transaction) {
  if (!this.isBonded) {
    throw new Error('Vault must be bonded to claim rewards');
  }
  
  if (amount > this.availableRewards) {
    throw new Error('Insufficient rewards available');
  }
  
  this.claimedRewards += amount;
  this.pendingRewards -= amount;
  
  // Update project rewards
  const projectIndex = this.projects.findIndex(p => p.project.toString() === projectId.toString());
  if (projectIndex >= 0) {
    this.projects[projectIndex].rewards -= amount;
    this.projects[projectIndex].lastClaimed = new Date();
  }
  
  // Add to claim history
  this.claimHistory.push({
    project: projectId,
    amount,
    transaction
  });
  
  return this.save();
};

rewardsVaultSchema.methods.bondVault = function(transaction) {
  this.isBonded = true;
  this.bondedAt = new Date();
  this.bondingTransaction = transaction;
  return this.save();
};

rewardsVaultSchema.methods.unbondVault = function() {
  this.isBonded = false;
  this.bondedAt = null;
  this.bondingTransaction = null;
  return this.save();
};

rewardsVaultSchema.methods.getProjectRewards = function(projectId) {
  const project = this.projects.find(p => p.project.toString() === projectId.toString());
  return project ? project.rewards : 0;
};

// Static methods
rewardsVaultSchema.statics.findByCreator = function(creatorId) {
  return this.findOne({ creator: creatorId }).populate('projects.project');
};

rewardsVaultSchema.statics.findByVaultAddress = function(vaultAddress) {
  return this.findOne({ vaultAddress }).populate('creator projects.project');
};

rewardsVaultSchema.statics.getTopEarners = function(limit = 10) {
  return this.find({ isBonded: true })
    .populate('creator', 'wallet displayName avatar isVerified')
    .sort({ totalRewards: -1 })
    .limit(limit);
};

rewardsVaultSchema.statics.getUnbondedVaults = function() {
  return this.find({ isBonded: false, totalRewards: { $gt: 0 } });
};

export default mongoose.model('RewardsVault', rewardsVaultSchema);

