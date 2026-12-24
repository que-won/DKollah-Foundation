/**
 * Newsletter Subscription Endpoint
 * POST /api/newsletter
 * Handles newsletter subscriptions and syncs with Brevo
 */

import { handleCors } from './middleware/cors.js';
import { checkRateLimit, getClientIp, rateLimitResponse } from './middleware/rateLimiter.js';
import { validateNewsletter, sanitizeInput } from './utils/validation.js';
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

  let failureStage = 'request processing';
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

    const email = sanitizeInput(body.email);

    let subscriber = {};
    if (!body.emailOnly) {
      failureStage = 'database insert';
      subscriber = await saveNewsletterSubscriber(email);
    }

    failureStage = 'welcome email';
    let welcomeEmailSent = false;
    try {
      await sendNewsletterWelcomeEmail(email);
      welcomeEmailSent = true;
    } catch (emailError) {
      console.error('[NEWSLETTER_WELCOME_EMAIL_ERROR]', emailError);
    }

    return success(
      { id: subscriber.id || null, email, welcomeEmailSent },
      welcomeEmailSent
        ? 'Successfully subscribed to our newsletter!'
        : 'You are subscribed, but we could not send the welcome email.',
      201,
    );
  } catch (error) {
    // Handle duplicate subscription error gracefully
    if (error.message.includes('already subscribed')) {
      return success(
        {},
        'Email already subscribed to newsletter',
        200,
      );
    }

    console.error('[NEWSLETTER_HANDLER_ERROR]', error);
    const errorCode = typeof error.code === 'string'
      ? error.code
      : (typeof error.name === 'string' ? error.name : 'UNKNOWN');
    const errorMessage = typeof error.message === 'string' ? error.message : '';
    const safeReason = errorMessage
      .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '[email]')
      .replace(/https?:\/\/\S+/gi, '[url]')
      .replace(/\b(?:eyJ[a-zA-Z0-9_-]{20,}|sb_secret_[a-zA-Z0-9_-]+)\b/g, '[redacted]')
      .slice(0, 180);
    const diagnostic = `Stage: ${failureStage}; code: ${errorCode}; reason: ${safeReason || 'no error message'}`;
    if (/SUPABASE_URL|SUPABASE_SERVICE_ROLE_KEY|SUPABASE_SERVICE_KEY|VITE_SUPABASE_PUBLISHABLE_KEY/.test(error.message || '')) {
      return serverError(`Newsletter database configuration is missing. Check the Netlify Function environment variables. (${diagnostic})`, error);
    }
    if (error.code === 'PGRST205' || error.code === '42P01') {
      return serverError(`Newsletter storage is missing. Apply the Supabase schema migration that creates newsletter_subscribers. (${diagnostic})`, error);
    }
    if (error.code === '42501') {
      return serverError(`Newsletter database insert permission is missing. Apply the newsletter public-insert migration. (${diagnostic})`, error);
    }
    if (error.code === '23514') {
      return serverError(`Newsletter database rejected the subscription data. Check the newsletter_subscribers constraints. (${diagnostic})`, error);
    }
    return serverError(`Newsletter subscription failed. Please share this diagnostic with support: ${diagnostic}.`, error);
  }
};
