import axios from 'axios';

// API Base URL - defaults to local FastAPI backend URL
const API_BASE_URL = window.location.origin.includes('8000') 
  ? '' 
  : 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 45000, // 45 seconds timeout for GitHub API + Groq response
});

/**
 * Sends repository URL to backend API to fetch metrics and generate AI summary.
 * @param {string} repoUrl - The public GitHub repository URL.
 * @returns {Promise<Object>} The repository metrics and markdown summary.
 */
export const summarizeRepo = async (repoUrl) => {
  try {
    const response = await api.post('/summarize', { repo_url: repoUrl });
    return response.data;
  } catch (error) {
    if (error.response && error.response.data && error.response.data.detail) {
      throw new Error(error.response.data.detail);
    } else if (error.message) {
      throw new Error(error.message);
    } else {
      throw new Error('Failed to connect to backend server. Please make sure FastAPI backend is running on http://localhost:8000.');
    }
  }
};

export default api;
