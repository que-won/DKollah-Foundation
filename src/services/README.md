# 🔌 Frontend Services & API Integration

This folder contains services for calling backend APIs.

## `api/index.js` - API Client

Axios-based HTTP client for all backend endpoints.

### Exported Services

#### `contactService`
```javascript
import { contactService } from '@/services/api'

const response = await contactService.send({
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+1234567890',
  subject: 'Topic',
  message: 'Message text'
})
```

#### `newsletterService`
```javascript
import { newsletterService } from '@/services/api'

const response = await newsletterService.subscribe('email@example.com')
```

#### `commentsService`
```javascript
import { commentsService } from '@/services/api'

// Submit comment
await commentsService.submit({
  post_id: 1,
  name: 'Name',
  email: 'email@example.com',
  comment: 'Comment text'
})

// Get approved comments
const comments = await commentsService.getComments(postId)
```

#### `donationService`
```javascript
import { donationService } from '@/services/api'

// Verify Flutterwave payment
await donationService.verifyPayment({
  transactionId: 'tx_123',
  donorName: 'John Doe',
  donorEmail: 'john@example.com'
})

// Initiate Flutterwave payment
const paymentObj = donationService.initiateFlutterwavePayment({
  amount: 50000, // in kobo
  email: 'john@example.com',
  name: 'John Doe',
  phone: '+1234567890'
})
```

## Usage in Components

```vue
<script setup>
import { ref } from 'vue'
import { contactService } from '@/services/api'
import { useApiRequest } from '@/composables/useApiRequest'

const form = ref({})
const { loading, error, success, execute } = useApiRequest()

const submit = async () => {
  await execute(() => contactService.send(form.value))
  
  if (success.value) {
    // Form submitted successfully
    form.value = {}
  }
}
</script>
```

## Response Format

All responses follow this format:

### Success
```javascript
{
  success: true,
  message: 'Operation completed',
  data: { /* data */ }
}
```

### Error
```javascript
{
  success: false,
  message: 'Error description',
  errors: ['Error 1', 'Error 2']
}
```

## Environment Variables

```env
VITE_API_URL=https://yourdomain.netlify.app/.netlify/functions
VITE_FLUTTERWAVE_PUBLIC_KEY=pk_test_xxxxx
```

## Error Handling

The API client automatically handles:
- Network errors
- Invalid JSON
- HTTP error codes
- Timeout errors

All errors are returned in consistent format for UI handling.

---

**Type**: Frontend (calls Backend)  
**Framework**: Axios  
**Backend**: Netlify Functions  
**Authentication**: None (public endpoints with rate limiting)
