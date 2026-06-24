# 🛠 Backend Utilities

This folder contains shared utility modules for backend functions.

## Modules

### `response.js` - Response Formatting
Standardizes API responses across all endpoints.

```javascript
import { success, error, validationError, serverError } from '@/utils/response'

// Success response (200 or 201)
return success({ id: 1 }, 'Created successfully', 201)

// Validation error (400)
return validationError(['Field is required'])

// Server error (500)
return serverError('Database connection failed', error)
```

---

### `validation.js` - Input Validation & Sanitization
Validates and cleans user input to prevent XSS and injection attacks.

```javascript
import {
  validateEmail,
  validatePhone,
  validateString,
  sanitizeInput,
  validateContactForm,
} from '@/utils/validation'

// Validate individual fields
if (!validateEmail(data.email)) {
  return validationError(['Invalid email'])
}

// Sanitize input
const clean = sanitizeInput(userInput)

// Validate entire form
const validation = validateContactForm(formData)
if (!validation.valid) {
  return validationError(validation.errors)
}
```

Features:
- Email validation (RFC compliant)
- Phone validation (international)
- String length limits
- HTML sanitization (XSS protection)
- Entity encoding

---

### `supabase.js` - Database Client
Handles all database operations using Supabase.

```javascript
import {
  getSupabaseClient,
  saveContactMessage,
  saveNewsletterSubscriber,
  saveComment,
  getApprovedComments,
  saveDonation,
  updateDonationStatus,
  getDonationByReference,
} from '@/utils/supabase'

// Save contact message
const message = await saveContactMessage({
  name, email, phone, subject, message, status: 'new'
})

// Get approved comments
const comments = await getApprovedComments(postId)
```

Tables:
- `contact_messages` - Form submissions
- `newsletter_subscribers` - Email subscriptions
- `comments` - Moderated comments
- `donations` - Payment records

---

### `email.js` - Email Service
Sends emails via Brevo API.

```javascript
import {
  sendBrevoEmail,
  sendContactConfirmationEmail,
  sendContactNotificationEmail,
  sendNewsletterWelcomeEmail,
  sendDonationThankYouEmail,
} from '@/utils/email'

// Send confirmation to user
await sendContactConfirmationEmail('user@example.com', 'John Doe')

// Send notification to organization
await sendContactNotificationEmail(contactData)

// Send newsletter welcome
await sendNewsletterWelcomeEmail('subscriber@example.com')

// Send donation thank you
await sendDonationThankYouEmail('donor@example.com', 'John', 50000, 'NGN')
```

---

### `flutterwave.js` - Payment Processing
Handles Flutterwave payment verification.

```javascript
import {
  verifyFlutterwaveTransaction,
  getTransactionDetails,
  validateWebhookSignature,
  createPaymentPlan,
} from '@/utils/flutterwave'

// Verify transaction
const verification = await verifyFlutterwaveTransaction(transactionId)

if (verification.success) {
  const { amount, currency, status } = verification.data
  // Process payment
}

// Get transaction details
const details = await getTransactionDetails(transactionId)

// Validate webhook
const isValid = validateWebhookSignature(payload, signature)
```

---

## Usage Pattern

```javascript
// In netlify/functions/contact.js

import { handleCors } from './middleware/cors'
import { checkRateLimit, getClientIp } from './middleware/rateLimiter'
import { validateContactForm, sanitizeInput } from './utils/validation'
import { saveContactMessage } from './utils/supabase'
import { sendContactConfirmationEmail } from './utils/email'
import { success, validationError, serverError } from './utils/response'

exports.handler = async (event) => {
  // CORS
  const corsResponse = handleCors(event)
  if (corsResponse) return corsResponse

  try {
    // Rate limiting
    const clientIp = getClientIp(event)
    const rateLimit = checkRateLimit(clientIp, 5, 3600000)
    if (!rateLimit.allowed) return rateLimitResponse(rateLimit.retryAfter)

    // Parse & validate
    const body = JSON.parse(event.body)
    const validation = validateContactForm(body)
    if (!validation.valid) return validationError(validation.errors)

    // Sanitize
    const data = {
      name: sanitizeInput(body.name),
      email: sanitizeInput(body.email),
      // ...
    }

    // Process
    const saved = await saveContactMessage(data)
    await sendContactConfirmationEmail(data.email, data.name)

    return success({ id: saved.id }, 'Message sent!', 201)
  } catch (error) {
    return serverError('Processing failed', error)
  }
}
```

---

## Adding New Utility

1. Create file in `utils/`
2. Export functions
3. Add JSDoc comments
4. Use in functions

Example:

```javascript
// utils/newUtility.js

/**
 * Do something useful
 * @param {string} input - Input value
 * @returns {string} Result
 */
export const doSomething = (input) => {
  // Implementation
  return result
}
```

---

**Type**: Backend Only  
**Language**: JavaScript (Node.js 18+)  
**Dependencies**: Supabase, Axios, crypto
