# Quick Start Guide - Backend Setup

## 5-Minute Setup

### 1. Install Dependencies
```bash
npm install @supabase/supabase-js axios
```

### 2. Create .env.local (Development)
```env
# Copy from .env.example and fill in your keys
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
BREVO_API_KEY=your_brevo_key
CONTACT_EMAIL=info@dkollah.org
FLUTTERWAVE_PUBLIC_KEY=your_flutter_public_key
FLUTTERWAVE_SECRET_KEY=your_flutter_secret_key
SITE_URL=http://localhost:5173
```

### 3. Create Supabase Tables (5 minutes)
1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Go to SQL Editor
4. Paste `supabase/migrations/001_init_schema.sql`
5. Run (wait ~30 seconds)
6. Copy API keys to .env.local

### 4. Test Locally

```bash
# Start dev server
npm run dev

# In another terminal, test contact form
curl -X POST http://localhost:3000/.netlify/functions/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "email": "test@example.com",
    "phone": "+1234567890",
    "subject": "Test",
    "message": "Test message"
  }'
```

### 5. Deploy to Netlify

```bash
# 1. Push code to GitHub
git add .
git commit -m "Add backend infrastructure"
git push

# 2. Go to netlify.com
# 3. Click "Add new site" → "Import existing project"
# 4. Connect GitHub repo
# 5. Add environment variables (Settings → Build & Deploy → Environment)
# 6. Deploy
```

**Done!** Your backend is live.

---

## Directory Structure

```
netlify/
├── functions/
│   ├── contact.js              # Contact form handler
│   ├── newsletter.js           # Newsletter subscription
│   ├── comments.js             # Comments system
│   ├── verify-payment.js       # Payment verification
│   ├── utils/
│   │   ├── response.js         # Response formatting
│   │   ├── validation.js       # Input validation
│   │   ├── supabase.js         # Database client
│   │   ├── email.js            # Email sending
│   │   └── flutterwave.js      # Payment processing
│   └── middleware/
│       ├── cors.js             # CORS handling
│       └── rateLimiter.js      # Rate limiting
├── netlify.toml                # Netlify config
└── package.json                # Dependencies

src/
├── services/api/
│   └── index.js                # Frontend API client
└── composables/
    └── useApiRequest.js        # Vue composable

supabase/
└── migrations/
    └── 001_init_schema.sql     # Database schema

.env.example                     # Environment variables template
BACKEND_DEPLOYMENT_GUIDE.md      # Full deployment guide
BACKEND_API_DOCS.md              # API documentation
ADMIN_DASHBOARD_SETUP.md         # Admin interface guide
```

---

## What Each Service Does

### Supabase (Database)
- Stores contact messages, subscribers, comments, donations
- Handles authentication
- Real-time subscriptions
- Row-level security

### Netlify Functions (Backend)
- API endpoints for forms
- Payment verification
- Email triggers
- Rate limiting

### Brevo (Email)
- Send confirmation emails
- Newsletter welcome
- Donation receipts
- Admin notifications

### Flutterwave (Payments)
- Process donations
- Verify transactions
- Multiple payment methods (MTN, Airtel, Visa, etc.)

---

## API Endpoints

```
POST   /api/contact              → Submit contact form
POST   /api/newsletter           → Subscribe to newsletter
POST   /api/comments             → Submit comment
GET    /api/comments/:postId    → Get approved comments
POST   /api/verify-payment      → Verify Flutterwave payment
```

---

## Frontend Integration

### Contact Form
```vue
<script setup>
import { contactService } from '@/services/api'
import { useApiRequest } from '@/composables/useApiRequest'

const form = ref({})
const { loading, error, execute } = useApiRequest()

const submit = async () => {
  await execute(() => contactService.send(form.value))
}
</script>
```

### Newsletter
```vue
<script setup>
import { newsletterService } from '@/services/api'

const email = ref('')
const submit = async () => {
  const response = await newsletterService.subscribe(email.value)
  if (response.success) alert('Subscribed!')
}
</script>
```

### Donations
```vue
<script setup>
import { donationService } from '@/services/api'

const donate = async (flutterwaveResponse) => {
  const result = await donationService.verifyPayment({
    transactionId: flutterwaveResponse.transaction_id,
    donorName: 'John Doe',
    donorEmail: 'john@example.com'
  })
}
</script>
```

---

## Troubleshooting

### Functions not deploying?
- Check `netlify.toml` file exists
- Verify Node.js version is 18+
- Review Netlify build logs

### Can't connect to Supabase?
- Verify `SUPABASE_URL` format (should be HTTPS)
- Check API keys are correct
- Ensure tables exist

### Email not sending?
- Verify `BREVO_API_KEY` is valid
- Check sender email is confirmed
- Review Brevo email logs

### Payment not verifying?
- Use correct Flutterwave keys (live vs test)
- Verify transaction ID matches
- Check Flutterwave dashboard

---

## Next Steps

1. ✅ Setup Supabase
2. ✅ Deploy to Netlify
3. ✅ Test all endpoints
4. 📧 Setup email templates in Brevo
5. 💳 Test Flutterwave integration
6. 📊 Create admin dashboard
7. 📈 Setup monitoring/analytics

---

## Resources

- [Supabase Docs](https://supabase.com/docs)
- [Netlify Functions](https://docs.netlify.com/functions/overview/)
- [Brevo API](https://developers.brevo.com/docs)
- [Flutterwave API](https://developer.flutterwave.com/)

Need help? See [BACKEND_API_DOCS.md](./BACKEND_API_DOCS.md) for detailed API reference.
