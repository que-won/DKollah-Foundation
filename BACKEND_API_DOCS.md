# Backend API Documentation

## Overview

This backend provides serverless functions for handling contact forms, newsletter subscriptions, comments, and donation verification. Built with Netlify Functions, Supabase, Brevo, and Flutterwave.

## Base URL

```
https://yourdomain.netlify.app/.netlify/functions
```

## Response Format

All endpoints return consistent JSON responses.

### Success Response

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { /* endpoint-specific data */ }
}
```

**Status Codes:**
- `200` - OK
- `201` - Created

### Error Response

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    "Specific error 1",
    "Specific error 2"
  ]
}
```

**Status Codes:**
- `400` - Bad Request (validation error)
- `401` - Unauthorized
- `404` - Not Found
- `429` - Too Many Requests (rate limited)
- `500` - Internal Server Error

## Endpoints

### 1. Contact Form

Submit a contact form message.

**Request**
```
POST /contact
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Partnership Inquiry",
  "message": "I would like to explore partnership opportunities..."
}
```

**Response (201)**
```json
{
  "success": true,
  "message": "Thank you for your message. We will be in touch shortly.",
  "data": {
    "id": 1
  }
}
```

**Validation Rules**
- `name`: 2-100 characters (required)
- `email`: Valid email format (required)
- `phone`: 7-20 characters, valid format (required)
- `subject`: 5-100 characters (required)
- `message`: 10-5000 characters (required)

**Rate Limiting:** 5 requests per hour per IP

**Side Effects:**
- Message saved to `contact_messages` table
- Confirmation email sent to sender
- Notification email sent to organization

---

### 2. Newsletter Subscription

Subscribe email to newsletter.

**Request**
```
POST /newsletter
Content-Type: application/json

{
  "email": "subscriber@example.com"
}
```

**Response (201)**
```json
{
  "success": true,
  "message": "Successfully subscribed to our newsletter!",
  "data": {
    "id": 1,
    "email": "subscriber@example.com"
  }
}
```

**Validation Rules**
- `email`: Valid email format (required)

**Rate Limiting:** 10 requests per hour per IP

**Side Effects:**
- Subscriber saved to `newsletter_subscribers` table
- Welcome email sent
- Ready for Brevo email campaign sync

**Error Handling:**
- Returns `200` if email already subscribed (idempotent)

---

### 3. Comments

Submit and retrieve blog/news comments.

#### Submit Comment

**Request**
```
POST /comments
Content-Type: application/json

{
  "post_id": 1,
  "name": "Jane Smith",
  "email": "jane@example.com",
  "comment": "This is a great article. Really helpful!"
}
```

**Response (201)**
```json
{
  "success": true,
  "message": "Thank you for your comment! It will be published after review.",
  "data": {
    "id": 1
  }
}
```

**Validation Rules**
- `post_id`: Integer > 0 (required)
- `name`: 2-100 characters (required)
- `email`: Valid email format (required)
- `comment`: 5-1000 characters (required)

**Rate Limiting:** 10 requests per hour per IP

**Note:** Comments are marked as `pending` until approved by admin

---

#### Get Comments

Retrieve approved comments for a post.

**Request**
```
GET /comments/{postId}
```

**Response (200)**
```json
{
  "success": true,
  "message": "Comments fetched successfully",
  "data": {
    "postId": 1,
    "comments": [
      {
        "id": 1,
        "name": "Jane Smith",
        "comment": "Great article!",
        "created_at": "2024-01-15T10:30:00Z"
      }
    ],
    "count": 1
  }
}
```

**Query Parameters**
- `postId`: Post ID (path parameter, required)

**Returns:** Only approved comments, ordered by newest first

---

### 4. Payment Verification

Verify Flutterwave donation transactions.

**Request**
```
POST /verify-payment
Content-Type: application/json

{
  "transactionId": "12345678",
  "donorName": "John Doe",
  "donorEmail": "john@example.com"
}
```

**Response (201)**
```json
{
  "success": true,
  "message": "Thank you for your generous donation!",
  "data": {
    "id": 1,
    "status": "completed",
    "amount": 50000,
    "currency": "NGN"
  }
}
```

**Validation Rules**
- `transactionId`: Flutterwave transaction ID (required)
- `donorName`: Donor's name (required)
- `donorEmail`: Valid email format (required)

**Side Effects:**
- Transaction verified with Flutterwave API
- Donation saved to `donations` table
- Thank you email sent to donor (if successful)
- Duplicate transactions prevented

**Response Statuses:**
- `completed` - Payment successful and recorded
- `pending` - Payment received but verification pending
- `failed` - Payment failed

---

## Rate Limiting

All endpoints implement rate limiting:

- **Contact Form:** 5 requests/hour per IP
- **Newsletter:** 10 requests/hour per IP
- **Comments:** 10 requests/hour per IP
- **Payment Verification:** 20 requests/hour per IP

Rate limited requests return:
```
HTTP 429 Too Many Requests

{
  "success": false,
  "message": "Too many requests. Please try again later.",
  "retryAfter": 180
}
```

The `Retry-After` header indicates seconds to wait.

---

## Security Features

- ✅ **Input Validation** - All inputs validated server-side
- ✅ **XSS Protection** - User input sanitized
- ✅ **SQL Injection Protection** - Parameterized queries via Supabase
- ✅ **CORS** - Configurable, restricted to approved origins
- ✅ **Rate Limiting** - Per-IP request throttling
- ✅ **RLS Policies** - Row-level security in Supabase
- ✅ **Email Verification** - Brevo integration
- ✅ **Payment Verification** - Flutterwave API verification
- ✅ **Environment Variables** - Secure key management

---

## Frontend Integration Examples

### Vue Component - Contact Form

```vue
<script setup>
import { ref } from 'vue'
import { contactService } from '@/services/api'
import { useApiRequest } from '@/composables/useApiRequest'

const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
})

const { loading, error, success, execute } = useApiRequest()

const submitForm = async () => {
  await execute(() => contactService.send(form.value))
  
  if (success.value) {
    form.value = {} // Reset form
  }
}
</script>

<template>
  <form @submit.prevent="submitForm">
    <input v-model="form.name" type="text" placeholder="Your Name" />
    <input v-model="form.email" type="email" placeholder="Your Email" />
    <input v-model="form.phone" type="tel" placeholder="Your Phone" />
    <input v-model="form.subject" type="text" placeholder="Subject" />
    <textarea v-model="form.message" placeholder="Your Message"></textarea>
    
    <button :disabled="loading">
      {{ loading ? 'Sending...' : 'Send Message' }}
    </button>
    
    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="success" class="success">{{ success }}</div>
  </form>
</template>
```

### Vue Component - Newsletter

```vue
<script setup>
import { ref } from 'vue'
import { newsletterService } from '@/services/api'
import { useApiRequest } from '@/composables/useApiRequest'

const email = ref('')
const { loading, error, success, execute } = useApiRequest()

const subscribe = async () => {
  await execute(() => newsletterService.subscribe(email.value))
  if (success.value) {
    email.value = ''
  }
}
</script>

<template>
  <form @submit.prevent="subscribe">
    <input v-model="email" type="email" placeholder="Enter your email" />
    <button :disabled="loading">
      {{ loading ? 'Subscribing...' : 'Subscribe' }}
    </button>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="success" class="success">{{ success }}</div>
  </form>
</template>
```

### Vue Component - Donation

```vue
<script setup>
import { ref } from 'vue'
import { donationService } from '@/services/api'
import { useApiRequest } from '@/composables/useApiRequest'

const amount = ref('')
const donorName = ref('')
const donorEmail = ref('')
const { loading, error, success, execute } = useApiRequest()

const donate = async (response) => {
  // Called after successful Flutterwave payment
  await execute(() => donationService.verifyPayment({
    transactionId: response.transaction_id,
    donorName: donorName.value,
    donorEmail: donorEmail.value,
  }))
}

const initiatePayment = () => {
  const paymentObj = donationService.initiateFlutterwavePayment({
    amount: amount.value * 100, // Convert to kobo
    email: donorEmail.value,
    name: donorName.value,
    phone: '', // Add phone field
  })
  
  // Use Flutterwave inline modal (implement with Flutterwave SDK)
  // FlutterwaveCheckout(paymentObj)
}
</script>

<template>
  <form @submit.prevent="initiatePayment">
    <input v-model="donorName" type="text" placeholder="Your Name" />
    <input v-model="donorEmail" type="email" placeholder="Your Email" />
    <input v-model="amount" type="number" placeholder="Amount (NGN)" />
    <button :disabled="loading">Donate Now</button>
  </form>
</template>
```

---

## Error Handling

```javascript
try {
  const response = await contactService.send(formData)
  
  if (!response.success) {
    console.error('Errors:', response.errors)
    // Handle validation errors
  } else {
    console.log('Success:', response.message)
    // Handle success
  }
} catch (error) {
  console.error('Network error:', error)
}
```

---

## Database Schema

### contact_messages
- `id` - Primary key
- `name` - Sender's name
- `email` - Sender's email
- `phone` - Sender's phone
- `subject` - Message subject
- `message` - Message content
- `status` - ['new', 'read', 'responded']
- `created_at` - Timestamp
- `updated_at` - Timestamp

### newsletter_subscribers
- `id` - Primary key
- `email` - Subscriber email (unique)
- `subscribed_at` - Subscription timestamp
- `status` - ['active', 'unsubscribed', 'bounced']
- `created_at` - Timestamp

### comments
- `id` - Primary key
- `post_id` - Blog post ID
- `name` - Commenter name
- `email` - Commenter email
- `comment` - Comment text
- `approved` - Boolean (default: false)
- `created_at` - Timestamp

### donations
- `id` - Primary key
- `donor_name` - Donor's name
- `email` - Donor's email
- `amount` - Donation amount
- `currency` - Currency code (default: NGN)
- `gateway` - Payment gateway used
- `transaction_reference` - Gateway transaction ID
- `payment_status` - ['pending', 'completed', 'failed']
- `created_at` - Timestamp

---

## Deployment

See [BACKEND_DEPLOYMENT_GUIDE.md](./BACKEND_DEPLOYMENT_GUIDE.md) for complete setup instructions.
