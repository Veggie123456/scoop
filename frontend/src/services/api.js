// API Service for Meteora Launchpad Frontend
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication endpoints
  async login(walletAddress, signature) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ walletAddress, signature }),
    });
  }

  async register(profileData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(profileData),
    });
  }

  async getProfile(walletAddress) {
    return this.request(`/profiles/${walletAddress}`);
  }

  async getProfileProjects(profileId) {
    return this.request(`/profiles/${profileId}/projects`);
  }

  async updateProfile(walletAddress, profileData) {
    return this.request(`/profiles/${walletAddress}`, {
      method: 'PUT',
      body: JSON.stringify(profileData),
    });
  }

  // Project endpoints
  async getProjects(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/projects?${queryString}`);
  }

  async getProject(projectId) {
    return this.request(`/projects/${projectId}`);
  }

  async createProject(projectData) {
    return this.request('/projects', {
      method: 'POST',
      body: JSON.stringify(projectData),
    });
  }

  async updateProject(projectId, projectData) {
    return this.request(`/projects/${projectId}`, {
      method: 'PUT',
      body: JSON.stringify(projectData),
    });
  }

  async deleteProject(projectId) {
    return this.request(`/projects/${projectId}`, {
      method: 'DELETE',
    });
  }

  // Launch endpoints
  async launchProject(launchData) {
    return this.request('/launch', {
      method: 'POST',
      body: JSON.stringify(launchData),
    });
  }

  async getLaunchStatus(launchId) {
    return this.request(`/launch/${launchId}/status`);
  }

  // NFT endpoints
  async getNFTs(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/nfts?${queryString}`);
  }

  async getNFT(nftId) {
    return this.request(`/nfts/${nftId}`);
  }

  async getUserNFTs(walletAddress) {
    return this.request(`/nfts/user/${walletAddress}`);
  }

  async mintNFT(nftData) {
    return this.request('/nfts/mint', {
      method: 'POST',
      body: JSON.stringify(nftData),
    });
  }

  // Rewards endpoints
  async getRewardsVault(creatorAddress) {
    return this.request(`/rewards/vault/${creatorAddress}`);
  }

  async getRewardsStats() {
    return this.request('/rewards/stats');
  }

  async getTopEarners(limit = 10) {
    return this.request(`/rewards/top-earners?limit=${limit}`);
  }

  async claimRewards(vaultId) {
    return this.request(`/rewards/claim/${vaultId}`, {
      method: 'POST',
    });
  }

  // Token endpoints
  async getTokenInfo(mintAddress) {
    return this.request(`/tokens/${mintAddress}`);
  }

  async getTokenHolders(mintAddress) {
    return this.request(`/tokens/${mintAddress}/holders`);
  }

  async getTokenPrice(mintAddress) {
    return this.request(`/tokens/${mintAddress}/price`);
  }

  // Telegram endpoints
  async connectTelegram(telegramData) {
    return this.request('/telegram/connect', {
      method: 'POST',
      body: JSON.stringify(telegramData),
    });
  }

  async sendTelegramMessage(chatId, message) {
    return this.request('/telegram/send', {
      method: 'POST',
      body: JSON.stringify({ chatId, message }),
    });
  }

  // Search and discovery
  async searchProjects(query, filters = {}) {
    return this.request('/search/projects', {
      method: 'POST',
      body: JSON.stringify({ query, filters }),
    });
  }

  async getFeaturedProjects() {
    return this.request('/projects/featured');
  }

  async getTrendingProjects() {
    return this.request('/projects/trending');
  }

  async getRecentProjects() {
    return this.request('/projects/recent');
  }

  // Analytics endpoints
  async getProjectAnalytics(projectId) {
    return this.request(`/analytics/project/${projectId}`);
  }

  async getPlatformStats() {
    return this.request('/analytics/platform');
  }

  // Utility methods
  async uploadFile(file, type = 'image') {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    return this.request('/upload', {
      method: 'POST',
      headers: {}, // Let browser set Content-Type for FormData
      body: formData,
    });
  }

  async getHealth() {
    return this.request('/health');
  }
}

// Create and export a singleton instance
export const apiService = new ApiService();
export default apiService;