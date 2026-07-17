function requiredEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is required.`);
  return value;
}

function serviceKey() {
  return process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;
}

export async function storeSubmission(submission) {
  const url = requiredEnv('SUPABASE_URL').replace(/\/$/, '');
  const key = serviceKey();
  if (!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY is required.');

  const table = process.env.SUPABASE_FORM_TABLE || 'form_submissions';
  const response = await fetch(`${url}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
    },
    body: JSON.stringify({
      type: submission.type,
      full_name: submission.fullName || null,
      email: submission.email || null,
      phone: submission.phone || null,
      subject: submission.subject || null,
      message: submission.message || null,
      source_page: submission.sourcePage || null,
      ip_address: submission.ipAddress || null,
      user_agent: submission.userAgent || null,
      metadata: submission.payload || {},
      created_at: submission.createdAt,
    }),
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const error = new Error(`Supabase insert failed: ${response.status}`);
    error.details = data;
    if (data && data.code === 'PGRST205') {
      error.message =
        "Supabase table public.form_submissions was not found. Run supabase/migrations/202607170001_create_form_submissions.sql in your Supabase SQL editor, or set SUPABASE_FORM_TABLE to an existing table.";
    }
    throw error;
  }

  return Array.isArray(data) ? data[0] : data;
}
