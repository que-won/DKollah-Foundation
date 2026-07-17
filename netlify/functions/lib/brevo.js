import { confirmationTemplate, templateFor } from './emailTemplates.js';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function sender() {
  return {
    name: process.env.BREVO_SENDER_NAME || process.env.SITE_NAME || 'DKollah Foundation',
    email: process.env.BREVO_SENDER_EMAIL || 'no-reply@yourdomain.org',
  };
}

async function sendBrevoEmail({ to, subject, html, replyTo }) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    const error = new Error('BREVO_API_KEY is required.');
    error.publicCode = 'missing_brevo_api_key';
    throw error;
  }

  const body = {
    sender: sender(),
    to: Array.isArray(to) ? to : [to],
    subject,
    htmlContent: html,
  };

  if (replyTo && replyTo.email) {
    body.replyTo = {
      email: replyTo.email,
      name: replyTo.name || undefined,
    };
  }

  let lastError;
  const attempts = Number(process.env.BREVO_RETRY_ATTEMPTS || 3);

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
          'api-key': apiKey,
        },
        body: JSON.stringify(body),
      });

      const responseText = await response.text();
      const responseBody = responseText ? JSON.parse(responseText) : {};

      if (response.ok) {
        return responseBody;
      }

      lastError = new Error(`Brevo email failed: ${response.status}`);
      lastError.statusCode = response.status;
      lastError.publicCode = `brevo_${response.status}`;
      lastError.details = responseBody;
    } catch (error) {
      lastError = error;
    }

    console.warn('Brevo email attempt failed', {
      attempt,
      to: body.to.map((recipient) => recipient.email),
      sender: body.sender.email,
      statusCode: lastError.statusCode,
      message: lastError.message,
      details: lastError.details,
    });

    if (attempt < attempts) {
      await sleep(300 * attempt);
    }
  }

  throw lastError;
}

export async function sendSubmissionEmails(submission) {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@yourdomain.org';
  const typeLabel = submission.type.charAt(0).toUpperCase() + submission.type.slice(1);

  const emailJobs = [
    sendBrevoEmail({
      to: [{ email: adminEmail, name: `${submission.type} notifications` }],
      subject: `[${typeLabel}] New website submission`,
      html: templateFor(submission.type, submission),
      replyTo: submission.email
        ? { email: submission.email, name: submission.fullName || submission.email }
        : undefined,
    }).then((result) => ({ kind: 'admin', result })),
  ];

  if (submission.email) {
    const confirmation = confirmationTemplate(submission.type, submission);
    emailJobs.push(
      sendBrevoEmail({
        to: [{ email: submission.email, name: submission.fullName || submission.email }],
        subject: confirmation.subject,
        html: confirmation.html,
        replyTo: { email: adminEmail, name: process.env.SITE_NAME || 'DKollah Foundation' },
      }).then((result) => ({ kind: 'confirmation', result }))
    );
  }

  const settled = await Promise.allSettled(emailJobs);
  const failed = settled.filter((item) => item.status === 'rejected');
  const sent = settled
    .filter((item) => item.status === 'fulfilled')
    .reduce((acc, item) => {
      acc[item.value.kind] = item.value.result;
      return acc;
    }, {});

  if (failed.length > 0) {
    console.error('One or more notification emails failed', {
      failures: failed.map((item) => ({
        message: item.reason && item.reason.message,
        details: item.reason && item.reason.details,
      })),
    });

    const error = new Error('One or more notification emails failed.');
    error.details = failed.map((item) => item.reason && (item.reason.details || item.reason.message));
    error.publicCode = failed[0].reason && failed[0].reason.publicCode;
    error.sent = sent;
    throw error;
  }

  return {
    admin: sent.admin || null,
    confirmation: sent.confirmation || null,
  };
}
