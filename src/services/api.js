import axios from 'axios'

// Create axios instance with default configuration
const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.dkollah.org/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
instance.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Response interceptor
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('auth_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export const apiService = {
  // Programs
  getPrograms() {
    return instance.get('/programs')
  },

  getProgram(id) {
    return instance.get(`/programs/${id}`)
  },

  // News
  getNews(page = 1, limit = 10) {
    return instance.get('/news', { params: { page, limit } })
  },

  getNewsItem(id) {
    return instance.get(`/news/${id}`)
  },

  // Donations
  createDonation(data) {
    return instance.post('/donations', data)
  },

  // Contact Form
  submitContactForm(data) {
    return instance.post('/contact', data)
  },

  // Newsletter
  subscribeNewsletter(email) {
    return instance.post('/newsletter/subscribe', { email })
  },

  // Impact Statistics
  getImpactStats() {
    return instance.get('/impact/stats')
  },

  // Generic methods
  get(url, config = {}) {
    return instance.get(url, config)
  },

  post(url, data, config = {}) {
    return instance.post(url, data, config)
  },

  put(url, data, config = {}) {
    return instance.put(url, data, config)
  },

  delete(url, config = {}) {
    return instance.delete(url, config)
  },
}

export default instance
