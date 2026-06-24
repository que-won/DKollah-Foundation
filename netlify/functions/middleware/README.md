# ⚙️ Backend Middleware

This folder contains middleware functions for handling cross-cutting concerns.

## Modules

### `cors.js` - Cross-Origin Resource Sharing

Handles CORS preflight requests and sets appropriate headers.

```javascript
import { handleCors, getCorsHeaders } from './middleware/cors'

// Handle OPTIONS preflight
const corsResponse = handleCors(event)
if (corsResponse) return corsResponse

// Add CORS headers to response
const headers = {
  ...getCorsHeaders(),
  'Content-Type': 'application/json'
}
```

Features:
- Preflight request handling
- Configurable origins
- Security headers
- CORS method allowlist

---

### `rateLimiter.js` - Rate Limiting

Prevents abuse by limiting requests per IP address.

```javascript
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse
} from './middleware/rateLimiter'

// Check rate limit (5 requests per hour)
const clientIp = getClientIp(event)
const rateLimit = checkRateLimit(clientIp, 5, 3600000)

if (!rateLimit.allowed) {
  return rateLimitResponse(rateLimit.retryAfter)
}
```

Features:
- Per-IP request counting
- Configurable limits
- Automatic cleanup
- Retry-After headers

---

## Usage in Functions

Typical function pattern:

```javascript
// netlify/functions/contact.js

import { handleCors } from './middleware/cors'
import { checkRateLimit, getClientIp, rateLimitResponse } from './middleware/rateLimiter'

exports.handler = async (event) => {
  // 1. CORS
  const corsResponse = handleCors(event)
  if (corsResponse) return corsResponse

  // 2. Rate limiting
  const clientIp = getClientIp(event)
  const rateLimit = checkRateLimit(clientIp, 5, 3600000)
  if (!rateLimit.allowed) return rateLimitResponse(rateLimit.retryAfter)

  // 3. Process request
  try {
    // ... rest of handler
  } catch (error) {
    // ... error handling
  }
}
```

---

## Adding New Middleware

1. Create file (e.g., `newMiddleware.js`)
2. Export handler functions
3. Import in function handlers
4. Apply before main logic

Example:

```javascript
// middleware/authentication.js

/**
 * Check if request has valid API key
 * @param {Object} event - Lambda event
 * @returns {boolean} True if valid
 */
export const checkApiKey = (event) => {
  const apiKey = event.headers['x-api-key']
  return apiKey === process.env.API_KEY
}
```

---

**Type**: Backend Only  
**Layer**: Pre-processing  
**Timing**: Before main function logic
