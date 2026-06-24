/**
 * Cloudinary Image Upload Service
 * Handles image uploads to Cloudinary CDN
 */

import axios from 'axios'

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

/**
 * Upload image to Cloudinary
 * @param {File} file - Image file to upload
 * @param {string} folder - Cloudinary folder path (optional)
 * @returns {Promise<Object>} Upload response with URL
 */
export const uploadImage = async (file, folder = 'dkollah-foundation') => {
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET) {
    throw new Error('Cloudinary configuration missing. Check environment variables.')
  }

  try {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET)
    formData.append('folder', folder)
    formData.append('tags', 'dkollah-foundation')

    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      formData
    )

    return {
      success: true,
      url: response.data.secure_url,
      publicId: response.data.public_id,
      width: response.data.width,
      height: response.data.height,
      size: response.data.bytes,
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
    // This should be called through your backend for security
    const response = await axios.post('/api/cloudinary/delete', { publicId })
    return response.data
  } catch (error) {
    console.error('[CLOUDINARY_DELETE_ERROR]', error)
    throw new Error('Failed to delete image')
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

  if (!file) {
    errors.push('No file selected')
  }

  if (file && !file.type.startsWith('image/')) {
    errors.push('File must be an image')
  }

  if (file && file.size > maxSizeBytes) {
    errors.push(`File size must be less than ${maxSizeMB}MB`)
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}
