# 📋 Deployment Preparation & Git Ignore Guide

This guide explains which files should NOT be pushed to GitHub and how to prepare the project for deployment.

---

## 🚫 Files to EXCLUDE from Git (`.gitignore`)

### Environment Variables (CRITICAL - Never Commit!)
```
.env
.env.local
.env.*.local
.env.production
```

**Why**: Contains sensitive API keys, database credentials, and secrets.

---

### Node Modules & Dependencies
```
node_modules/
npm-debug.log
yarn-error.log
pnpm-debug.log
```

**Why**: Large files; regenerated with `npm install`.

---

### Build Outputs
```
dist/
build/
.vite/
.cache/
```

**Why**: Generated during build; recreated automatically.

---

### IDE & Editor Files
```
.vscode/
.idea/
*.swp
*.swo
*~
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db
```

**Why**: Personal IDE settings; not needed for team.

---

### Testing & Coverage
```
coverage/
*.lcov
.nyc_output/
```

**Why**: Generated during testing.

---

### OS Specific Files
```
Thumbs.db
.DS_Store
*.pem
*.key
*.cert
```

**Why**: System files; security risk if committed.

---

### Temp Files
```
*.tmp
*.temp
*.log
.tmp/
temp/
```

**Why**: Temporary files; not needed in repo.

---

## ✅ Current `.gitignore` File

Your project should have this in `.gitignore`:

```
# Environment Variables
.env
.env.local
.env.*.local
.env.production

# Node Modules
node_modules/
npm-debug.log
yarn-error.log
pnpm-debug.log

# Build Output
dist/
build/
.vite/
.cache/

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
.DS_Store?
._*
.Spotlight-V100
.Trashes
ehthumbs.db
Thumbs.db

# Testing
coverage/
*.lcov
.nyc_output/

# Temp Files
*.tmp
*.temp
*.log
.tmp/
temp/
```

---

## 📦 What TO Commit to Git

### Frontend Files ✅
- `src/` - All Vue components and pages
- `public/` - Static assets (images, robots.txt)
- `vite.config.js` - Build configuration
- `tailwind.config.js` - Styling configuration
- `package.json` - Dependencies list
- `.eslintrc` - Linting rules
- `.prettierrc` - Formatting rules

### Backend Files ✅
- `netlify/functions/` - All API endpoint code
- `netlify/functions/utils/` - All utility modules
- `netlify/functions/middleware/` - All middleware
- `supabase/migrations/` - Database schema files
- `netlify/package.json` - Backend dependencies

### Configuration Files ✅
- `netlify.toml` - Netlify configuration
- `.env.example` - Template (no actual values!)
- `postcss.config.js` - CSS processing

### Documentation Files ✅
- `*.md` files - All documentation
- `ARCHITECTURE.md`
- `BACKEND_API_DOCS.md`
- `BACKEND_DEPLOYMENT_GUIDE.md`
- etc.

---

## 🚀 Pre-Deployment Checklist

### 1. Environment Variables Setup

Create `.env.local` (NOT committed):
```bash
# Frontend
VITE_API_URL=https://yourdomain.netlify.app/.netlify/functions
VITE_FLUTTERWAVE_PUBLIC_KEY=pk_test_xxxxx

# Backend (set in Netlify UI, not .env)
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ...
BREVO_API_KEY=xkeysib-xxxxx
FLUTTERWAVE_SECRET_KEY=FLWSECK_TEST_xxxxx
SITE_URL=https://yourdomain.netlify.app
```

### 2. Install Dependencies

```bash
# Frontend
npm install

# Backend
cd netlify && npm install && cd ..
```

### 3. Test Locally

```bash
# Start dev server
npm run dev

# Test APIs locally
netlify dev

# Run tests (if configured)
npm run test
```

### 4. Build Production

```bash
# Build frontend
npm run build

# Verify dist/ folder created
ls dist/

# Should show: index.html, assets/, js/
```

### 5. Check `.gitignore`

Ensure file exists and contains all excluded patterns:
```bash
cat .gitignore
```

---

## 📝 `.env.example` Template

Create this file (commit it without actual values):

```env
# Frontend Configuration
VITE_API_URL=https://yourdomain.netlify.app/.netlify/functions
VITE_FLUTTERWAVE_PUBLIC_KEY=pk_live_xxxxx

# Backend Configuration (Set in Netlify Dashboard, not in .env.local)
# These are set as Netlify environment variables instead

# Supabase
# SUPABASE_URL=https://your-project.supabase.co
# SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Brevo Email Service
# BREVO_API_KEY=xkeysib-...

# Flutterwave Payment
# FLUTTERWAVE_SECRET_KEY=FLWSECK_TEST_...

# Site Configuration
# SITE_URL=https://yourdomain.netlify.app
```

---

## 🔐 Sensitive Files (Never Commit!)

### API Keys & Secrets
```
- Flutterwave secret keys
- Supabase service role keys
- Brevo API keys
- Any API tokens
```

### Database Credentials
```
- Database passwords
- Connection strings with passwords
- OAuth tokens
```

### Local Configuration
```
- .env files
- .env.local
- .env.production
- .env.test
```

---

## 🌐 Netlify Environment Variables

Set these in Netlify Dashboard (NOT in .env):

1. Go to Netlify Dashboard
2. Select your site
3. **Settings** → **Environment variables**
4. Add these variables:

| Variable | Value | Source |
|----------|-------|--------|
| `SUPABASE_URL` | Your Supabase project URL | Supabase Dashboard |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key | Supabase → Settings → API |
| `BREVO_API_KEY` | Your Brevo API key | Brevo → SMTP & API → API Keys |
| `FLUTTERWAVE_SECRET_KEY` | Secret key | Flutterwave → Settings → API |
| `SITE_URL` | https://yourdomain.netlify.app | Your Netlify domain |

**Important**: Use secret keys for production, test keys for staging!

---

## ✨ Deployment Steps

### 1. Prepare Repository

```bash
# Ensure .gitignore exists
cat .gitignore

# Remove any uncommitted sensitive files
git status

# Add all code
git add src/ netlify/ supabase/ public/ *.config.js *.json *.md .gitignore

# Commit
git commit -m "Initial project setup"
```

### 2. Push to GitHub

```bash
# Create repository on GitHub first
# Then:

git remote add origin https://github.com/username/repo.git
git branch -M main
git push -u origin main
```

### 3. Connect to Netlify

1. Go to [netlify.com](https://netlify.com)
2. **New site from Git**
3. Select GitHub repository
4. Build command: `npm run build`
5. Publish directory: `dist`
6. **Deploy**

### 4. Set Environment Variables

In Netlify Dashboard:
1. **Settings** → **Environment variables**
2. Add all variables from table above
3. **Deploy site** (or trigger manual redeploy)

### 5. Set Up Supabase Database

1. Create Supabase project
2. Run migration: `001_init_schema.sql`
3. Get credentials
4. Add to Netlify env vars

### 6. Set Up Email Service (Brevo)

1. Create Brevo account
2. Get SMTP credentials
3. Create API key
4. Add `BREVO_API_KEY` to Netlify

### 7. Set Up Payment Gateway (Flutterwave)

1. Create Flutterwave account
2. Get API keys (test first, then live)
3. Add `FLUTTERWAVE_SECRET_KEY` to Netlify

### 8. Test Production

1. Visit your Netlify domain
2. Test contact form
3. Test newsletter signup
4. Test payment flow
5. Check Netlify logs for errors

---

## 📊 File Structure Summary

```
DKollah Foundation/
├── .gitignore                 ✅ Commit
├── .env.example              ✅ Commit (no secrets)
├── .env.local                ❌ Do NOT commit
│
├── src/                       ✅ Commit
│   ├── components/
│   ├── views/
│   ├── services/
│   ├── router/
│   └── styles/
│
├── netlify/                   ✅ Commit
│   └── functions/
│
├── supabase/                  ✅ Commit
│   └── migrations/
│
├── public/                    ✅ Commit
├── dist/                      ❌ Auto-generated
├── node_modules/              ❌ Auto-generated
│
├── package.json               ✅ Commit
├── vite.config.js            ✅ Commit
├── tailwind.config.js        ✅ Commit
├── netlify.toml              ✅ Commit
│
├── *.md (docs)               ✅ Commit
└── .vscode/                  ❌ Do NOT commit
```

---

## ✅ Deployment Readiness Checklist

- [ ] `.gitignore` file exists with all patterns
- [ ] `.env.local` is in `.gitignore`
- [ ] `.env.example` exists with template (no real values)
- [ ] All dependencies listed in `package.json`
- [ ] Build succeeds: `npm run build`
- [ ] `dist/` folder created
- [ ] Netlify account created
- [ ] GitHub repository created and code pushed
- [ ] Netlify site connected to GitHub
- [ ] All environment variables set in Netlify UI
- [ ] Supabase project created with schema migrated
- [ ] Brevo account created and API key obtained
- [ ] Flutterwave account created and test keys obtained
- [ ] Domain configured (custom or Netlify subdomain)
- [ ] SSL certificate enabled (automatic on Netlify)
- [ ] Forms tested on production site
- [ ] Payment flow tested with test transaction
- [ ] Email notifications verified
- [ ] Database backups configured (Supabase default)

---

## 🔧 Troubleshooting Deployment

### Build Fails
- Check Node.js version: `node --version` (needs 18+)
- Clear cache: `rm -rf .vite dist/`
- Reinstall: `npm install`

### Functions Not Found
- Verify `netlify.toml` points to correct directory
- Check function file names (no spaces, hyphens)
- View Netlify logs: Dashboard → Logs

### Environment Variables Missing
- Verify set in Netlify UI (not .env file)
- Redeploy site after adding
- Check function logs for undefined values

### Database Connection Error
- Verify `SUPABASE_URL` and key are correct
- Check Supabase project is active
- Test locally first with `netlify dev`

### Email Not Sending
- Verify `BREVO_API_KEY` is correct
- Check Brevo account has enough credits
- View function logs for SMTP errors

### Payment Verification Fails
- Use test credentials first
- Verify `FLUTTERWAVE_SECRET_KEY` is test key
- Check transaction ID exists in Flutterwave

---

## 📚 Next Steps

1. **Read** [BACKEND_DEPLOYMENT_GUIDE.md](./BACKEND_DEPLOYMENT_GUIDE.md) - Step-by-step deployment
2. **Set Up** Environment variables
3. **Deploy** to Netlify
4. **Test** all features in production
5. **Monitor** logs and performance

---

**Remember**: Never commit `.env` files or API keys to Git! ✅
