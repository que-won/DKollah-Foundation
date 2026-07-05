/**
 * Input validation utilities
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email
 */
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 255;
};

/**
 * Validate phone number (basic international format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} True if valid phone
 */
const validatePhone = (phone) => {
  const phoneRegex = /^[\d\s\-\+\(\)]{7,}$/;
  return phoneRegex.test(phone) && phone.length <= 20;
};

/**
 * Validate required string field
 * @param {string} value - Value to validate
 * @param {number} minLength - Minimum length
 * @param {number} maxLength - Maximum length
 * @returns {boolean} True if valid
 */
const validateString = (value, minLength = 1, maxLength = 1000) => {
  return typeof value === 'string' && value.trim().length >= minLength && value.length <= maxLength;
};

/**
 * Sanitize user input (prevent XSS)
 * @param {string} input - Input to sanitize
 * @returns {string} Sanitized input
 */
const sanitizeInput = (input) => {
  if (typeof input !== 'string') return '';
  return input
    .trim()
    .replace(/[<>]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .slice(0, 1000);
};

/**
 * Derive a safe submission metadata payload from event context.
 * @param {Object} event - Netlify event object
 * @returns {Object} Metadata object
 */
const buildSubmissionMetadata = (event = {}) => {
  const headers = event.headers || {};
  const userAgent = headers['user-agent'] || headers['User-Agent'] || '';
  const forwardedFor = headers['x-forwarded-for'] || headers['cf-connecting-ip'] || '';
  return {
    ipAddress: forwardedFor.split(',')[0].trim(),
    userAgent,
    sourcePage: headers.referer || headers.origin || 'unknown',
  };
};

/**
 * Validate contact form data
 * @param {Object} data - Form data
 * @returns {Object} {valid: boolean, errors: string[]}
 */
const validateContactForm = (data) => {
  const errors = [];

  if (!validateString(data.name, 2, 100)) {
    errors.push('Name must be between 2 and 100 characters');
  }

  if (!validateEmail(data.email)) {
    errors.push('Please provide a valid email address');
  }

  if (!validatePhone(data.phone)) {
    errors.push('Please provide a valid phone number');
  }

  if (!validateString(data.subject, 5, 100)) {
    errors.push('Subject must be between 5 and 100 characters');
  }

  if (!validateString(data.message, 10, 5000)) {
    errors.push('Message must be between 10 and 5000 characters');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Validate newsletter subscription email
 * @param {string} email - Email to validate
 * @returns {Object} {valid: boolean, errors: string[]}
 */
const validateNewsletter = (email) => {
  const errors = [];

  if (!validateEmail(email)) {
    errors.push('Please provide a valid email address');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Validate comment data
 * @param {Object} data - Comment data
 * @returns {Object} {valid: boolean, errors: string[]}
 */
const validateComment = (data) => {
  const errors = [];

  if (!validateString(data.name, 2, 100)) {
    errors.push('Name must be between 2 and 100 characters');
  }

  if (!validateEmail(data.email)) {
    errors.push('Please provide a valid email address');
  }

  if (!validateString(data.comment, 5, 1000)) {
    errors.push('Comment must be between 5 and 1000 characters');
  }

  if (!Number.isInteger(data.post_id) || data.post_id < 1) {
    errors.push('Invalid post ID');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

export {
  validateEmail,
  validatePhone,
  validateString,
  sanitizeInput,
  buildSubmissionMetadata,
  validateContactForm,
  validateNewsletter,
  validateComment,
};
