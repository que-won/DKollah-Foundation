/**
 * Flutterwave payment integration utilities
 */

import https from 'https';

/**
 * Make HTTPS request to Flutterwave API
 * @param {string} method - HTTP method
 * @param {string} path - API path
 * @param {Object} data - Request body
 * @returns {Promise<Object>} API response
 */
const makeFlutterwaveRequest = (method, path, data = null) => {
  return new Promise((resolve, reject) => {
    const requestData = data ? JSON.stringify(data) : null;

    const options = {
      hostname: 'api.flutterwave.com',
      path: `/v3${path}`,
      method,
      headers: {
        'Authorization': `Bearer ${process.env.FLUTTERWAVE_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
    };

    if (requestData) {
      options.headers['Content-Length'] = Buffer.byteLength(requestData);
    }

    const req = https.request(options, (res) => {
      let body = '';

      res.on('data', (chunk) => {
        body += chunk;
      });

      res.on('end', () => {
        try {
          const response = JSON.parse(body);
          resolve(response);
        } catch (e) {
          reject(new Error(`Failed to parse Flutterwave response: ${body}`));
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    if (requestData) {
      req.write(requestData);
    }

    req.end();
  });
};

/**
 * Verify a Flutterwave transaction
 * @param {string} transactionId - Transaction ID from Flutterwave
 * @returns {Promise<Object>} Transaction details
 */
const verifyFlutterwaveTransaction = async (transactionId) => {
  try {
    const response = await makeFlutterwaveRequest('GET', `/transactions/${transactionId}/verify`);

    if (response.status === 'success' && response.data) {
      return {
        success: true,
        data: {
          transactionReference: response.data.tx_ref,
          transactionId: response.data.id,
          amount: response.data.amount,
          currency: response.data.currency,
          status: response.data.status,
          customer: response.data.customer,
        },
      };
    }

    return {
      success: false,
      error: response.message || 'Transaction verification failed',
    };
  } catch (error) {
    throw new Error(`Flutterwave verification error: ${error.message}`);
  }
};

/**
 * Get transaction details
 * @param {string} transactionId - Transaction ID
 * @returns {Promise<Object>} Transaction details
 */
const getTransactionDetails = async (transactionId) => {
  try {
    const response = await makeFlutterwaveRequest('GET', `/transactions/${transactionId}`);

    if (response.status === 'success' && response.data) {
      return {
        success: true,
        data: response.data,
      };
    }

    return {
      success: false,
      error: response.message || 'Failed to get transaction details',
    };
  } catch (error) {
    throw new Error(`Flutterwave API error: ${error.message}`);
  }
};

/**
 * Validate Flutterwave webhook signature
 * @param {Object} payload - Webhook payload
 * @param {string} signature - Signature from headers
 * @returns {boolean} True if signature is valid
 */
const validateWebhookSignature = (payload, signature) => {
  const crypto = require('crypto');
  const hash = crypto
    .createHmac('sha256', process.env.FLUTTERWAVE_SECRET_KEY)
    .update(JSON.stringify(payload))
    .digest('hex');

  return hash === signature;
};

/**
 * Create a payment plan (for recurring donations - future feature)
 * @param {Object} planData - Plan configuration
 * @returns {Promise<Object>} Created plan data
 */
const createPaymentPlan = async (planData) => {
  try {
    const response = await makeFlutterwaveRequest('POST', '/payment-plans', planData);

    if (response.status === 'success') {
      return {
        success: true,
        data: response.data,
      };
    }

    return {
      success: false,
      error: response.message || 'Failed to create payment plan',
    };
  } catch (error) {
    throw new Error(`Flutterwave plan creation error: ${error.message}`);
  }
};

export {
  makeFlutterwaveRequest,
  verifyFlutterwaveTransaction,
  getTransactionDetails,
  validateWebhookSignature,
  createPaymentPlan,
};
