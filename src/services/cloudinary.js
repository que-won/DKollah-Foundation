/**
 * Cloudinary Image Upload Service
 * Handles image uploads to Cloudinary CDN
 */

import axios from 'axios'
import { cmsClient } from '@/lib/cms'

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME

/**
 * Upload image to Cloudinary
 * @param {File} file - Image file to upload
 * @param {string} folder - Cloudinary folder path (optional)
 * @returns {Promise<Object>} Upload response with URL
 */
export const uploadImage = async (file, folder = 'dkollah-foundation') => {
  if (!cmsClient) throw new Error('Supabase authentication is required to upload images.')

  try {
    const { data: sessionData, error: sessionError } = await cmsClient.auth.getSession()
    if (sessionError) throw sessionError
    const session = sessionData.session
    if (session?.user?.app_metadata?.role !== 'admin') {
      throw new Error('Administrator access is required to upload images.')
    }

    const signatureResponse = await axios.post(
      '/.netlify/functions/cloudinary',
      { action: 'upload-signature' },
      { headers: { Authorization: `Bearer ${session.access_token}` } }
    )
    const signature = signatureResponse.data?.data
    if (!signature?.cloudName || !signature.signature || !signature.apiKey) {
      throw new Error('Cloudinary upload signature response was incomplete.')
    }

    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', signature.upload_preset)
    formData.append('folder', signature.folder || folder)
    formData.append('tags', signature.tags)
    formData.append('api_key', signature.apiKey)
    formData.append('timestamp', String(signature.timestamp))
    formData.append('signature', signature.signature)

    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${signature.cloudName}/image/upload`,
      formData
    )

    return {
      success: true,
      url: response.data.secure_url,
      publicId: response.data.public_id,
      width: response.data.width,
      height: response.data.height,
      size: response.data.bytes,
      format: response.data.format,
      mimeType: file.type,
    }
  } catch (error) {
    console.error('[CLOUDINARY_UPLOAD_ERROR]', error)
    throw new Error(error.response?.data?.error?.message || 'Failed to upload image')
  }
}

/**
 * Delete image from Cloudinary
 * Requires backend authentication
 * @param {string} publicId - Cloudinary public ID
 * @returns {Promise<Object>} Delete response
 */
export const deleteImage = async (publicId) => {
  try {
    if (!cmsClient) throw new Error('Supabase authentication is required to delete images.')
    const { data: sessionData, error: sessionError } = await cmsClient.auth.getSession()
    if (sessionError) throw sessionError
    const session = sessionData.session
    if (session?.user?.app_metadata?.role !== 'admin') {
      throw new Error('Administrator access is required to delete images.')
    }

    const response = await axios.post(
      '/.netlify/functions/cloudinary',
      { action: 'delete', publicId },
      { headers: { Authorization: `Bearer ${session.access_token}` } }
    )
    if (!response.data?.success) {
      throw new Error(response.data?.message || 'Image deletion failed.')
    }
    return response.data
  } catch (error) {
    console.error('[CLOUDINARY_DELETE_ERROR]', error)
    throw new Error(error.response?.data?.message || error.message || 'Failed to delete image')
  }
}

/**
 * Generate optimized Cloudinary image URL
 * @param {string} publicId - Image public ID
 * @param {Object} options - Transformation options
 * @returns {string} Optimized image URL
 */
export const getOptimizedUrl = (publicId, options = {}) => {
  if (!CLOUDINARY_CLOUD_NAME) {
    throw new Error('Cloudinary cloud name not configured')
  }

  const {
    width = 800,
    height = 600,
    crop = 'fill',
    quality = 'auto',
    format = 'auto',
  } = options

  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/c_${crop},h_${height},q_${quality},w_${width},f_${format}/${publicId}`
}

/**
 * Generate thumbnail URL
 * @param {string} publicId - Image public ID
 * @returns {string} Thumbnail URL
 */
export const getThumbnailUrl = (publicId) => {
  return getOptimizedUrl(publicId, {
    width: 300,
    height: 300,
    crop: 'thumb',
    quality: 'auto',
    format: 'auto',
  })
}

/**
 * Validate image file
 * @param {File} file - File to validate
 * @param {number} maxSizeMB - Maximum file size in MB
 * @returns {Object} Validation result
 */
export const validateImage = (file, maxSizeMB = 10) => {
  const errors = []
  const maxSizeBytes = maxSizeMB * 1024 * 1024
  const allowedTypes = new Set([
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/avif',
  ])

  if (!file) {
    errors.push('No file selected')
  }

  if (file && !allowedTypes.has(file.type)) {
    errors.push('Use a JPG, PNG, WebP, GIF, or AVIF image')
  }

  if (file && file.size < 1) {
    errors.push('File is empty')
  }

  if (file && file.size > maxSizeBytes) {
    errors.push(`File size must be less than ${maxSizeMB}MB`)
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}
