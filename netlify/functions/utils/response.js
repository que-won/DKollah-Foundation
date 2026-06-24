/**
 * Standardized API response handler
 * All API endpoints return consistent JSON structure
 */

/**
 * Success response
 * @param {Object} data - Response data
 * @param {string} message - Success message
 * @param {number} statusCode - HTTP status code
 * @returns {Object} Formatted response
 */
const success = (data = {}, message = 'Operation completed successfully', statusCode = 200) => {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': process.env.SITE_URL || '*',
    },
    body: JSON.stringify({
      success: true,
      message,
      data,
    }),
  };
};

/**
 * Error response
 * @param {string} message - Error message
 * @param {Array} errors - Array of error details
 * @param {number} statusCode - HTTP status code
 * @returns {Object} Formatted response
 */
const error = (message = 'An error occurred', errors = [], statusCode = 400) => {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': process.env.SITE_URL || '*',
    },
    body: JSON.stringify({
      success: false,
      message,
      errors: Array.isArray(errors) ? errors : [errors],
    }),
  };
};

/**
 * Validation error response
 * @param {Array|string} errors - Validation errors
 * @returns {Object} Formatted error response
 */
const validationError = (errors = []) => {
  return error('Validation failed', errors, 400);
};

/**
 * Unauthorized response
 * @param {string} message - Error message
 * @returns {Object} Formatted error response
 */
const unauthorized = (message = 'Unauthorized') => {
  return error(message, [], 401);
};

/**
 * Not found response
 * @param {string} message - Error message
 * @returns {Object} Formatted error response
 */
const notFound = (message = 'Resource not found') => {
  return error(message, [], 404);
};

/**
 * Server error response
 * @param {string} message - Error message
 * @param {string} errorDetails - Detailed error info for logging
 * @returns {Object} Formatted error response
 */
const serverError = (message = 'Internal server error', errorDetails = null) => {
  if (errorDetails) {
    console.error('[SERVER_ERROR]', errorDetails);
  }
  return error(message, [], 500);
};

export {
  success,
  error,
  validationError,
  unauthorized,
  notFound,
  serverError,
};
