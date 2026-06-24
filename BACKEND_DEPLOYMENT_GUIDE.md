# DKollah Foundation - Backend Deployment Guide

## 📋 Prerequisites

- Netlify Account (free tier works)
- Supabase Account (free tier works)
- Brevo Account (for email - free tier available)
- Flutterwave Account (payment processing)
- GitHub Repository with your project

## 🚀 Step 1: Setup Supabase

### Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in project details:
   - Name: `dkollah-foundation`
   - Database Password: (Generate strong password)
   - Region: Select closest to your users
4. Wait for project to be created (~2 minutes)

### Create Database Schema
1. Go to SQL Editor
2. Create a new query and paste contents of `supabase/migrations/001_init_schema.sql`
3. Click "Run"
4. Verify tables are created

### Get API Keys
1. Go to Settings → API
2. Copy:
   - `Project URL` → `SUPABASE_URL`
   - `anon public` → `SUPABASE_ANON_KEY`
   - `service_role secret` → `SUPABASE_SERVICE_ROLE_KEY`

### Enable RLS (Row Level Security)
- Already done in migration script
- Review policies in Supabase Dashboard under Authentication → Policies

## 📧 Step 2: Setup Brevo (Email)

### Create Brevo Account
1. Go to [brevo.com](https://brevo.com)
2. Sign up for free
3. Verify email

### Get API Key
1. Go to Settings → API Keys
2. Under "REST API v3", click "Create new key"
3. Name it: `DKollah Backend`
4. Copy the key → `BREVO_API_KEY`

### Configure Sender Email
1. Go to Settings → Senders & Contacts
2. Verify your domain or add a sender email
3. Use this email in `CONTACT_EMAIL`

### Optional: Create Email Templates
1. Go to SMTP & API → Email Templates
2. Create templates for:
   - Contact form confirmation
   - Newsletter welcome
   - Donation thank you
3. Use template IDs in email service (optional)

## 💳 Step 3: Setup Flutterwave

### Create Flutterwave Account
1. Go to [flutterwave.com](https://flutterwave.com)
2. Sign up (choose "Nonprofit Organization")
3. Complete verification

### Get API Keys
1. Go to Settings → API Keys
2. Under "Live Keys":
   - Copy Public Key → `FLUTTERWAVE_PUBLIC_KEY`
   - Copy Secret Key → `FLUTTERWAVE_SECRET_KEY`

### Test Mode
- Use test keys for development
- Switch to live keys for production

### Configure Webhook (Optional)
1. Go to Settings → Webhooks
2. Add URL: `https://yourdomain.com/.netlify/functions/webhook-flutterwave`
3. Select events:
   - `charge.completed`
   - `charge.failed`

## 🌐 Step 4: Deploy to Netlify

### Connect Repository
1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect your GitHub account
4. Select your repository
5. Click "Deploy site"

### Configure Build Settings
Netlify should auto-detect:
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Functions directory**: `netlify/functions`

If not, go to Site Settings → Build & Deploy and set manually.

### Add Environment Variables
1. Go to Site Settings → Build & Deploy → Environment
2. Add all variables from `.env.example`:

```
SUPABASE_URL=<from step 1>
SUPABASE_ANON_KEY=<from step 1>
SUPABASE_SERVICE_ROLE_KEY=<from step 1>
BREVO_API_KEY=<from step 2>
CONTACT_EMAIL=<from step 2>
FLUTTERWAVE_PUBLIC_KEY=<from step 3>
FLUTTERWAVE_SECRET_KEY=<from step 3>
SITE_URL=https://yourdomain.netlify.app
```

3. Click "Deploy site" to rebuild with new environment variables

### Configure Domain (Optional)
1. Go to Site Settings → Domain Management
2. Add custom domain or use Netlify's subdomain

## 🧪 Step 5: Test Backend

### Test Contact Form
```bash
curl -X POST https://yourdomain.netlify.app/.netlify/functions/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "+1234567890",
    "subject": "Test",
    "message": "This is a test message"
  }'
```

### Test Newsletter
```bash
curl -X POST https://yourdomain.netlify.app/.netlify/functions/newsletter \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com"}'
```

### Test Payment Verification (After Flutterwave transaction)
```bash
curl -X POST https://yourdomain.netlify.app/.netlify/functions/verify-payment \
  -H "Content-Type: application/json" \
  -d '{
    "transactionId": "flutterwave_transaction_id",
    "donorName": "Test Donor",
    "donorEmail": "donor@example.com"
  }'
```

### Frontend Environment Variables
Create `.env.local` in your Vue project:

```
VITE_API_URL=https://yourdomain.netlify.app/.netlify/functions
VITE_FLUTTERWAVE_PUBLIC_KEY=<your_public_key>
```

## 📊 Step 6: Monitor & Maintain

### View Logs
1. Netlify: Functions → Function logs
2. Supabase: Logs → Edge Functions
3. Brevo: Logs → Message Activity

### Backup Database
1. Go to Supabase → Database → Backups
2. Enable automatic backups
3. Test restores quarterly

### Update Code
1. Make changes locally
2. Push to GitHub
3. Netlify auto-deploys (watch build logs)

## 🔒 Security Best Practices

✅ **Do:**
- Store all API keys in environment variables
- Use RLS policies in Supabase
- Enable webhook signature verification
- Rate limit API endpoints
- Sanitize all user input
- Use HTTPS only
- Monitor for unusual activity

❌ **Don't:**
- Commit `.env` files to Git
- Use the same password for multiple services
- Expose API keys in frontend code
- Skip input validation
- Trust user data directly

## 🐛 Troubleshooting

### Functions Not Deploying
- Check `netlify.toml` configuration
- Verify `netlify/functions/` directory exists
- Check Node.js version (should be 18+)
- Review build logs in Netlify

### Supabase Connection Issues
- Verify `SUPABASE_URL` format (should be HTTPS)
- Check API keys are correct
- Verify network access in Supabase

### Email Not Sending
- Check `BREVO_API_KEY` is valid
- Verify sender email is confirmed in Brevo
- Check email isn't going to spam folder
- Review Brevo logs

### Payment Verification Failing
- Verify Flutterwave API keys (live vs test)
- Check webhook is configured
- Review Flutterwave logs
- Test with Flutterwave test card

## 📞 Support Resources

- **Netlify**: [netlify.com/support](https://netlify.com/support)
- **Supabase**: [supabase.com/docs](https://supabase.com/docs)
- **Brevo**: [help.brevo.com](https://help.brevo.com)
- **Flutterwave**: [developer.flutterwave.com](https://developer.flutterwave.com)

## 🎯 Next Steps

1. Setup monitoring and alerts
2. Create admin dashboard for managing donations/messages
3. Implement recurring donation functionality
4. Add volunteer signup forms
5. Create event registration system
6. Setup analytics dashboard
