/**
 * Payment Verification Endpoint
 * POST /api/verify-payment
 * Verifies Flutterwave donation transactions
 */

import { handleCors } from './middleware/cors.js';
import { verifyFlutterwaveTransaction } from './utils/flutterwave.js';
import { saveDonation, updateDonationStatus, getDonationByReference } from './utils/supabase.js';
import { sendDonationThankYouEmail } from './utils/email.js';
import { success, validationError, serverError, unauthorized } from './utils/response.js';

/**
 * Main handler
 */
export const handler = async (event) => {
  // Handle CORS preflight
  const corsResponse = handleCors(event);
  if (corsResponse) return corsResponse;

  // Only accept POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ success: false, message: 'Method not allowed' }),
    };
  }

  try {
    // Parse request body
    let body;
    try {
      body = JSON.parse(event.body || '{}');
    } catch (e) {
      return validationError(['Invalid JSON format']);
    }

    // Validate required fields
    if (!body.transactionId) {
      return validationError(['Transaction ID is required']);
    }

    if (!body.donorName || !body.donorEmail) {
      return validationError(['Donor name and email are required']);
    }

    // Verify transaction with Flutterwave
    const verification = await verifyFlutterwaveTransaction(body.transactionId);

    if (!verification.success) {
      return success(
        { status: 'failed' },
        verification.error || 'Transaction verification failed'
      );
    }

    const txData = verification.data;

    // Check if donation already saved (prevent duplicates)
    const existingDonation = await checkExistingDonation(txData.transactionReference);
    if (existingDonation) {
      return success(
        { status: 'completed', id: existingDonation.id },
        'Donation already processed'
      );
    }

    // Prepare donation data
    const donationData = {
      donor_name: body.donorName,
      email: body.donorEmail,
      amount: txData.amount,
      currency: txData.currency || 'NGN',
      gateway: 'flutterwave',
      transaction_reference: txData.transactionReference,
      payment_status: txData.status === 'successful' ? 'completed' : 'pending',
    };

    // Save donation to database
    const savedDonation = await saveDonation(donationData);

    // Send thank you email if payment successful
    if (txData.status === 'successful') {
      try {
        await sendDonationThankYouEmail(
          body.donorEmail,
          body.donorName,
          txData.amount,
          txData.currency || 'NGN'
        );
      } catch (emailError) {
        console.error('[EMAIL_ERROR]', emailError);
        // Don't fail the whole request if email fails
      }
    }

    return success(
      {
        id: savedDonation.id,
        status: donationData.payment_status,
        amount: txData.amount,
        currency: txData.currency,
      },
      'Thank you for your generous donation!',
      201
    );
  } catch (error) {
    console.error('[PAYMENT_VERIFICATION_ERROR]', error);
    return serverError(
      'Failed to verify payment. Please contact support if you were charged.',
      error
    );
  }
};

/**
 * Check if donation already exists
 * @param {string} transactionReference - Transaction reference
 * @returns {Promise<Object|null>} Donation if exists, null otherwise
 */
const checkExistingDonation = async (transactionReference) => {
  try {
    return await getDonationByReference(transactionReference);
  } catch (error) {
    // If check fails, continue with new save
    return null;
  }
};
