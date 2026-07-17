const MAX_BODY_BYTES = 64 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = Number(process.env.FORM_RATE_LIMIT_MAX || 8);
const DUPLICATE_WINDOW_MS = 60 * 1000;

const rateLimitStore = new Map();
const duplicateStore = new Map();

export function json(statusCode, body, extraHeaders = {}) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...extraHeaders,
    },
    body: JSON.stringify(body),
  };
}

function getAllowedOrigins() {
  return [
    process.env.URL,
    process.env.DEPLOY_PRIME_URL,
    process.env.SITE_URL,
    ...(process.env.ALLOWED_ORIGINS || '').split(','),
  ]
    .map((origin) => origin && origin.trim())
    .filter(Boolean);
}

export function corsHeaders(origin) {
  const allowedOrigins = getAllowedOrigins();
  const allowOrigin =
    allowedOrigins.length === 0 || allowedOrigins.includes(origin)
      ? origin || allowedOrigins[0] || '*'
      : '';

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Headers': 'Content-Type, X-Requested-With',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    Vary: 'Origin',
  };
}

export function isAllowedOrigin(origin) {
  const allowedOrigins = getAllowedOrigins();
  return !origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin);
}

function getClientIp(event) {
  const header =
    event.headers['x-nf-client-connection-ip'] ||
    event.headers['client-ip'] ||
    event.headers['x-forwarded-for'] ||
    '';
  return String(header).split(',')[0].trim();
}

function cleanString(value, max = 2000) {
  if (value === undefined || value === null) return '';
  return String(value)
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]*>/g, '')
    .trim()
    .slice(0, max);
}

function sanitize(value) {
  if (Array.isArray(value)) return value.map((item) => sanitize(item));
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [cleanString(key, 80), sanitize(entry)])
    );
  }
  return cleanString(value);
}

export function parseBody(event) {
  if (!event.body) return {};
  const byteLength = Buffer.byteLength(event.body, event.isBase64Encoded ? 'base64' : 'utf8');
  if (byteLength > MAX_BODY_BYTES) {
    const error = new Error('Request body is too large.');
    error.statusCode = 413;
    throw error;
  }

  const raw = event.isBase64Encoded
    ? Buffer.from(event.body, 'base64').toString('utf8')
    : event.body;

  try {
    return JSON.parse(raw);
  } catch (error) {
    error.statusCode = 400;
    error.message = 'Invalid JSON request body.';
    throw error;
  }
}

function hasAnyKey(payload, patterns) {
  return Object.keys(payload || {}).some((key) => {
    const normalized = key.toLowerCase();
    return patterns.some((pattern) => pattern.test(normalized));
  });
}

function normalizeType(value, payload = {}) {
  const type = cleanString(value, 40).toLowerCase();
  if (['contact', 'volunteer', 'donation', 'partnership', 'newsletter'].includes(type)) {
    return type;
  }

  const hasEmail = hasAnyKey(payload, [/email$/]);
  const hasName = hasAnyKey(payload, [/^name$/, /name$/, /fullname$/]);
  const hasMessage = hasAnyKey(payload, [/message$/, /comments$/, /details$/, /description$/]);
  const hasSubject = hasAnyKey(payload, [/subject$/, /topic$/, /reason$/]);

  if (hasEmail && !hasName && !hasMessage && !hasSubject) {
    return 'newsletter';
  }

  return 'general';
}

function first(payload, keys, patterns = []) {
  for (const key of keys) {
    if (payload[key] !== undefined && payload[key] !== null && payload[key] !== '') {
      return payload[key];
    }
  }

  for (const [key, value] of Object.entries(payload)) {
    if (value === undefined || value === null || value === '') continue;
    const normalized = key.toLowerCase();
    if (patterns.some((pattern) => pattern.test(normalized))) return value;
  }

  return '';
}

export function normalizeSubmission(body, event) {
  const payload = sanitize(body.payload || body.fields || body);
  const type = normalizeType(body.type || payload.formType || payload.type || payload.form, payload);
  const createdAt = new Date().toISOString();

  return {
    type,
    fullName: cleanString(
      first(payload, ['fullName', 'name', 'full_name', 'firstName'], [/^name$/, /name$/, /fullname$/]),
      160
    ),
    email: cleanString(
      first(payload, ['email', 'emailAddress', 'email_address'], [/email$/]),
      254
    ).toLowerCase(),
    phone: cleanString(
      first(payload, ['phone', 'phoneNumber', 'phone_number', 'tel'], [/phone$/, /tel$/]),
      80
    ),
    subject: cleanString(first(payload, ['subject', 'topic', 'reason'], [/subject$/, /topic$/, /reason$/]), 180),
    message: cleanString(
      first(payload, ['message', 'comments', 'note', 'details', 'description'], [
        /message$/,
        /comments$/,
        /note$/,
        /details$/,
        /description$/,
      ]),
      5000
    ),
    sourcePage: cleanString(body.sourcePage || payload.sourcePage || payload.page || '', 500),
    userAgent: cleanString(event.headers['user-agent'] || '', 500),
    ipAddress: getClientIp(event),
    createdAt,
    payload,
  };
}

export function validateSubmission(submission) {
  const errors = {};
  const payload = submission.payload || {};

  if (submission.type !== 'newsletter' && !submission.fullName) {
    errors.fullName = 'Full name is required.';
  }

  if (!submission.email) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submission.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (submission.phone && !/^[+()\-\s.\d]{7,30}$/.test(submission.phone)) {
    errors.phone = 'Enter a valid phone number.';
  }

  if (submission.type === 'contact' && !submission.message) {
    errors.message = 'Message is required.';
  }

  if (submission.type === 'partnership') {
    const organization = payload.organization || payload.company || payload.orgName;
    if (!organization) errors.organization = 'Organization is required.';
    if (!submission.message) errors.message = 'Message is required.';
  }

  if (submission.type === 'volunteer' && !submission.phone) {
    errors.phone = 'Phone number is required.';
  }

  if (submission.type === 'donation') {
    const amount = payload.amount || payload.donationAmount;
    if (amount !== undefined && amount !== '' && Number(amount) <= 0) {
      errors.amount = 'Donation amount must be greater than zero.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function hasSpamSignals(body) {
  const payload = body.payload || body.fields || body;
  const honeypotFields = ['_dkollah_company_site', '_hp', 'formWebsite', 'botField'];
  return honeypotFields.some((field) => payload[field]);
}

function pruneStore(store, now, ttl) {
  for (const [key, value] of store.entries()) {
    if (now - value.firstSeen > ttl) store.delete(key);
  }
}

export function rateLimit(ip) {
  const now = Date.now();
  pruneStore(rateLimitStore, now, RATE_LIMIT_WINDOW_MS);

  const key = ip || 'unknown';
  const current = rateLimitStore.get(key) || { count: 0, firstSeen: now };
  current.count += 1;
  rateLimitStore.set(key, current);

  return current.count <= RATE_LIMIT_MAX;
}

export function preventDuplicate(submission) {
  const now = Date.now();
  pruneStore(duplicateStore, now, DUPLICATE_WINDOW_MS);
  const key = [
    submission.type,
    submission.email,
    submission.ipAddress,
    submission.subject,
    submission.message.slice(0, 120),
  ].join('|');

  if (duplicateStore.has(key)) return false;
  duplicateStore.set(key, { firstSeen: now });
  return true;
}
