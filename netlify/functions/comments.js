/**
 * Comments Endpoint
 * POST /api/comments - Submit a comment
 * GET /api/comments/:postId - Get approved comments for a post
 */

import { handleCors } from './middleware/cors.js';
import { checkRateLimit, getClientIp, rateLimitResponse } from './middleware/rateLimiter.js';
import { validateComment, sanitizeInput } from './utils/validation.js';
import { saveComment, getApprovedComments } from './utils/supabase.js';
import { success, validationError, serverError, notFound } from './utils/response.js';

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
      return handlePostComment(event);
    } else if (event.httpMethod === 'GET') {
      return handleGetComments(event);
    } else {
      return {
        statusCode: 405,
        body: JSON.stringify({ success: false, message: 'Method not allowed' }),
      };
    }
  } catch (error) {
    console.error('[COMMENTS_HANDLER_ERROR]', error);
    return serverError('Failed to process comment request. Please try again later.', error);
  }
};

/**
 * Handle POST - Submit a new comment
 */
const handlePostComment = async (event) => {
  // Rate limiting
  const clientIp = getClientIp(event);
  const rateLimit = checkRateLimit(clientIp, 10, 3600000); // 10 comments per hour per IP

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

  // Validate input
  const validation = validateComment(body);
  if (!validation.valid) {
    return validationError(validation.errors);
  }

  // Sanitize inputs
  const commentData = {
    post_id: body.post_id,
    name: sanitizeInput(body.name),
    email: sanitizeInput(body.email),
    comment: sanitizeInput(body.comment),
  };

  // Save comment (marked as pending by default)
  const savedComment = await saveComment(commentData);

  return success(
    { id: savedComment.id },
    'Thank you for your comment! It will be published after review.',
    201
  );
};

/**
 * Handle GET - Fetch approved comments for a post
 */
const handleGetComments = async (event) => {
  // Extract postId from path
  const postId = parseInt(event.pathParameters?.postId || 0);

  if (!postId || postId < 1) {
    return validationError(['Invalid post ID']);
  }

  // Fetch approved comments
  const comments = await getApprovedComments(postId);

  return success(
    {
      postId,
      comments,
      count: comments.length,
    },
    'Comments fetched successfully'
  );
};
