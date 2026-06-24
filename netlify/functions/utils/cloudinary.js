/**
 * Cloudinary utilities for backend operations
 * Handles server-side image operations like deletion
 */

import https from 'https';
import crypto from 'crypto';

const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;
const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET;

/**
 * Make request to Cloudinary API
 * @param {string} method - HTTP method
 * @param {string} path - API path
 * @param {Object} data - Request data
 * @returns {Promise<Object>} Response data
 */
const makeCloudinaryRequest = (method, path, data = null) => {
  return new Promise((resolve, reject) => {
    const auth = Buffer.from(`${CLOUDINARY_API_KEY}:${CLOUDINARY_API_SECRET}`).toString('base64');

    const options = {
      hostname: 'api.cloudinary.com',
      path: `/v1_1/${CLOUDINARY_CLOUD_NAME}${path}`,
      method,
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    };

    if (data) {
      const queryString = new URLSearchParams(data).toString();
      options.headers['Content-Length'] = Buffer.byteLength(queryString);
    }

    const req = https.request(options, (res) => {
      let body = '';

      res.on('data', (chunk) => {
        body += chunk;
      });

      res.on('end', () => {
        try {
          const response = JSON.parse(body);
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(response);
          } else {
            reject(new Error(response.error?.message || `Cloudinary API error: ${res.statusCode}`));
          }
        } catch (e) {
          reject(new Error(`Failed to parse Cloudinary response: ${body}`));
        }
      });
    });

    req.on('error', reject);

    if (data) {
      const queryString = new URLSearchParams(data).toString();
      req.write(queryString);
    }

    req.end();
  });
};

/**
 * Delete image from Cloudinary
 * @param {string} publicId - Image public ID
 * @returns {Promise<Object>} Delete response
 */
export const deleteCloudinaryImage = async (publicId) => {
  if (!CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    throw new Error('Cloudinary API credentials not configured');
  }

  try {
    return await makeCloudinaryRequest('POST', '/resources/image/upload', {
      public_id: publicId,
    });
  } catch (error) {
    throw new Error(`Failed to delete image: ${error.message}`);
  }
};

/**
 * Get image metadata
 * @param {string} publicId - Image public ID
 * @returns {Promise<Object>} Image metadata
 */
export const getImageMetadata = async (publicId) => {
  if (!CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    throw new Error('Cloudinary API credentials not configured');
  }

  try {
    const response = await makeCloudinaryRequest('GET', `/resources/image/upload?public_ids=${publicId}`);
    return response.resources?.[0] || null;
  } catch (error) {
    throw new Error(`Failed to get image metadata: ${error.message}`);
  }
};

/**
 * Generate signed URL for authenticated requests
 * Useful for time-limited access to resources
 * @param {string} publicId - Image public ID
 * @param {number} ttl - Time to live in seconds
 * @returns {string} Signed URL
 */
export const generateSignedUrl = (publicId, ttl = 3600) => {
  const timestamp = Math.floor(Date.now() / 1000) + ttl;
  const signature = crypto
    .createHash('sha256')
    .update(`public_id=${publicId}&timestamp=${timestamp}${CLOUDINARY_API_SECRET}`)
    .digest('hex');

  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/authenticated/${signature}/${timestamp}/${publicId}`;
};

/**
 * Get Cloudinary configuration
 * @returns {Object} Config object
 */
export const getCloudinaryConfig = () => {
  return {
    cloudName: CLOUDINARY_CLOUD_NAME,
    apiKey: CLOUDINARY_API_KEY,
    // API Secret should never be exposed to frontend
  };
};
