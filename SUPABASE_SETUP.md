# 🗄️ Supabase Database Setup Guide

Complete guide to set up PostgreSQL database for DKollah Foundation using Supabase.

---

## 📋 Table of Contents

1. [Create Supabase Project](#create-supabase-project)
2. [Run Database Schema](#run-database-schema)
3. [Set Environment Variables](#set-environment-variables)
4. [Test Database Connection](#test-database-connection)
5. [Enable Row-Level Security](#enable-row-level-security)
6. [Monitor Database](#monitor-database)

---

## 🚀 Create Supabase Project

### Step 1: Sign Up for Supabase

1. Go to [supabase.com](https://supabase.com)
2. Click **"Start your project"**
3. Sign up with GitHub or email

### Step 2: Create New Project

1. Click **"New Project"**
2. Fill in details:
   - **Name**: `dkollah-foundation`
   - **Database Password**: (Strong password - save it!)
   - **Region**: Choose closest to your users
   - **Pricing**: Free tier is fine for development

3. Click **"Create new project"** (takes ~5 minutes)

### Step 3: Get Your Credentials

Once project is created:

1. Go to **Settings** → **API**
2. Copy these values:

```
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJ0eXAiOiJKV1QiLCJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJ0eXAiOiJKV1QiLCJhbGc...
```

Save them! You'll need them in `.env.local`

---

## 🗄️ Run Database Schema

### Step 1: Open SQL Editor

1. In Supabase dashboard, go to **SQL Editor**
2. Click **"New query"**
3. Name it: `001_init_schema`

### Step 2: Copy Schema SQL

1. Open [supabase/migrations/001_init_schema.sql](../migrations/001_init_schema.sql) in your editor
2. Copy entire file content
3. Paste into Supabase SQL editor

### Step 3: Run Migration

1. Click **"Run"** button (or `Ctrl+Enter`)
2. Wait for completion
3. You should see: ✅ Success

### What Gets Created

```
✅ contact_messages table
   - Stores contact form submissions
   - Auto-indexed on email, created_at, status

✅ newsletter_subscribers table
   - Stores email subscriptions
   - Unique email constraint (no duplicates)
   - Auto-indexed on email, status, subscribed_at

✅ comments table
   - Moderated blog comments
   - Auto-indexed on post_id, approved, created_at

✅ donations table
   - Payment records
   - Unique transaction_reference
   - Auto-indexed on email, transaction_reference, payment_status

✅ Analytical Views
   - v_donations_monthly (revenue reports)
   - v_newsletter_growth (subscriber growth)

✅ Triggers
   - Auto-update timestamps on all tables
```

---

## 🔐 Set Environment Variables

### Create .env.local

In project root, create `.env.local`:

```bash
# Frontend
VITE_API_URL=http://localhost:3000/.netlify/functions
VITE_FLUTTERWAVE_PUBLIC_KEY=pk_test_xxxxx

# Backend (Netlify)
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJ0eXAiOiJKV1QiLCJhbGc...
BREVO_API_KEY=xkeysib-xxxxx
FLUTTERWAVE_SECRET_KEY=FLWSECK_TEST_xxxxx
SITE_URL=http://localhost:3000
```

### For Netlify Deployment

1. Go to Netlify Dashboard
2. Select your site
3. **Settings** → **Environment variables**
4. Add all variables (except `VITE_*` which go in `.env.local`):

```
SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY
BREVO_API_KEY
FLUTTERWAVE_SECRET_KEY
SITE_URL
```

---

## ✅ Test Database Connection

### Option 1: Using Supabase Dashboard

1. Go to **Table Editor**
2. Check all 4 tables exist:
   - ✅ `contact_messages`
   - ✅ `newsletter_subscribers`
   - ✅ `comments`
   - ✅ `donations`

### Option 2: Test with Backend Functions

Create a test file `netlify/functions/test-db.js`:

```javascript
import { getSupabaseClient } from './utils/supabase.js'

export const handler = async () => {
  try {
    const supabase = getSupabaseClient()
    
    // Test query
    const { data, error } = await supabase
      .from('contact_messages')
      .select('count')
      .limit(1)
    
    if (error) throw error
    
    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: 'Database connection works!',
        data
      })
    }
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        error: error.message
      })
    }
  }
}
```

Run locally: `netlify dev` then visit `http://localhost:3000/.netlify/functions/test-db`

---

## 🔒 Enable Row-Level Security (RLS)

RLS policies are already in the schema. Verify they're enabled:

### Check RLS Status

1. Go to **Table Editor**
2. Click on each table
3. Click **"RLS"** button (top right)
4. Verify toggle is **ON**

### Current Policies

| Table | Policy | Effect |
|-------|--------|--------|
| contact_messages | Anyone INSERT | Users can submit |
| contact_messages | Auth users SELECT | Only authenticated can read |
| newsletter_subscribers | Anyone INSERT | Users can subscribe |
| newsletter_subscribers | Users SELECT own | Only see own record |
| comments | Anyone INSERT | Users can comment |
| comments | Approved only SELECT | Only approved visible |
| donations | Anyone INSERT | Users can donate |
| donations | Auth users SELECT | Only authenticated can read |

---

## 📊 Monitor Database

### View Realtime Data

1. Go to **Table Editor**
2. Click any table
3. See live data as it's inserted

### Check Database Size

1. Go to **Settings** → **Database**
2. See current usage (free tier: 500MB)

### View Logs

1. Go to **Logs** (bottom left)
2. See all database queries
3. Useful for debugging

### Create Backups

Supabase auto-backups:
- ✅ Daily backups (7 days)
- ✅ Weekly backups (4 weeks)
- ✅ Monthly backups (12 months)

To restore: **Settings** → **Backups** → **Restore**

---

## 🔍 Database Schema Overview

### contact_messages
```sql
CREATE TABLE contact_messages (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  subject VARCHAR(100) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(20) DEFAULT 'new',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### newsletter_subscribers
```sql
CREATE TABLE newsletter_subscribers (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP DEFAULT NOW(),
  unsubscribed_at TIMESTAMP,
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### comments
```sql
CREATE TABLE comments (
  id BIGSERIAL PRIMARY KEY,
  post_id INTEGER NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  comment TEXT NOT NULL,
  approved BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### donations
```sql
CREATE TABLE donations (
  id BIGSERIAL PRIMARY KEY,
  donor_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  amount DECIMAL(12, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'NGN',
  gateway VARCHAR(50) NOT NULL,
  transaction_reference VARCHAR(255) UNIQUE,
  payment_status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🐛 Troubleshooting

### Error: "User doesn't have permission"
- **Solution**: Enable RLS toggle for table is OFF? Click to turn ON.

### Error: "Relation does not exist"
- **Solution**: Migration didn't run. Check SQL Editor → Verify all tables exist.

### Can't connect from backend
- **Solution**: Check `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`

### Slow queries
- **Solution**: Add indexes. See schema file for existing indexes.

### Quota exceeded
- **Solution**: Free tier is 500MB. Delete old test data or upgrade plan.

---

## 📚 Next Steps

1. ✅ Create Supabase project
2. ✅ Run schema migration
3. ✅ Set environment variables
4. ✅ Test database connection
5. ✅ Run backend with `cd netlify && npm run dev`
6. ✅ Run frontend with `npm run dev`
7. ✅ Test forms (contact, newsletter, etc.)
8. ✅ Monitor database in Supabase UI

---

**Ready?** Let's build! 🚀
