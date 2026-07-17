import { sendSubmissionEmails } from './lib/brevo.js';
import { storeSubmission } from './lib/supabaseRest.js';
import {
  corsHeaders,
  hasSpamSignals,
  isAllowedOrigin,
  json,
  normalizeSubmission,
  parseBody,
  preventDuplicate,
  rateLimit,
  validateSubmission,
} from './lib/submissionUtils.js';

export const handler = async (event) => {
  const origin = event.headers.origin || event.headers.Origin || '';
  const headers = corsHeaders(origin);

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return json(405, { ok: false, error: 'Method not allowed.' }, headers);
  }

  if (!isAllowedOrigin(origin)) {
    console.warn('Blocked disallowed origin', { origin });
    return json(403, { ok: false, error: 'Origin is not allowed.' }, headers);
  }

  try {
    const body = parseBody(event);
    const submission = normalizeSubmission(body, event);

    if (!rateLimit(submission.ipAddress)) {
      console.warn('Rate limit exceeded', {
        type: submission.type,
        ipAddress: submission.ipAddress,
      });
      return json(429, { ok: false, error: 'Too many submissions. Please try again later.' }, headers);
    }

    if (hasSpamSignals(body)) {
      console.warn('Honeypot submission blocked', {
        type: submission.type,
        ipAddress: submission.ipAddress,
      });
      return json(200, { ok: true, message: 'Submission received.' }, headers);
    }

    const validation = validateSubmission(submission);
    if (!validation.valid) {
      return json(
        422,
        {
          ok: false,
          error: 'Validation failed.',
          fields: validation.errors,
        },
        headers
      );
    }

    if (!preventDuplicate(submission)) {
      return json(409, { ok: false, error: 'Duplicate submission detected.' }, headers);
    }

    const stored = await storeSubmission(submission);
    const emailResult = await sendSubmissionEmails(submission);

    console.info('Form submission processed', {
      id: stored && stored.id,
      type: submission.type,
      email: submission.email,
      sourcePage: submission.sourcePage,
      adminEmailSent: Boolean(emailResult.admin),
      confirmationEmailSent: Boolean(emailResult.confirmation),
    });

    return json(
      200,
      {
        ok: true,
        message: 'Submission received successfully.',
        submissionId: stored && stored.id,
        email: {
          admin: Boolean(emailResult.admin),
          confirmation: Boolean(emailResult.confirmation),
        },
      },
      headers
    );
  } catch (error) {
    const statusCode = error.statusCode || 500;
    console.error('Form submission failed', {
      statusCode,
      message: error.message,
      details: error.details,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
    });

    return json(
      statusCode,
      {
        ok: false,
        code: error.publicCode || undefined,
        error:
          statusCode >= 500
            ? 'We could not process your submission right now. Please try again shortly.'
            : error.message,
      },
      headers
    );
  }
};
