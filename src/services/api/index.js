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
import { cmsClient } from '@/lib/cms'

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

const saveFormSubmission = async (type, data) => {
  if (!cmsClient) {
    throw new Error('Supabase is not configured for website submissions.')
  }

  const metadata = {}
  for (const key of ['area', 'availability', 'organization']) {
    if (typeof data[key] === 'string' && data[key].trim()) {
      metadata[key] = data[key].trim().slice(0, 500)
    }
  }

  const { error } = await cmsClient
    .from('form_submissions')
    .insert([{
      type,
      full_name: String(data.name || data.fullName || '').trim().slice(0, 160),
      email: String(data.email || '').trim().toLowerCase().slice(0, 254),
      phone: String(data.phone || '').trim().slice(0, 80) || null,
      subject: String(data.subject || '').trim().slice(0, 180) || null,
      message: String(data.message || '').trim().slice(0, 5000) || null,
      source_page: String(data.source || '').trim().slice(0, 500) || null,
      user_agent: String(data.userAgent || (typeof navigator !== 'undefined' ? navigator.userAgent : '')).slice(0, 500) || null,
      metadata,
    }])

  if (error) throw error
}

const notifySubmission = async (endpoint, data) => {
  try {
    const response = await apiClient.post(endpoint, { ...data, emailOnly: true })
    return response.data?.data?.emailNotificationSent !== false
      && response.data?.data?.welcomeEmailSent !== false
  } catch {
    return false
  }
}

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
      await saveFormSubmission('contact', data)
      const emailNotificationSent = await notifySubmission('/contact', data)
      return {
        success: true,
        message: emailNotificationSent
          ? 'Thank you for your message. We will be in touch shortly.'
          : 'Your message was saved. We could not send the notification email.',
        status: 201,
      }
    } catch (error) {
      return handleError(error)
    }
  },
}

export const formsService = {
  submit: async (data) => {
    try {
      if (['contact', 'volunteer', 'partnership'].includes(data.type)) {
        await saveFormSubmission(data.type, data)
        const emailNotificationSent = await notifySubmission('/forms', data)
        return {
          success: true,
          message: emailNotificationSent
            ? 'Your submission was received successfully.'
            : 'Your submission was saved. We could not send the notification email.',
          status: 201,
        }
      }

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
      if (!cmsClient) {
        throw new Error('Supabase is not configured for newsletter subscriptions.')
      }

      const normalizedEmail = email.trim().toLowerCase()
      const { error } = await cmsClient
        .from('newsletter_subscribers')
        .insert([{ email: normalizedEmail }])

      if (error?.code === '23505') {
        return {
          success: true,
          message: 'Email already subscribed to newsletter.',
          status: 200,
        }
      }
      if (error) throw error

      const emailNotificationSent = await notifySubmission('/newsletter', { email: normalizedEmail })
      return {
        success: true,
        message: emailNotificationSent
          ? 'Successfully subscribed to our newsletter!'
          : 'You are subscribed, but we could not send the welcome email.',
        status: 201,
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
