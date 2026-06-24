# Backend Testing Guide

## Unit Testing

### Testing Validation

```javascript
// test/validation.test.js
const { validateEmail, validatePhone, validateContactForm } = require('../netlify/functions/utils/validation')

describe('Email Validation', () => {
  test('should accept valid email', () => {
    expect(validateEmail('test@example.com')).toBe(true)
  })

  test('should reject invalid email', () => {
    expect(validateEmail('invalid.email')).toBe(false)
  })

  test('should reject long email', () => {
    expect(validateEmail('a'.repeat(300) + '@example.com')).toBe(false)
  })
})

describe('Contact Form Validation', () => {
  test('should validate correct form data', () => {
    const data = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+1234567890',
      subject: 'Test Subject',
      message: 'This is a test message with enough content'
    }
    const result = validateContactForm(data)
    expect(result.valid).toBe(true)
  })

  test('should reject form with missing name', () => {
    const data = {
      name: '',
      email: 'john@example.com',
      phone: '+1234567890',
      subject: 'Test',
      message: 'Test message'
    }
    const result = validateContactForm(data)
    expect(result.valid).toBe(false)
    expect(result.errors.length).toBeGreaterThan(0)
  })
})
```

## Integration Testing

### Test API Endpoints Locally

```bash
# Start Netlify dev server
netlify dev

# In another terminal, run tests
curl -X POST http://localhost:3000/.netlify/functions/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+1234567890",
    "subject": "Test Contact",
    "message": "This is a test contact form submission"
  }'
```

### Expected Response
```json
{
  "success": true,
  "message": "Thank you for your message. We will be in touch shortly.",
  "data": {
    "id": 1
  }
}
```

## E2E Testing - Contact Form

```bash
# 1. Test valid submission
POST /api/contact
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Partnership",
  "message": "I'm interested in partnering with your organization"
}
# Expected: 201, message saved to DB, emails sent

# 2. Test validation
POST /api/contact
{
  "name": "",
  "email": "invalid-email",
  "phone": "123",
  "subject": "x",
  "message": "hi"
}
# Expected: 400, validation errors returned

# 3. Test rate limiting
# Send 6 requests within 1 hour from same IP
# Expected: 6th request gets 429 Too Many Requests

# 4. Test XSS protection
POST /api/contact
{
  "name": "<script>alert('xss')</script>John",
  "email": "john@example.com",
  "phone": "+1234567890",
  "subject": "Test",
  "message": "Test"
}
# Expected: Script tags removed, message sanitized
```

## E2E Testing - Newsletter

```bash
# 1. Subscribe new email
POST /api/newsletter
{ "email": "subscriber@example.com" }
# Expected: 201, subscriber added to DB

# 2. Subscribe duplicate email
POST /api/newsletter
{ "email": "subscriber@example.com" }
# Expected: 200 (idempotent), same message returned

# 3. Invalid email
POST /api/newsletter
{ "email": "invalid-email" }
# Expected: 400, validation error

# 4. Rate limiting
# Send 11 requests from same IP in 1 hour
# Expected: 11th gets 429 Too Many Requests
```

## E2E Testing - Comments

```bash
# 1. Submit comment
POST /api/comments
{
  "post_id": 1,
  "name": "Jane Smith",
  "email": "jane@example.com",
  "comment": "Great article! Really helpful."
}
# Expected: 201, comment saved as pending

# 2. Get comments for post
GET /api/comments/1
# Expected: 200, only approved comments returned (empty if none approved)

# 3. Invalid post_id
GET /api/comments/invalid
# Expected: 400, validation error

# 4. Approve comment (manual in Supabase)
# After approving in DB, retry GET
GET /api/comments/1
# Expected: Comment now appears in results
```

## E2E Testing - Payment Verification

```bash
# 1. Test valid Flutterwave transaction
POST /api/verify-payment
{
  "transactionId": "flutterwave_test_tx_id",
  "donorName": "John Doe",
  "donorEmail": "john@example.com"
}
# Expected: 201, donation saved to DB, thank you email sent

# 2. Test duplicate transaction
# (Submit same transactionId again)
# Expected: 200, "already processed" message

# 3. Test invalid transaction ID
POST /api/verify-payment
{
  "transactionId": "invalid_tx_id",
  "donorName": "John Doe",
  "donorEmail": "john@example.com"
}
# Expected: Payment status "failed" or error

# 4. Test missing fields
POST /api/verify-payment
{
  "transactionId": "tx_123"
  // missing donorName and donorEmail
}
# Expected: 400, validation errors
```

## Performance Testing

### Load Testing with Artillery

```bash
npm install -g artillery

# Create load test config (load-test.yml)
config:
  target: "http://localhost:3000"
  phases:
    - duration: 60
      arrivalRate: 10
      name: "Ramp up"
    - duration: 120
      arrivalRate: 10
      name: "Sustained load"

scenarios:
  - name: "Contact Form"
    flow:
      - post:
          url: "/.netlify/functions/contact"
          json:
            name: "Test User"
            email: "test@example.com"
            phone: "+1234567890"
            subject: "Load Test"
            message: "This is a load test submission"

# Run load test
artillery run load-test.yml
```

## Security Testing

### OWASP Top 10

#### 1. Injection (SQL Injection)
```
POST /api/contact
{
  "name": "'; DROP TABLE contact_messages; --",
  ...
}
# Expected: Sanitized, table remains intact
```

#### 2. XSS (Cross-Site Scripting)
```
POST /api/contact
{
  "message": "<img src=x onerror='alert(1)'>"
}
# Expected: Tags removed, alert doesn't execute
```

#### 3. Authentication Bypass
```
# Try to access admin functions without keys
GET /api/comments (without auth)
# Expected: Only approved comments returned (safe)
```

#### 4. Rate Limiting Bypass
```
# Test with different IPs (simulate)
# Send >5 requests per hour
# Expected: 429 after limit
```

#### 5. CORS Issues
```
# Test from different origin
curl -i http://localhost:3000/.netlify/functions/contact \
  -H "Origin: https://attacker.com"
# Expected: Proper CORS headers set
```

## Database Testing

### Verify Data Integrity

```sql
-- Check contact_messages table
SELECT COUNT(*) FROM contact_messages;
SELECT * FROM contact_messages WHERE created_at > NOW() - INTERVAL '1 hour';

-- Check newsletter_subscribers
SELECT COUNT(*) FROM newsletter_subscribers WHERE status = 'active';
SELECT * FROM newsletter_subscribers WHERE email = 'test@example.com';

-- Check comments
SELECT * FROM comments WHERE approved = false;  -- Pending
SELECT * FROM comments WHERE approved = true;   -- Published

-- Check donations
SELECT SUM(amount) as total_donations FROM donations WHERE payment_status = 'completed';
SELECT * FROM donations WHERE created_at > NOW() - INTERVAL '1 day';
```

## Email Testing

### Verify Emails Sent

1. **Brevo Dashboard**
   - Go to Activity → Messages
   - Filter by date
   - Check delivery status

2. **Test Email Address**
   - Use Mailtrap or similar service
   - Configure in .env
   - Check inbox for test emails

3. **Email Content**
   - Verify from address correct
   - Check subject line
   - Review HTML formatting

## Checklist

- [ ] All endpoints respond with correct status codes
- [ ] Validation errors have helpful messages
- [ ] Rate limiting works correctly
- [ ] XSS and injection attempts are blocked
- [ ] Emails send to correct addresses
- [ ] Database records saved correctly
- [ ] Duplicate submissions prevented
- [ ] CORS headers are correct
- [ ] No sensitive data in error messages
- [ ] Load testing passes (handle 100 concurrent)
- [ ] API response time < 500ms average

## Running Tests

```bash
# Install testing framework
npm install --save-dev jest

# Create test files
mkdir -p netlify/functions/__tests__

# Run tests
npm test

# With coverage
npm test -- --coverage
```

## CI/CD Integration

### GitHub Actions

```yaml
name: Backend Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - run: npm install
      - run: npm run lint
      - run: npm test
      
      - name: Test endpoints
        run: npm run test:e2e
```

## Monitoring & Alerts

### Netlify Function Logs
1. Go to netlify.com
2. Site → Functions
3. View real-time logs

### Setup Error Alerts
- Configure Netlify notifications
- Email on failed deployments
- Slack integration for errors

### Database Backups
```bash
# Supabase auto backups
# Dashboard → Database → Backups
# Download weekly backups
```

