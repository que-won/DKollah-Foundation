# 🗄 Database Schema

This folder contains database migrations and schema definitions for Supabase/PostgreSQL.

## Migrations

### `001_init_schema.sql` - Initial Schema

Creates all tables and configurations for the DKollah Foundation database.

#### Tables Created

##### `contact_messages`
Stores contact form submissions.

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

**Statuses**: `new`, `read`, `responded`

---

##### `newsletter_subscribers`
Stores newsletter email subscriptions.

```sql
CREATE TABLE newsletter_subscribers (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  subscribed_at TIMESTAMP DEFAULT NOW(),
  status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**Statuses**: `active`, `unsubscribed`, `bounced`

---

##### `comments`
Stores blog/news comments (moderated).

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

**Features**: Pending by default, admin approves before display

---

##### `donations`
Stores donation transactions.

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

**Gateways**: `flutterwave`, `stripe`, `paypal`, `manual`
**Statuses**: `pending`, `completed`, `failed`, `cancelled`

---

## Row-Level Security (RLS)

Policies control who can access what data:

- **contact_messages**: Anyone can insert; authenticated users can read
- **newsletter_subscribers**: Anyone can insert; only own data visible
- **comments**: Anyone can insert; only approved comments visible
- **donations**: Anyone can insert; authenticated only can read

---

## Indexes

Performance-optimized queries:

- `contact_messages(email)` - Find messages by sender
- `contact_messages(created_at)` - Recent messages first
- `newsletter_subscribers(email)` - Find subscriber
- `newsletter_subscribers(status)` - Filter active
- `comments(post_id, approved)` - Get approved comments
- `donations(transaction_reference)` - Find donation
- `donations(payment_status)` - Filter by status

---

## Views

Analytical views for reporting:

### `v_donations_monthly`
Monthly donation summary:
```sql
SELECT
  DATE_TRUNC('month', created_at) AS month,
  COUNT(*) as total_donations,
  SUM(amount) as total_amount,
  AVG(amount) as average_donation
FROM donations
WHERE payment_status = 'completed'
GROUP BY DATE_TRUNC('month', created_at)
```

### `v_newsletter_growth`
Monthly newsletter growth:
```sql
SELECT
  DATE_TRUNC('month', subscribed_at) AS month,
  COUNT(*) as new_subscribers
FROM newsletter_subscribers
WHERE status = 'active'
GROUP BY DATE_TRUNC('month', subscribed_at)
```

---

## Usage in Backend

```javascript
import { getSupabaseClient } from './utils/supabase'

const supabase = getSupabaseClient()

// Insert
const { data } = await supabase
  .from('contact_messages')
  .insert([{ name, email, phone, subject, message }])
  .select()

// Query
const { data } = await supabase
  .from('comments')
  .select('*')
  .eq('post_id', 1)
  .eq('approved', true)

// Update
const { data } = await supabase
  .from('donations')
  .update({ payment_status: 'completed' })
  .eq('transaction_reference', txRef)
```

---

## Backups

Supabase automatically backs up data:
- **Daily backups** - Last 7 days
- **Weekly backups** - Last 4 weeks
- **Monthly backups** - Last 12 months

Restore from dashboard if needed.

---

## Adding New Tables

1. Create migration file: `002_add_new_table.sql`
2. Define table structure
3. Add indexes if needed
4. Add RLS policies
5. Deploy to Supabase
6. Update `netlify/functions/utils/supabase.js` with new functions

---

**Type**: Backend Database  
**Database**: PostgreSQL (Supabase)  
**Features**: RLS, Indexes, Views, Auto-backup
