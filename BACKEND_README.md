# DKollah Foundation Backend - README

## 🚀 Production-Ready Serverless Backend

A lightweight, scalable backend for the **DKollah Foundation charity website** using modern serverless technologies.

**Tech Stack:**
- **Netlify Functions** - Serverless compute
- **Supabase** - PostgreSQL database
- **Brevo** - Email service
- **Flutterwave** - Payment processing

## ✨ Features

### 🤝 Contact Form
- Validate and store submissions
- Send confirmation email to sender
- Send notification email to organization
- Rate limiting (5/hour per IP)

### 📬 Newsletter
- Subscribe/manage emails
- Prevent duplicates
- Send welcome email
- Ready for Brevo campaign integration

### 💬 Comments System
- Submit comments on blog posts
- Approve/reject comments
- Prevent spam
- Rate limiting (10/hour per IP)

### 💳 Payment Processing
- Verify Flutterwave transactions
- Store donation records
- Send thank you emails
- Prevent duplicate donations

## 📁 Project Structure

```
netlify/
├── functions/           # Serverless functions
│   ├── contact.js
│   ├── newsletter.js
│   ├── comments.js
│   ├── verify-payment.js
│   ├── utils/          # Shared utilities
│   └── middleware/     # Middleware (CORS, rate limiting)
├── netlify.toml        # Netlify configuration
└── package.json

supabase/
└── migrations/         # Database schemas

src/
├── services/api/       # Frontend API client
└── composables/        # Vue composables
```

## 🔧 Setup

### Prerequisites
- Node.js 18+
- Supabase account
- Brevo account
- Flutterwave account
- Netlify account

### Installation

1. **Clone and install**
```bash
git clone <your-repo>
cd DKollah Foundation
npm install
```

2. **Setup environment variables**
```bash
cp .env.example .env.local
# Edit .env.local with your API keys
```

3. **Create database**
- Go to Supabase dashboard
- Run SQL migration: `supabase/migrations/001_init_schema.sql`

4. **Deploy**
```bash
npm run build
# Push to GitHub, Netlify auto-deploys
```

**Full guide:** See [BACKEND_QUICK_START.md](./BACKEND_QUICK_START.md)

## 📚 API Documentation

All endpoints return consistent JSON responses.

### Base URL
```
https://yourdomain.netlify.app/.netlify/functions
```

### Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/contact` | Submit contact form |
| POST | `/newsletter` | Subscribe to newsletter |
| POST | `/comments` | Submit comment |
| GET | `/comments/:postId` | Get approved comments |
| POST | `/verify-payment` | Verify Flutterwave payment |

**Full API reference:** See [BACKEND_API_DOCS.md](./BACKEND_API_DOCS.md)

## 🔐 Security

✅ Features:
- Input validation
- XSS protection
- SQL injection prevention
- CORS handling
- Rate limiting
- Row-level security (RLS)
- Environment variable management
- Secure API key handling

## 🧪 Testing

### Test Locally
```bash
npm run dev

# In another terminal
curl -X POST http://localhost:3000/.netlify/functions/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+1234567890",
    "subject": "Test",
    "message": "Test message"
  }'
```

### Test in Production
```bash
# Use BACKEND_API_DOCS.md for curl examples
curl -X POST https://yourdomain.netlify.app/.netlify/functions/contact \
  -H "Content-Type: application/json" \
  -d '{ /* data */ }'
```

## 🎯 Frontend Integration

### Vue Components

**Contact Form**
```vue
<script setup>
import { contactService } from '@/services/api'
import { useApiRequest } from '@/composables/useApiRequest'

const { loading, error, execute } = useApiRequest()

const submit = async (formData) => {
  await execute(() => contactService.send(formData))
}
</script>
```

**Newsletter**
```vue
<script setup>
import { newsletterService } from '@/services/api'

const subscribe = async (email) => {
  const response = await newsletterService.subscribe(email)
  console.log(response.message)
}
</script>
```

**Donations**
```vue
<script setup>
import { donationService } from '@/services/api'

const verifyDonation = async (txId, name, email) => {
  const result = await donationService.verifyPayment({
    transactionId: txId,
    donorName: name,
    donorEmail: email
  })
}
</script>
```

## 📊 Database Schema

### contact_messages
- Stores contact form submissions
- Fields: name, email, phone, subject, message, status, timestamps

### newsletter_subscribers
- Stores newsletter subscriptions
- Fields: email (unique), status, timestamps

### comments
- Stores blog comments (pending approval)
- Fields: post_id, name, email, comment, approved, timestamps

### donations
- Stores donation transactions
- Fields: donor_name, email, amount, currency, gateway, transaction_ref, payment_status, timestamps

**Full schema:** See `supabase/migrations/001_init_schema.sql`

## 📈 Admin Dashboard

Manage your data with:

1. **Supabase Studio** (built-in, free)
   - View/edit all tables
   - Run SQL queries
   - Export data

2. **Custom Vue Dashboard** (see guide)
   - Contact form submissions
   - Newsletter analytics
   - Comment moderation
   - Donation tracking

3. **Third-party tools** (Retool, Budibase)
   - Low-code admin interface

**Setup guide:** See [ADMIN_DASHBOARD_SETUP.md](./ADMIN_DASHBOARD_SETUP.md)

## 🚀 Deployment

### To Netlify

1. Push to GitHub
2. Connect Netlify to repo
3. Add environment variables
4. Deploy

**Detailed guide:** See [BACKEND_DEPLOYMENT_GUIDE.md](./BACKEND_DEPLOYMENT_GUIDE.md)

### Environment Variables Required

```env
SUPABASE_URL=
SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
BREVO_API_KEY=
CONTACT_EMAIL=
FLUTTERWAVE_PUBLIC_KEY=
FLUTTERWAVE_SECRET_KEY=
SITE_URL=
```

## 📋 Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format
```

Uses:
- **ESLint** - Code quality
- **Prettier** - Code formatting
- **JSDoc** - Documentation

## 🐛 Troubleshooting

### Functions not deploying?
- Check `netlify.toml` exists
- Verify Node.js 18+
- Review Netlify build logs

### Database connection failed?
- Verify `SUPABASE_URL` and keys
- Check tables are created
- Review Supabase logs

### Email not sending?
- Verify `BREVO_API_KEY`
- Check sender email confirmed
- Review Brevo activity log

### Payment verification failing?
- Use correct Flutterwave keys (live vs test)
- Verify transaction ID format
- Check webhook configuration

**Full troubleshooting:** See [BACKEND_DEPLOYMENT_GUIDE.md](./BACKEND_DEPLOYMENT_GUIDE.md#troubleshooting)

## 📚 Resources

- [Netlify Functions Docs](https://docs.netlify.com/functions/overview/)
- [Supabase Docs](https://supabase.com/docs)
- [Brevo API Docs](https://developers.brevo.com/)
- [Flutterwave API Docs](https://developer.flutterwave.com/)

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Run tests
4. Submit PR

**Code style:** ESLint + Prettier (auto-format with `npm run format`)

## 📝 License

MIT - See LICENSE file

## 📞 Support

For issues or questions:
1. Check [BACKEND_API_DOCS.md](./BACKEND_API_DOCS.md)
2. Review [BACKEND_DEPLOYMENT_GUIDE.md](./BACKEND_DEPLOYMENT_GUIDE.md)
3. Open GitHub issue

---

**Last Updated:** June 2024

**Version:** 1.0.0

**Status:** Production Ready ✅

---

## Quick Links

- [Quick Start Guide](./BACKEND_QUICK_START.md) - Get running in 5 minutes
- [API Documentation](./BACKEND_API_DOCS.md) - Complete endpoint reference
- [Deployment Guide](./BACKEND_DEPLOYMENT_GUIDE.md) - Production setup
- [Admin Dashboard](./ADMIN_DASHBOARD_SETUP.md) - Data management

---

## 🎯 Next Steps

- [ ] Setup Supabase project
- [ ] Configure Brevo account
- [ ] Setup Flutterwave integration
- [ ] Deploy to Netlify
- [ ] Test all endpoints
- [ ] Create admin dashboard
- [ ] Setup monitoring

