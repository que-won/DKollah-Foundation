/**
 * Newsletter Subscription Endpoint
 * POST /api/newsletter
 * Handles newsletter subscriptions and syncs with Brevo
 */

import { handleCors } from './middleware/cors.js';
import { checkRateLimit, getClientIp, rateLimitResponse } from './middleware/rateLimiter.js';
import { validateNewsletter, sanitizeInput, buildSubmissionMetadata } from './utils/validation.js';
import { saveNewsletterSubscriber } from './utils/supabase.js';
import { sendNewsletterWelcomeEmail } from './utils/email.js';
import { success, validationError, serverError } from './utils/response.js';

/**
 * Main handler
 */
export const handler = async (event) => {
  // Handle CORS preflight
  const corsResponse = handleCors(event);
  if (corsResponse) return corsResponse;

  // Only accept POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ success: false, message: 'Method not allowed' }),
    };
  }

  try {
    // Rate limiting
    const clientIp = getClientIp(event);
    const rateLimit = checkRateLimit(clientIp, 10, 3600000); // 10 requests per hour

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
    const validation = validateNewsletter(body.email);
    if (!validation.valid) {
      return validationError(validation.errors);
    }

    const metadata = buildSubmissionMetadata(event);
    const email = sanitizeInput(body.email);

    const subscriber = await saveNewsletterSubscriber(email);

    await sendNewsletterWelcomeEmail(email);

    if (process.env.BREVO_API_KEY) {
      console.info('[NEWSLETTER_SUBMISSION]', { email, sourcePage: metadata.sourcePage, ipAddress: metadata.ipAddress });
    }

    return success(
      { id: subscriber.id, email },
      'Successfully subscribed to our newsletter!',
      201
    );
  } catch (error) {
    // Handle duplicate subscription error gracefully
    if (error.message.includes('already subscribed')) {
      return success(
        {},
        'Email already subscribed to newsletter',
        200
      );
    }

    console.error('[NEWSLETTER_HANDLER_ERROR]', error);
    return serverError('Failed to process newsletter subscription. Please try again later.', error);
  }
};
