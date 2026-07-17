import { corsHeaders, json } from './lib/submissionUtils.js';

function present(name) {
  return Boolean(process.env[name]);
}

function maskEmail(value) {
  if (!value || !value.includes('@')) return value || null;
  const [user, domain] = value.split('@');
  return `${user.slice(0, 2)}***@${domain}`;
}

export const handler = async (event) => {
  const origin = event.headers.origin || event.headers.Origin || '';
  const headers = corsHeaders(origin);

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'GET') {
    return json(405, { ok: false, error: 'Method not allowed.' }, headers);
  }

  return json(
    200,
    {
      ok: true,
      brevoApiKey: present('BREVO_API_KEY'),
      brevoSenderEmail: maskEmail(process.env.BREVO_SENDER_EMAIL),
      brevoSenderName: process.env.BREVO_SENDER_NAME || null,
      adminEmail: maskEmail(process.env.ADMIN_EMAIL),
      supabaseUrl: present('SUPABASE_URL'),
      supabaseServiceRoleKey: present('SUPABASE_SERVICE_ROLE_KEY') || present('SUPABASE_SERVICE_KEY'),
    },
    headers
  );
};
