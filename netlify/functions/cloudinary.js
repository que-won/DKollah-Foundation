/**
 * Cloudinary Operations Endpoint
 * POST /cloudinary - Create an admin upload signature or delete an image
 * GET /cloudinary - Get image metadata (admin only)
 */

import { handleCors } from './middleware/cors.js';
import { checkRateLimit, getClientIp, rateLimitResponse } from './middleware/rateLimiter.js';
import {
  deleteCloudinaryImage,
  generateAdminUploadSignature,
  getImageMetadata,
} from './utils/cloudinary.js';
import { getSupabaseClient } from './utils/supabase.js';
import { success, validationError, serverError, unauthorized } from './utils/response.js';

/**
 * Main handler
 */
export const handler = async (event) => {
  // Handle CORS preflight
  const corsResponse = handleCors(event);
  if (corsResponse) return corsResponse;

  try {
    if (event.httpMethod !== 'POST' && event.httpMethod !== 'GET') {
      return {
        statusCode: 405,
        body: JSON.stringify({ success: false, message: 'Method not allowed' }),
      };
    }

    const admin = await authenticateAdmin(event);
    if (!admin) return unauthorized('Administrator authentication is required.');

    if (event.httpMethod === 'GET') return handleGetMetadata(event);

    const clientIp = getClientIp(event);
    const rateLimit = checkRateLimit(clientIp, 20, 3600000);
    if (!rateLimit.allowed) return rateLimitResponse(rateLimit.retryAfter);

    let body;
    try {
      body = JSON.parse(event.body || '{}');
    } catch {
      return validationError(['Invalid JSON format']);
    }

    if (body.action === 'upload-signature') {
      return success(generateAdminUploadSignature(), 'Upload signature created.');
    }
    if (body.action === 'delete') return handleDelete(body);
    return validationError(['Unsupported Cloudinary action']);
  } catch (error) {
    console.error('[CLOUDINARY_HANDLER_ERROR]', error);
    return serverError('Failed to process Cloudinary request', error);
  }
};

const authenticateAdmin = async (event) => {
  const authorization = event.headers?.authorization || event.headers?.Authorization || '';
  const token = authorization.match(/^Bearer\s+([^\s]+)$/i)?.[1];
  if (!token) return false;

  const { data, error } = await getSupabaseClient().auth.getUser(token);
  return !error && data.user?.app_metadata?.role === 'admin';
};

/**
 * Handle DELETE - Remove image from Cloudinary
 */
const handleDelete = async (body) => {
  if (
    typeof body.publicId !== 'string' ||
    !/^[A-Za-z0-9_/-]+$/.test(body.publicId) ||
    body.publicId.includes('..')
  ) {
    return validationError(['A valid Cloudinary public ID is required']);
  }

  try {
    const result = await deleteCloudinaryImage(body.publicId);
    return success({ publicId: body.publicId, result }, 'Image deleted successfully');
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

  if (typeof publicId !== 'string' || !/^[A-Za-z0-9_/-]+$/.test(publicId) || publicId.includes('..')) {
    return validationError(['A valid Cloudinary public ID is required']);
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
      200,
    );
  } catch (error) {
    console.error('[CLOUDINARY_METADATA_ERROR]', error);
    return serverError('Failed to retrieve image metadata', error);
  }
};
