/**
 * Email sending utilities using Brevo (Sendinblue)
 */

import https from 'https';

/**
 * Send email via Brevo API
 * @param {Object} emailData - Email data
 * @returns {Promise<Object>} API response
 */
const sendBrevoEmail = async (emailData) => {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    throw new Error('BREVO_API_KEY is not configured');
  }

  const data = JSON.stringify(emailData);
  const options = {
    hostname: 'api.brevo.com',
    path: '/v3/smtp/email',
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
      'Content-Length': data.length,
    },
  };

  return new Promise((resolve, reject) => {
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
            reject(new Error(`Brevo API error: ${response.message || body}`));
          }
        } catch (e) {
          reject(new Error(`Failed to parse Brevo response: ${body}`));
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.write(data);
    req.end();
  });
};

const buildEmailBase = (recipientEmail, recipientName, subject, body) => ({
  sender: {
    name: 'DKollah Foundation',
    email: process.env.CONTACT_EMAIL || 'noreply@dkollah.org',
  },
  to: [
    {
      email: recipientEmail,
      name: recipientName,
    },
  ],
  subject,
  htmlContent: `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0f172a;">
      <div style="max-width: 680px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
        ${body}
        <hr style="margin: 24px 0; border: 0; border-top: 1px solid #e2e8f0;" />
        <p style="margin: 0; font-size: 14px; color: #64748b;">DKollah Foundation for Hope & Development</p>
        <p style="margin: 4px 0 0; font-size: 14px; color: #64748b;">Together, we build hope for a better future.</p>
      </div>
    </div>
  `,
});

/**
 * Send contact form confirmation email to sender
 * @param {string} senderEmail - Sender's email
 * @param {string} senderName - Sender's name
 * @returns {Promise<Object>} Email send result
 */
const sendContactConfirmationEmail = async (senderEmail, senderName) => {
  const emailData = buildEmailBase(
    senderEmail,
    senderName,
    'Thank you for contacting DKollah Foundation',
    `
      <h2 style="margin-top: 0;">Hello ${escapeHtml(senderName)},</h2>
      <p>Thank you for reaching out to us. We have received your message and will get back to you shortly.</p>
      <p>In the meantime, feel free to explore our work and learn more about our programs at <a href="${process.env.SITE_URL || 'https://www.dkollah.org'}">www.dkollah.org</a>.</p>
    `,
  );

  return sendBrevoEmail(emailData);
};

/**
 * Send contact form notification email to organization
 * @param {Object} contactData - Contact form data
 * @returns {Promise<Object>} Email send result
 */
const sendContactNotificationEmail = async (contactData) => {
  const emailData = buildEmailBase(
    process.env.ADMIN_EMAIL || process.env.CONTACT_EMAIL || 'admin@yourdomain.org',
    'DKollah Foundation Admin',
    `New Contact Form Submission: ${escapeHtml(contactData.subject)}`,
    `
      <h2 style="margin-top: 0;">New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(contactData.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(contactData.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(contactData.phone || 'Not provided')}</p>
      <p><strong>Subject:</strong> ${escapeHtml(contactData.subject)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(contactData.message).replace(/\n/g, '<br>')}</p>
      <p><strong>Submitted at:</strong> ${escapeHtml(contactData.submittedAt || new Date().toISOString())}</p>
      <p><strong>Source page:</strong> ${escapeHtml(contactData.sourcePage || 'Unknown')}</p>
    `,
  );

  return sendBrevoEmail(emailData);
};

/**
 * Send newsletter welcome email
 * @param {string} subscriberEmail - Subscriber email
 * @returns {Promise<Object>} Email send result
 */
const sendNewsletterWelcomeEmail = async (subscriberEmail) => {
  const emailData = buildEmailBase(
    subscriberEmail,
    subscriberEmail,
    'Welcome to the DKollah Foundation Newsletter',
    `
      <h2 style="margin-top: 0;">Welcome to Our Newsletter</h2>
      <p>Thank you for subscribing to the DKollah Foundation newsletter. You will now receive updates about our work, impact stories, and upcoming programs.</p>
      <p>We are committed to transparency and impact. We look forward to sharing how your support makes a difference.</p>
    `,
  );

  return sendBrevoEmail(emailData);
};

/**
 * Send donation thank you email
 * @param {string} donorEmail - Donor email
 * @param {string} donorName - Donor name
 * @param {number} amount - Donation amount
 * @param {string} currency - Currency code
 * @returns {Promise<Object>} Email send result
 */
const sendDonationThankYouEmail = async (donorEmail, donorName, amount, currency) => {
  const emailData = buildEmailBase(
    donorEmail,
    donorName,
    'Thank You for Your Generous Donation',
    `
      <h2 style="margin-top: 0;">Thank You, ${escapeHtml(donorName)}!</h2>
      <p>We deeply appreciate your generous donation of <strong>${currency} ${amount}</strong>.</p>
      <p>Your support enables us to continue our mission of hope and development. Together, we are making a real difference in the lives of those we serve.</p>
      <p>You will receive a donation receipt via email shortly for your records.</p>
    `,
  );

  return sendBrevoEmail(emailData);
};

const sendVolunteerApplicationEmail = async (submissionData) => {
  const emailData = buildEmailBase(
    process.env.ADMIN_EMAIL || process.env.CONTACT_EMAIL || 'admin@yourdomain.org',
    'DKollah Foundation Admin',
    'New Volunteer Application',
    `
      <h2 style="margin-top: 0;">New Volunteer Application</h2>
      <p><strong>Name:</strong> ${escapeHtml(submissionData.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(submissionData.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(submissionData.phone || 'Not provided')}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(submissionData.message).replace(/\n/g, '<br>')}</p>
    `,
  );

  return sendBrevoEmail(emailData);
};

const sendPartnershipRequestEmail = async (submissionData) => {
  const emailData = buildEmailBase(
    process.env.ADMIN_EMAIL || process.env.CONTACT_EMAIL || 'admin@yourdomain.org',
    'DKollah Foundation Admin',
    'New Partnership Request',
    `
      <h2 style="margin-top: 0;">New Partnership Request</h2>
      <p><strong>Name:</strong> ${escapeHtml(submissionData.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(submissionData.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(submissionData.phone || 'Not provided')}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(submissionData.message).replace(/\n/g, '<br>')}</p>
    `,
  );

  return sendBrevoEmail(emailData);
};

const sendDonationNotificationEmail = async (donationData) => {
  const emailData = buildEmailBase(
    process.env.ADMIN_EMAIL || process.env.CONTACT_EMAIL || 'admin@yourdomain.org',
    'DKollah Foundation Admin',
    'New Donation Received',
    `
      <h2 style="margin-top: 0;">New Donation Received</h2>
      <p><strong>Donor:</strong> ${escapeHtml(donationData.donor_name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(donationData.email)}</p>
      <p><strong>Amount:</strong> ${escapeHtml(donationData.currency)} ${escapeHtml(String(donationData.amount))}</p>
      <p><strong>Gateway:</strong> ${escapeHtml(donationData.gateway)}</p>
      <p><strong>Notes:</strong> ${escapeHtml(donationData.notes || 'No notes provided')}</p>
    `,
  );

  return sendBrevoEmail(emailData);
};

/**
 * HTML escape helper
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
const escapeHtml = (text) => {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
};

export {
  sendBrevoEmail,
  sendContactConfirmationEmail,
  sendContactNotificationEmail,
  sendNewsletterWelcomeEmail,
  sendDonationThankYouEmail,
  sendVolunteerApplicationEmail,
  sendPartnershipRequestEmail,
  sendDonationNotificationEmail,
};
