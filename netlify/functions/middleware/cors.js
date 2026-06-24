/**
 * CORS middleware
 */

/**
 * Handle CORS preflight requests
 * @param {Object} event - Lambda event
 * @returns {Object|null} Response if preflight, null otherwise
 */
const handleCors = (event) => {
  // Handle preflight OPTIONS request
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': process.env.SITE_URL || '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Max-Age': '86400',
      },
      body: '',
    };
  }

  return null;
};

/**
 * Get CORS headers
 * @returns {Object} CORS headers
 */
const getCorsHeaders = () => {
  return {
    'Access-Control-Allow-Origin': process.env.SITE_URL || '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
};

export { handleCors, getCorsHeaders };
