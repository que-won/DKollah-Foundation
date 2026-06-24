/**
 * Email sending utilities using Brevo (Sendinblue)
 */

import https from 'https';

/**
 * Send email via Brevo API
 * @param {Object} emailData - Email data
 * @returns {Promise<Object>} API response
 */
const sendBrevoEmail = (emailData) => {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify(emailData);

    const options = {
      hostname: 'api.brevo.com',
      path: '/v3/smtp/email',
      method: 'POST',
      headers: {
        'api-key': process.env.BREVO_API_KEY,
        'Content-Type': 'application/json',
        'Content-Length': data.length,
      },
    };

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

/**
 * Send contact form confirmation email to sender
 * @param {string} senderEmail - Sender's email
 * @param {string} senderName - Sender's name
 * @returns {Promise<Object>} Email send result
 */
const sendContactConfirmationEmail = async (senderEmail, senderName) => {
  const emailData = {
    sender: {
      name: 'DKollah Foundation',
      email: process.env.CONTACT_EMAIL || 'noreply@dkollah.org',
    },
    to: [
      {
        email: senderEmail,
        name: senderName,
      },
    ],
    subject: 'Thank you for contacting DKollah Foundation',
    htmlContent: `
      <h2>Hello ${escapeHtml(senderName)},</h2>
      <p>Thank you for reaching out to us. We have received your message and will get back to you shortly.</p>
      <p>In the meantime, feel free to explore our work and learn more about our programs at <a href="${process.env.SITE_URL}">www.dkollah.org</a></p>
      <hr>
      <p><strong>DKollah Foundation for Hope & Development</strong></p>
      <p>Together, we build hope for a better future.</p>
    `,
  };

  return sendBrevoEmail(emailData);
};

/**
 * Send contact form notification email to organization
 * @param {Object} contactData - Contact form data
 * @returns {Promise<Object>} Email send result
 */
const sendContactNotificationEmail = async (contactData) => {
  const emailData = {
    sender: {
      name: 'DKollah Foundation',
      email: process.env.CONTACT_EMAIL || 'noreply@dkollah.org',
    },
    to: [
      {
        email: process.env.CONTACT_EMAIL || 'info@dkollah.org',
        name: 'DKollah Foundation',
      },
    ],
    subject: `New Contact Form Submission: ${escapeHtml(contactData.subject)}`,
    htmlContent: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(contactData.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(contactData.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(contactData.phone)}</p>
      <p><strong>Subject:</strong> ${escapeHtml(contactData.subject)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeHtml(contactData.message).replace(/\n/g, '<br>')}</p>
    `,
  };

  return sendBrevoEmail(emailData);
};

/**
 * Send newsletter welcome email
 * @param {string} subscriberEmail - Subscriber email
 * @returns {Promise<Object>} Email send result
 */
const sendNewsletterWelcomeEmail = async (subscriberEmail) => {
  const emailData = {
    sender: {
      name: 'DKollah Foundation',
      email: process.env.CONTACT_EMAIL || 'noreply@dkollah.org',
    },
    to: [
      {
        email: subscriberEmail,
      },
    ],
    subject: 'Welcome to DKollah Foundation Newsletter',
    htmlContent: `
      <h2>Welcome to Our Newsletter</h2>
      <p>Thank you for subscribing to the DKollah Foundation newsletter. You'll now receive updates about our work, impact stories, and upcoming programs.</p>
      <p>We're committed to transparency and impact. Look forward to hearing about how your support makes a difference.</p>
      <hr>
      <p><strong>DKollah Foundation for Hope & Development</strong></p>
      <p>Together, we build hope for a better future.</p>
    `,
  };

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
  const emailData = {
    sender: {
      name: 'DKollah Foundation',
      email: process.env.CONTACT_EMAIL || 'noreply@dkollah.org',
    },
    to: [
      {
        email: donorEmail,
        name: donorName,
      },
    ],
    subject: 'Thank You for Your Generous Donation',
    htmlContent: `
      <h2>Thank You, ${escapeHtml(donorName)}!</h2>
      <p>We deeply appreciate your generous donation of <strong>${currency} ${amount}</strong>.</p>
      <p>Your support enables us to continue our mission of hope and development. Together, we're making a real difference in the lives of those we serve.</p>
      <p>You will receive a donation receipt via email shortly for your tax records.</p>
      <hr>
      <p><strong>DKollah Foundation for Hope & Development</strong></p>
      <p>Together, we build hope for a better future.</p>
    `,
  };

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
};
