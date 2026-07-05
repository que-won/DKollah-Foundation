/**
 * Contact Form Endpoint
 * POST /api/contact
 * Handles contact form submissions
 */

import { handleCors } from './middleware/cors.js';
import { checkRateLimit, getClientIp, rateLimitResponse } from './middleware/rateLimiter.js';
import { validateContactForm, sanitizeInput, buildSubmissionMetadata } from './utils/validation.js';
import { saveContactMessage } from './utils/supabase.js';
import { sendContactConfirmationEmail, sendContactNotificationEmail } from './utils/email.js';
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
    const rateLimit = checkRateLimit(clientIp, 5, 3600000); // 5 requests per hour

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
    const validation = validateContactForm(body);
    if (!validation.valid) {
      return validationError(validation.errors);
    }

    const metadata = buildSubmissionMetadata(event);

    const messageData = {
      name: sanitizeInput(body.name),
      email: sanitizeInput(body.email),
      phone: sanitizeInput(body.phone),
      subject: sanitizeInput(body.subject),
      message: sanitizeInput(body.message),
      status: 'new',
      source_page: body.source || metadata.sourcePage,
      user_agent: metadata.userAgent,
      ip_address: metadata.ipAddress,
      submitted_at: new Date().toISOString(),
    };

    const savedMessage = await saveContactMessage(messageData);

    await sendContactConfirmationEmail(messageData.email, messageData.name);
    await sendContactNotificationEmail({
      ...messageData,
      submittedAt: messageData.submitted_at,
      sourcePage: messageData.source_page,
    });

    return success(
      { id: savedMessage.id },
      'Thank you for your message. We will be in touch shortly.',
      201
    );
  } catch (error) {
    console.error('[CONTACT_HANDLER_ERROR]', error);
    return serverError('Failed to process your contact form. Please try again later.', error);
  }
};
