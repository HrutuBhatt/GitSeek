import axios from 'axios';

const GITHUB_API_URL = 'https://api.github.com';

/**
 * GitHub API Service
 */
class GitHubService {
  constructor() {
    const token = process.env.GITHUB_TOKEN;
    this.client = axios.create({
      baseURL: GITHUB_API_URL,
      headers: {
        Accept: 'application/vnd.github.v3+json',
        ...(token && { Authorization: `token ${token}` }),
      },
    });
  }

  /**
   * Search repositories
   */
  async searchRepositories({ query, language, stars, sort = 'stars', order = 'desc' }) {
    try {
      let q = query || '';
      if (language) q += ` language:${language}`;
      if (stars) q += ` stars:>${stars}`;

      const response = await this.client.get('/search/repositories', {
        params: {
          q,
          sort,
          order,
          per_page: 10
        },
      });

      return response.data.items;
    } catch (error) {
      if (error.response) {
        throw new Error(`GitHub API Error: ${error.response.data.message}`);
      }
      throw error;
    }
  }

  /**
   * Get trending repositories
   */
  async getTrendingRepositories({ language, days = 7 }) {
    try {
      const date = new Date();
      date.setDate(date.getDate() - days);
      const dateString = date.toISOString().split('T')[0];

      let q = `created:>${dateString}`;
      if (language) q += ` language:${language}`;

      const response = await this.client.get('/search/repositories', {
        params: {
          q,
          sort: 'stars',
          order: 'desc',
          per_page: 10,
        },
      });

      return response.data.items;
    } catch (error) {
      if (error.response) {
        throw new Error(`GitHub API Error: ${error.response.data.message}`);
      }
      throw error;
    }
  }

  /**
   * Search issues
   */
  async searchIssues({ query, label, state = 'open', repo, org, language, perPage = 10 }) {
    try {
      let q = query || '';
      if (label) q += ` label:"${label}"`;
      if (state && state !== 'all') q += ` state:${state}`;
      if (repo) q += ` repo:${repo}`;
      if (org) q += ` org:${org}`;
      if (language) q += ` language:${language}`;
      
      q += ' is:issue';

      const response = await this.client.get('/search/issues', {
        params: {
          q,
          per_page: perPage,
          sort: 'updated',
          order: 'desc'
        },
      });

      return response.data.items;
    } catch (error) {
      if (error.response) {
        throw new Error(`GitHub API Error: ${error.response.data.message}`);
      }
      throw error;
    }
  }

  /**
   * Get user profile details
   */
  async getUserProfile(username) {
    try {
      const profile = await this.client.get(`/users/${username}`);
      const repos = await this.client.get(`/users/${username}/repos`, {
        params: {
          sort: 'updated',
          per_page: 5
        }
      });

      return {
        ...profile.data,
        top_repos: repos.data
      };
    } catch (error) {
      if (error.response) {
        throw new Error(`GitHub API Error: ${error.response.data.message}`);
      }
      throw error;
    }
  }

  /**
   * Get repository details and README
   */
  async getRepoDetails(owner, repo) {
    try {
      const [repoData, readmeData] = await Promise.all([
        this.client.get(`/repos/${owner}/${repo}`),
        this.client.get(`/repos/${owner}/${repo}/readme`).catch(() => null)
      ]);

      let readmeContent = '';
      if (readmeData) {
        // GitHub READMEs are Base64 encoded
        readmeContent = Buffer.from(readmeData.data.content, 'base64').toString('utf-8');
      }

      return {
        ...repoData.data,
        readme: readmeContent
      };
    } catch (error) {
      if (error.response) {
        throw new Error(`GitHub API Error: ${error.response.data.message}`);
      }
      throw error;
    }
  }
}

export default new GitHubService();
