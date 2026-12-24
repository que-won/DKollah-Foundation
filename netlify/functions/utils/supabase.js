/**
 * Supabase client initialization and utilities
 */

import { createClient } from '@supabase/supabase-js';

let supabase;
let newsletterSupabase;

/**
 * Initialize Supabase client
 * @returns {Object} Supabase client instance
 */
const getSupabaseClient = () => {
  if (!supabase) {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;

    if (!url) throw new Error('SUPABASE_URL is missing from the Netlify Function environment.');
    if (!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY is missing from the Netlify Function environment.');

    supabase = createClient(url, key);
  }

  return supabase;
};

const getNewsletterSupabaseClient = () => {
  if (!newsletterSupabase) {
    const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY
      || process.env.SUPABASE_SERVICE_KEY
      || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

    if (!url) {
      throw new Error('SUPABASE_URL or VITE_SUPABASE_URL is missing from the Netlify Function environment.');
    }
    if (!key) {
      throw new Error('A Supabase service key or VITE_SUPABASE_PUBLISHABLE_KEY is missing from the Netlify Function environment.');
    }

    newsletterSupabase = createClient(url, key);
  }

  return newsletterSupabase;
};

/**
 * Save contact message to database
 * @param {Object} message - Message data
 * @returns {Promise<Object>} Saved message
 */
const saveContactMessage = async (message) => {
  const client = getSupabaseClient();

  const normalizedMessage = {
    name: message.name,
    email: message.email,
    phone: message.phone,
    subject: message.subject,
    message: message.message,
    status: message.status || 'new',
  };

  const { data, error } = await client
    .from('contact_messages')
    .insert([normalizedMessage])
    .select();

  if (error) {
    throw new Error(`Failed to save contact message: ${error.message}`);
  }

  return data?.[0];
};

/**
 * Save newsletter subscriber
 * @param {string} email - Subscriber email
 * @returns {Promise<Object>} Subscriber data
 */
const saveNewsletterSubscriber = async (email) => {
  const client = getNewsletterSupabaseClient();

  const { error } = await client
    .from('newsletter_subscribers')
    .insert([{ email }]);

  if (error) {
    if (error.code === '23505') {
      throw new Error('Email already subscribed');
    }

    const saveError = new Error(`Failed to save subscriber: ${error.message}`);
    saveError.code = error.code;
    throw saveError;
  }

  return { email };
};

const saveFormSubmission = async (submission) => {
  const client = getNewsletterSupabaseClient();
  const { error } = await client
    .from('form_submissions')
    .insert([{
      type: submission.type,
      full_name: submission.name,
      email: submission.email,
      phone: submission.phone || null,
      subject: submission.subject || null,
      message: submission.message || null,
      source_page: submission.source_page || null,
      ip_address: submission.ip_address || null,
      user_agent: submission.user_agent || null,
      metadata: submission.metadata || {},
    }]);

  if (error) {
    const saveError = new Error(`Failed to save form submission: ${error.message}`);
    saveError.code = error.code;
    throw saveError;
  }

  return { success: true };
};

/**
 * Save comment
 * @param {Object} comment - Comment data
 * @returns {Promise<Object>} Saved comment
 */
const saveComment = async (comment) => {
  const client = getSupabaseClient();

  const { data, error } = await client
    .from('comments')
    .insert([{ ...comment, approved: false, created_at: new Date() }])
    .select();

  if (error) {
    throw new Error(`Failed to save comment: ${error.message}`);
  }

  return data?.[0];
};

/**
 * Get approved comments for a post
 * @param {number} postId - Post ID
 * @returns {Promise<Array>} Array of approved comments
 */
const getApprovedComments = async (postId) => {
  const client = getSupabaseClient();

  const { data, error } = await client
    .from('comments')
    .select('*')
    .eq('post_id', postId)
    .eq('approved', true)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(`Failed to fetch comments: ${error.message}`);
  }

  return data || [];
};

/**
 * Save donation
 * @param {Object} donation - Donation data
 * @returns {Promise<Object>} Saved donation
 */
const saveDonation = async (donation) => {
  const client = getSupabaseClient();

  const { data, error } = await client
    .from('donations')
    .insert([{ ...donation, created_at: new Date() }])
    .select();

  if (error) {
    throw new Error(`Failed to save donation: ${error.message}`);
  }

  return data?.[0];
};

/**
 * Update donation status
 * @param {string} transactionReference - Transaction reference
 * @param {string} paymentStatus - Payment status
 * @returns {Promise<Object>} Updated donation
 */
const updateDonationStatus = async (transactionReference, paymentStatus) => {
  const client = getSupabaseClient();

  const { data, error } = await client
    .from('donations')
    .update({ payment_status: paymentStatus })
    .eq('transaction_reference', transactionReference)
    .select();

  if (error) {
    throw new Error(`Failed to update donation: ${error.message}`);
  }

  return data?.[0];
};

/**
 * Get donation by transaction reference
 * @param {string} transactionReference - Transaction reference
 * @returns {Promise<Object>} Donation data
 */
const getDonationByReference = async (transactionReference) => {
  const client = getSupabaseClient();

  const { data, error } = await client
    .from('donations')
    .select('*')
    .eq('transaction_reference', transactionReference)
    .single();

  if (error && error.code !== 'PGRST116') {
    throw new Error(`Database error: ${error.message}`);
  }

  return data;
};

export {
  getSupabaseClient,
  saveContactMessage,
  saveNewsletterSubscriber,
  saveFormSubmission,
  saveComment,
  getApprovedComments,
  saveDonation,
  updateDonationStatus,
  getDonationByReference,
};
