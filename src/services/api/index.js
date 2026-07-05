/**
 * API Client Services for Vue Frontend
 * Usage in Vue components:
 * 
 * import { contactService, newsletterService, donationService } from '@/services/api/index'
 * 
 * // Send contact form
 * const response = await contactService.send(formData)
 * 
 * // Subscribe to newsletter
 * const response = await newsletterService.subscribe(email)
 * 
 * // Verify donation
 * const response = await donationService.verifyPayment(transactionId)
 */

import axios from 'axios'

// Configure base URL for API calls
const defaultApiBase = import.meta.env.DEV
  ? 'http://localhost:3000/.netlify/functions'
  : '/.netlify/functions'

const API_BASE_URL = import.meta.env.VITE_API_URL || defaultApiBase

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Contact Form Service
 */
export const contactService = {
  /**
   * Submit contact form
   * @param {Object} data - Contact form data
   * @param {string} data.name - Full name
   * @param {string} data.email - Email address
   * @param {string} data.phone - Phone number
   * @param {string} data.subject - Subject
   * @param {string} data.message - Message content
   * @returns {Promise<Object>} API response
   */
  send: async (data) => {
    try {
      const response = await apiClient.post('/contact', data)
      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
        status: response.status,
      }
    } catch (error) {
      return handleError(error)
    }
  },
}

export const formsService = {
  submit: async (data) => {
    try {
      const response = await apiClient.post('/forms', data)
      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
        status: response.status,
      }
    } catch (error) {
      return handleError(error)
    }
  },
}

/**
 * Newsletter Service
 */
export const newsletterService = {
  /**
   * Subscribe to newsletter
   * @param {string} email - Email address
   * @returns {Promise<Object>} API response
   */
  subscribe: async (email) => {
    try {
      const response = await apiClient.post('/newsletter', { email })
      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
        status: response.status,
      }
    } catch (error) {
      return handleError(error)
    }
  },
}

/**
 * Comments Service
 */
export const commentsService = {
  /**
   * Submit a comment
   * @param {Object} data - Comment data
   * @param {number} data.post_id - Post ID
   * @param {string} data.name - Commenter name
   * @param {string} data.email - Commenter email
   * @param {string} data.comment - Comment text
   * @returns {Promise<Object>} API response
   */
  submit: async (data) => {
    try {
      const response = await apiClient.post('/comments', data)
      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
        status: response.status,
      }
    } catch (error) {
      return handleError(error)
    }
  },

  /**
   * Get approved comments for a post
   * @param {number} postId - Post ID
   * @returns {Promise<Object>} API response
   */
  getComments: async (postId) => {
    try {
      const response = await apiClient.get(`/comments/${postId}`)
      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
        status: response.status,
      }
    } catch (error) {
      return handleError(error)
    }
  },
}

/**
 * Donation Service
 */
export const donationService = {
  /**
   * Verify Flutterwave payment
   * @param {Object} data - Payment verification data
   * @param {string} data.transactionId - Flutterwave transaction ID
   * @param {string} data.donorName - Donor's full name
   * @param {string} data.donorEmail - Donor's email
   * @returns {Promise<Object>} API response
   */
  verifyPayment: async (data) => {
    try {
      const response = await apiClient.post('/verify-payment', data)
      return {
        success: response.data.success,
        message: response.data.message,
        data: response.data.data,
        status: response.status,
      }
    } catch (error) {
      return handleError(error)
    }
  },

  /**
   * Initiate Flutterwave payment
   * @param {Object} data - Payment data
   * @param {number} data.amount - Amount in kobo
   * @param {string} data.email - Donor email
   * @param {string} data.name - Donor name
   * @param {string} data.phone - Donor phone
   * @returns {Object} Flutterwave payment object
   */
  initiateFlutterwavePayment: (data) => {
    // This is handled on frontend using Flutterwave SDK
    // Returns payment object for Flutterwave inline modal
    return {
      public_key: import.meta.env.VITE_FLUTTERWAVE_PUBLIC_KEY,
      tx_ref: `DKollah-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      amount: data.amount,
      currency: 'NGN',
      customer: {
        email: data.email,
        name: data.name,
        phone_number: data.phone,
      },
      customizations: {
        title: 'Support DKollah Foundation',
        description: 'Help us build hope for a better future',
        logo: 'https://your-logo-url.png', // Update with actual logo
      },
    }
  },
}

/**
 * Error handler
 * @param {Error} error - Axios error
 * @returns {Object} Formatted error response
 */
const handleError = (error) => {
  const response = error.response

  if (response) {
    return {
      success: false,
      message: response.data?.message || 'An error occurred',
      errors: response.data?.errors || [],
      status: response.status,
    }
  }

  if (error.request) {
    return {
      success: false,
      message: 'No response from server. Please check your internet connection.',
      errors: [],
      status: 0,
    }
  }

  return {
    success: false,
    message: error.message || 'An unknown error occurred',
    errors: [],
    status: 0,
  }
}

export default {
  contactService,
  newsletterService,
  commentsService,
  donationService,
}
