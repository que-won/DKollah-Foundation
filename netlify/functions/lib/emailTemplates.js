const brand = {
  name: process.env.SITE_NAME || 'DKollah Foundation',
  primary: '#14532d',
  accent: '#f59e0b',
};

export function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDate(value) {
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: process.env.NOTIFICATION_TIMEZONE || 'UTC',
  }).format(new Date(value));
}

function row(label, value) {
  if (value === undefined || value === null || value === '') return '';
  return `
    <tr>
      <td style="padding:10px 12px;border-bottom:1px solid #e5e7eb;color:#4b5563;font-weight:600;width:34%;">${escapeHtml(label)}</td>
      <td style="padding:10px 12px;border-bottom:1px solid #e5e7eb;color:#111827;">${escapeHtml(value)}</td>
    </tr>`;
}

function shell(title, intro, rows, message) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(title)}</title>
  </head>
  <body style="margin:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#111827;">
    <div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(intro)}</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f4f6;padding:28px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;background:#ffffff;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
            <tr>
              <td style="background:${brand.primary};padding:24px 28px;color:#ffffff;">
                <div style="font-size:13px;letter-spacing:.04em;text-transform:uppercase;opacity:.85;">${escapeHtml(brand.name)}</div>
                <h1 style="margin:8px 0 0;font-size:24px;line-height:1.3;">${escapeHtml(title)}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 28px;">
                <p style="margin:0 0 18px;color:#374151;font-size:15px;line-height:1.6;">${escapeHtml(intro)}</p>
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e5e7eb;border-radius:6px;border-collapse:separate;overflow:hidden;">
                  ${rows}
                </table>
                ${message ? `
                  <div style="margin-top:22px;">
                    <h2 style="font-size:15px;margin:0 0 8px;color:#111827;">Message</h2>
                    <div style="white-space:pre-wrap;background:#f9fafb;border:1px solid #e5e7eb;border-radius:6px;padding:14px;color:#1f2937;line-height:1.6;">${escapeHtml(message)}</div>
                  </div>` : ''}
              </td>
            </tr>
            <tr>
              <td style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:16px 28px;color:#6b7280;font-size:12px;">
                This notification was generated automatically from the ${escapeHtml(brand.name)} website.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function paragraph(value) {
  return `<p style="margin:0 0 16px;color:#374151;font-size:15px;line-height:1.7;">${escapeHtml(value)}</p>`;
}

function bulletList(items) {
  return `
    <ul style="margin:0 0 20px;padding:0;list-style:none;">
      ${items
        .map(
          (item) => `
            <li style="margin:0 0 10px;color:#1f2937;font-size:15px;line-height:1.6;">
              <span style="display:inline-block;width:28px;">${escapeHtml(item.icon)}</span>${escapeHtml(item.text)}
            </li>`
        )
        .join('')}
    </ul>`;
}

function confirmationShell(title, greetingName, introHtml, sectionsHtml, closingHtml) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(title)}</title>
  </head>
  <body style="margin:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:#111827;">
    <div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(title)}</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f4f6;padding:28px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;background:#ffffff;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">
            <tr>
              <td style="background:${brand.primary};padding:24px 28px;color:#ffffff;">
                <div style="font-size:13px;letter-spacing:.04em;text-transform:uppercase;opacity:.85;">${escapeHtml(brand.name)}</div>
                <h1 style="margin:8px 0 0;font-size:24px;line-height:1.3;">${escapeHtml(title)}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:24px 28px;">
                <p style="margin:0 0 16px;color:#111827;font-size:16px;line-height:1.6;">Dear ${escapeHtml(greetingName)},</p>
                ${introHtml}
                ${sectionsHtml}
                ${closingHtml}
              </td>
            </tr>
            <tr>
              <td style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:16px 28px;color:#6b7280;font-size:12px;">
                ${escapeHtml(brand.name)} · Empowering Communities, Transforming Lives.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function contactConfirmationTemplate(submission) {
  const name = submission.fullName || 'Friend';
  const workItems = [
    { icon: '📚', text: 'Education Support and Scholarships' },
    { icon: '🩺', text: 'Community Health Programs' },
    { icon: '🌱', text: 'Youth Empowerment and Skills Development' },
    { icon: '🤝', text: 'Humanitarian Relief and Social Support' },
    { icon: '💼', text: 'Economic Empowerment Initiatives' },
    { icon: '🌍', text: 'Community Development Projects' },
  ];

  return {
    subject: 'Thank You for Contacting DKollah Foundation',
    html: confirmationShell(
      'Thank You for Contacting DKollah Foundation',
      name,
      [
        paragraph('Thank you for reaching out to DKollah Foundation.'),
        paragraph('We have successfully received your message, and a member of our team will review it as soon as possible. We strive to respond within 1-2 business days.'),
      ].join(''),
      `
        <h2 style="font-size:18px;margin:24px 0 12px;color:#111827;">What We Do</h2>
        ${paragraph('At DKollah Foundation, we are committed to creating lasting impact through community-centered initiatives, including:')}
        ${bulletList(workItems)}
        ${paragraph("We believe that lasting change begins with empowered communities, and we're grateful for your interest in our work.")}
        ${paragraph('If your inquiry is urgent, you can reply directly to this email or visit our website to learn more about our ongoing programs.')}
      `,
      `
        ${paragraph('Thank you for connecting with us. We look forward to speaking with you.')}
        <p style="margin:24px 0 0;color:#111827;font-size:15px;line-height:1.7;">Warm regards,<br><strong>DKollah Foundation</strong></p>
        <p style="margin:16px 0 0;color:${brand.primary};font-size:15px;line-height:1.7;font-weight:700;">"Empowering Communities, Transforming Lives."</p>
      `
    ),
  };
}

function newsletterConfirmationTemplate(submission) {
  const name = submission.fullName || 'Friend';
  const updateItems = [
    { icon: '🌟', text: 'Community outreach programs' },
    { icon: '📚', text: 'Education initiatives' },
    { icon: '🩺', text: 'Health campaigns' },
    { icon: '👥', text: 'Volunteer opportunities' },
    { icon: '🤝', text: 'Partnership opportunities' },
    { icon: '🎉', text: 'Upcoming events and campaigns' },
    { icon: '📈', text: 'Project progress and success stories' },
  ];

  const highlights = [
    { icon: '•', text: 'Supporting vulnerable children through education initiatives.' },
    { icon: '•', text: 'Organizing community health awareness activities.' },
    { icon: '•', text: 'Empowering youth through leadership and skills development.' },
    { icon: '•', text: 'Expanding partnerships to reach more communities in Liberia.' },
  ];

  return {
    subject: 'Welcome to the DKollah Foundation Community!',
    html: confirmationShell(
      'Welcome to the DKollah Foundation Community!',
      name,
      [
        paragraph('Thank you for subscribing to the DKollah Foundation Newsletter.'),
        paragraph("We're excited to have you join our growing community of supporters, volunteers, and partners who are passionate about creating positive change."),
      ].join(''),
      `
        <h2 style="font-size:18px;margin:24px 0 12px;color:#111827;">What You'll Receive</h2>
        ${paragraph("As a subscriber, you'll receive updates about:")}
        ${bulletList(updateItems)}
        <h2 style="font-size:18px;margin:24px 0 12px;color:#111827;">Recent Highlights</h2>
        ${paragraph("Here's a glimpse of some of the work we're doing:")}
        ${bulletList(highlights)}
        ${paragraph("We're excited to share future milestones with you and keep you informed about the impact we're making together.")}
      `,
      `
        ${paragraph('Thank you for being part of the journey.')}
        <p style="margin:24px 0 0;color:#111827;font-size:15px;line-height:1.7;">Warm regards,<br><strong>DKollah Foundation</strong></p>
        <p style="margin:16px 0 0;color:${brand.primary};font-size:15px;line-height:1.7;font-weight:700;">"Together, we can create lasting change."</p>
      `
    ),
  };
}

function baseRows(submission) {
  const payload = submission.payload || {};
  return [
    row('Full Name', submission.fullName),
    row('Email Address', submission.email),
    row('Phone Number', submission.phone),
    row('Subject', submission.subject),
    row('Date & Time', formatDate(submission.createdAt)),
    row('IP Address', submission.ipAddress),
    row('User Agent', submission.userAgent),
    row('Source Page', submission.sourcePage),
    row('Donation Amount', payload.amount || payload.donationAmount),
    row('Organization', payload.organization || payload.company || payload.orgName),
    row('Interest Area', payload.interest || payload.area || payload.program),
  ].join('');
}

export function templateFor(type, submission) {
  const titleByType = {
    contact: 'New Contact Message',
    volunteer: 'New Volunteer Application',
    donation: 'New Donation Notification',
    partnership: 'New Partnership Request',
    newsletter: 'New Newsletter Subscription',
    general: 'New Website Form Submission',
  };

  const introByType = {
    contact: 'A new contact message was submitted from the website.',
    volunteer: 'A new volunteer application was submitted from the website.',
    donation: 'A donation form was submitted from the website.',
    partnership: 'A new partnership request was submitted from the website.',
    newsletter: 'A visitor subscribed to the newsletter.',
    general: 'A website form was submitted.',
  };

  return shell(
    titleByType[type] || titleByType.general,
    introByType[type] || introByType.general,
    baseRows(submission),
    submission.message
  );
}

export function confirmationTemplate(type, submission) {
  if (type === 'contact') return contactConfirmationTemplate(submission);
  if (type === 'newsletter') return newsletterConfirmationTemplate(submission);

  const subjectByType = {
    contact: 'Thank you for contacting us',
    volunteer: 'Thank you for applying to volunteer',
    donation: 'Thank you for supporting our work',
    partnership: 'Thank you for your partnership request',
    newsletter: 'Thank you for subscribing',
    general: 'Thank you for your submission',
  };

  const introByType = {
    contact: 'We received your message and our team will get back to you soon.',
    volunteer: 'We received your volunteer application and appreciate your willingness to serve.',
    donation: 'We received your donation submission and appreciate your support.',
    partnership: 'We received your partnership request and will review it carefully.',
    newsletter: 'You are now on our newsletter list. Thank you for staying connected.',
    general: 'We received your submission and appreciate you reaching out.',
  };

  const rows = [
    row('Full Name', submission.fullName),
    row('Email Address', submission.email),
    row('Subject', submission.subject),
    row('Date & Time', formatDate(submission.createdAt)),
  ].join('');

  return {
    subject: subjectByType[type] || subjectByType.general,
    html: shell(
      subjectByType[type] || subjectByType.general,
      introByType[type] || introByType.general,
      rows,
      ''
    ),
  };
}
