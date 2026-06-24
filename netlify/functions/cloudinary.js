/**
 * Cloudinary Operations Endpoint
 * POST /cloudinary/delete - Delete image from Cloudinary
 * GET /cloudinary/metadata - Get image metadata
 */

import { handleCors } from './middleware/cors.js';
import { checkRateLimit, getClientIp, rateLimitResponse } from './middleware/rateLimiter.js';
import { deleteCloudinaryImage, getImageMetadata } from './utils/cloudinary.js';
import { success, validationError, serverError, unauthorized } from './utils/response.js';

/**
 * Main handler
 */
export const handler = async (event) => {
  // Handle CORS preflight
  const corsResponse = handleCors(event);
  if (corsResponse) return corsResponse;

  try {
    // Route to appropriate handler
    if (event.httpMethod === 'POST') {
      return handleDelete(event);
    } else if (event.httpMethod === 'GET') {
      return handleGetMetadata(event);
    } else {
      return {
        statusCode: 405,
        body: JSON.stringify({ success: false, message: 'Method not allowed' }),
      };
    }
  } catch (error) {
    console.error('[CLOUDINARY_HANDLER_ERROR]', error);
    return serverError('Failed to process Cloudinary request', error);
  }
};

/**
 * Handle DELETE - Remove image from Cloudinary
 */
const handleDelete = async (event) => {
  // Rate limiting
  const clientIp = getClientIp(event);
  const rateLimit = checkRateLimit(clientIp, 20, 3600000); // 20 requests per hour

  if (!rateLimit.allowed) {
    return rateLimitResponse(rateLimit.retryAfter);
  }

  // Parse request body
  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch (e) {
    return validationError(['Invalid JSON format']);
  }

  // Validate required fields
  if (!body.publicId) {
    return validationError(['Public ID is required']);
  }

  try {
    // Delete from Cloudinary
    const result = await deleteCloudinaryImage(body.publicId);

    return success(
      { publicId: body.publicId, result },
      'Image deleted successfully',
      200
    );
  } catch (error) {
    console.error('[CLOUDINARY_DELETE_ERROR]', error);
    return serverError('Failed to delete image', error);
  }
};

/**
 * Handle GET - Fetch image metadata
 */
const handleGetMetadata = async (event) => {
  const publicId = event.queryStringParameters?.publicId;

  if (!publicId) {
    return validationError(['Public ID is required']);
  }

  try {
    const metadata = await getImageMetadata(publicId);

    if (!metadata) {
      return {
        statusCode: 404,
        body: JSON.stringify({
          success: false,
          message: 'Image not found',
        }),
      };
    }

    return success(
      metadata,
      'Image metadata retrieved',
      200
    );
  } catch (error) {
    console.error('[CLOUDINARY_METADATA_ERROR]', error);
    return serverError('Failed to retrieve image metadata', error);
  }
};
