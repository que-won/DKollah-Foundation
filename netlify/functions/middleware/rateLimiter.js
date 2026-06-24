/**
 * Simple rate limiter using in-memory storage
 * For production, use Redis or Supabase
 */

// Store: { key: { count: number, resetTime: timestamp } }
const store = {};

/**
 * Rate limit check
 * @param {string} identifier - Unique identifier (IP, email, etc.)
 * @param {number} maxRequests - Max requests allowed
 * @param {number} windowMs - Time window in milliseconds
 * @returns {Object} { allowed: boolean, remaining: number, resetTime: number }
 */
const checkRateLimit = (identifier, maxRequests = 5, windowMs = 60000) => {
  const now = Date.now();
  const key = `rate_limit:${identifier}`;

  let record = store[key];

  // Initialize or reset if window expired
  if (!record || now > record.resetTime) {
    record = {
      count: 0,
      resetTime: now + windowMs,
    };
    store[key] = record;
  }

  // Increment counter
  record.count++;

  const allowed = record.count <= maxRequests;
  const remaining = Math.max(0, maxRequests - record.count);
  const resetTime = record.resetTime;

  return {
    allowed,
    remaining,
    resetTime,
    retryAfter: allowed ? null : Math.ceil((resetTime - now) / 1000),
  };
};

/**
 * Get client IP address
 * @param {Object} event - Lambda event
 * @returns {string} Client IP address
 */
const getClientIp = (event) => {
  return (
    event.headers['x-forwarded-for']?.split(',')[0].trim() ||
    event.headers['x-client-ip'] ||
    event.headers['cf-connecting-ip'] ||
    'unknown'
  );
};

/**
 * Create rate limit response
 * @param {number} retryAfter - Seconds to retry after
 * @returns {Object} Rate limit error response
 */
const rateLimitResponse = (retryAfter) => {
  return {
    statusCode: 429,
    headers: {
      'Content-Type': 'application/json',
      'Retry-After': retryAfter.toString(),
      'Access-Control-Allow-Origin': process.env.SITE_URL || '*',
    },
    body: JSON.stringify({
      success: false,
      message: 'Too many requests. Please try again later.',
      retryAfter,
    }),
  };
};

// Cleanup old records periodically (runs every hour)
setInterval(() => {
  const now = Date.now();
  Object.keys(store).forEach((key) => {
    if (now > store[key].resetTime + 3600000) {
      delete store[key];
    }
  });
}, 3600000);

export { checkRateLimit, getClientIp, rateLimitResponse };
