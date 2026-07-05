import { handleCors } from './middleware/cors.js';
import { checkRateLimit, getClientIp, rateLimitResponse } from './middleware/rateLimiter.js';
import { sanitizeInput, buildSubmissionMetadata } from './utils/validation.js';
import { saveContactMessage, saveDonation, saveNewsletterSubscriber } from './utils/supabase.js';
import {
  sendContactConfirmationEmail,
  sendContactNotificationEmail,
  sendNewsletterWelcomeEmail,
  sendVolunteerApplicationEmail,
  sendPartnershipRequestEmail,
  sendDonationThankYouEmail,
  sendDonationNotificationEmail,
} from './utils/email.js';
import { success, validationError, serverError } from './utils/response.js';

const getSubmissionType = (body = {}) => {
  if (typeof body.type === 'string' && body.type.trim()) {
    return body.type.trim().toLowerCase();
  }

  return 'contact';
};

const buildContactLikePayload = (type, body, metadata) => {
  const subject = sanitizeInput(body.subject || `${type} request`);
  const message = sanitizeInput(
    body.message || body.notes || `${body.area || body.organization || ''} ${body.availability || ''}`.trim()
  );

  return {
    name: sanitizeInput(body.name || body.fullName || ''),
    email: sanitizeInput(body.email || ''),
    phone: sanitizeInput(body.phone || body.mobile || ''),
    subject,
    message,
    status: 'new',
    source_page: body.source || metadata.sourcePage,
    user_agent: metadata.userAgent,
    ip_address: metadata.ipAddress,
    submitted_at: new Date().toISOString(),
  };
};

export const handler = async (event) => {
  const corsResponse = handleCors(event);
  if (corsResponse) return corsResponse;

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ success: false, message: 'Method not allowed' }),
    };
  }

  try {
    const clientIp = getClientIp(event);
    const rateLimit = checkRateLimit(`forms:${clientIp}`, 20, 3600000);
    if (!rateLimit.allowed) {
      return rateLimitResponse(rateLimit.retryAfter);
    }

    let body = {};
    try {
      body = JSON.parse(event.body || '{}');
    } catch (error) {
      return validationError(['Invalid JSON format']);
    }

    const type = getSubmissionType(body);
    const metadata = buildSubmissionMetadata(event);

    if (type === 'newsletter') {
      const email = sanitizeInput(body.email || '');
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return validationError(['Please provide a valid email address']);
      }

      const subscriber = await saveNewsletterSubscriber(email);
      await sendNewsletterWelcomeEmail(email);
      return success({ id: subscriber.id }, 'Successfully subscribed to our newsletter.', 201);
    }

    if (type === 'donation') {
      const donationPayload = {
        donor_name: sanitizeInput(body.name || `${body.firstName || ''} ${body.lastName || ''}`.trim()),
        email: sanitizeInput(body.email || ''),
        amount: Number(body.amount || body.selectedAmount || 0),
        currency: sanitizeInput(body.currency || 'NGN'),
        gateway: sanitizeInput(body.gateway || 'manual'),
        transaction_reference: sanitizeInput(body.transactionReference || `manual-${Date.now()}`),
        payment_status: 'completed',
        receipt_sent: false,
        notes: sanitizeInput(body.notes || `Donation ${body.frequency || 'one-time'} via ${body.paymentMethod || 'manual'}`),
      };

      if (!donationPayload.donor_name || !donationPayload.email || donationPayload.amount <= 0) {
        return validationError(['Please provide your name, email, and a valid donation amount']);
      }

      const savedDonation = await saveDonation(donationPayload);
      await sendDonationThankYouEmail(donationPayload.email, donationPayload.donor_name, donationPayload.amount, donationPayload.currency);
      await sendDonationNotificationEmail(donationPayload);

      return success({ id: savedDonation.id }, 'Thank you for your generous donation.', 201);
    }

    const submission = buildContactLikePayload(type, body, metadata);
    if (!submission.name || !submission.email || !submission.message || !submission.subject) {
      return validationError(['Please provide your name, email, and a message']);
    }

    const saved = await saveContactMessage(submission);

    if (type === 'volunteer') {
      await sendVolunteerApplicationEmail(submission);
    } else if (type === 'partnership') {
      await sendPartnershipRequestEmail(submission);
    } else {
      await sendContactConfirmationEmail(submission.email, submission.name);
      await sendContactNotificationEmail({ ...submission, submittedAt: submission.submitted_at, sourcePage: submission.source_page });
    }

    return success({ id: saved.id }, 'Your submission was received successfully.', 201);
  } catch (error) {
    console.error('[FORMS_HANDLER_ERROR]', error);
    return serverError('We could not process your submission right now. Please try again later.', error);
  }
};
