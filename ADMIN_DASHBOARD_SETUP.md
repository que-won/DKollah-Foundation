# DKollah Foundation - Admin Dashboard Setup Guide

## Overview

This guide helps you set up a simple admin dashboard to manage:
- Contact form submissions
- Newsletter subscribers
- Blog comments (approve/reject)
- Donation records
- Website analytics

## Quick Setup Options

### Option 1: Use Supabase Studio (Recommended - Free)

Supabase provides a built-in admin interface.

1. Go to your Supabase project dashboard
2. Click on "SQL Editor" to view/manage data
3. Tables visible: `contact_messages`, `newsletter_subscribers`, `comments`, `donations`

**Features:**
- ✅ View all data
- ✅ Sort and filter
- ✅ Edit records manually
- ✅ Run custom SQL queries
- ✅ Export data

**Limitations:**
- No custom UI
- Limited bulk operations

---

### Option 2: Build Custom Vue Admin Dashboard

Create a separate Vue app in `admin/` directory.

#### Project Structure
```
admin/
├── src/
│   ├── components/
│   │   ├── ContactMessages.vue
│   │   ├── Subscribers.vue
│   │   ├── Comments.vue
│   │   └── Donations.vue
│   ├── views/
│   │   ├── Dashboard.vue
│   │   ├── Login.vue
│   │   └── NotFound.vue
│   ├── services/
│   │   └── adminApi.js
│   ├── App.vue
│   └── main.js
├── vite.config.js
├── package.json
└── .env.example
```

#### Install Dependencies
```bash
cd admin
npm install
npm install @supabase/supabase-js axios
```

#### Admin Service (admin/src/services/adminApi.js)

```javascript
import { createClient } from '@supabase/supabase-js'
import axios from 'axios'

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)

export const adminService = {
  // Contact Messages
  getContactMessages: async (page = 0, limit = 20) => {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })
      .range(page * limit, (page + 1) * limit - 1)

    if (error) throw error
    return data
  },

  updateMessageStatus: async (id, status) => {
    const { data, error } = await supabase
      .from('contact_messages')
      .update({ status })
      .eq('id', id)
      .select()

    if (error) throw error
    return data[0]
  },

  // Newsletter Subscribers
  getSubscribers: async (page = 0, limit = 20) => {
    const { data, error } = await supabase
      .from('newsletter_subscribers')
      .select('*')
      .eq('status', 'active')
      .order('subscribed_at', { ascending: false })
      .range(page * limit, (page + 1) * limit - 1)

    if (error) throw error
    return data
  },

  unsubscribeEmail: async (email) => {
    const { data, error } = await supabase
      .from('newsletter_subscribers')
      .update({ status: 'unsubscribed', unsubscribed_at: new Date() })
      .eq('email', email)
      .select()

    if (error) throw error
    return data[0]
  },

  // Comments
  getPendingComments: async () => {
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('approved', false)
      .order('created_at', { ascending: false })

    if (error) throw error
    return data
  },

  approveComment: async (id) => {
    const { data, error } = await supabase
      .from('comments')
      .update({ approved: true })
      .eq('id', id)
      .select()

    if (error) throw error
    return data[0]
  },

  rejectComment: async (id) => {
    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', id)

    if (error) throw error
  },

  // Donations
  getDonations: async (page = 0, limit = 20) => {
    const { data, error } = await supabase
      .from('donations')
      .select('*')
      .order('created_at', { ascending: false })
      .range(page * limit, (page + 1) * limit - 1)

    if (error) throw error
    return data
  },

  getDonationStats: async () => {
    const { data, error } = await supabase
      .from('donations')
      .select('amount, currency')
      .eq('payment_status', 'completed')

    if (error) throw error

    const stats = {
      totalDonations: data.length,
      totalAmount: data.reduce((sum, d) => sum + d.amount, 0),
      averageDonation: data.length > 0 ? data.reduce((sum, d) => sum + d.amount, 0) / data.length : 0,
    }

    return stats
  },
}

export default adminService
```

#### Admin Authentication

Use Supabase Auth for admin login:

```javascript
// auth.js
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)

export const auth = {
  login: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error
    return data
  },

  logout: async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },

  getCurrentUser: async () => {
    const { data, error } = await supabase.auth.getUser()
    if (error) throw error
    return data.user
  },

  onAuthChange: (callback) => {
    supabase.auth.onAuthStateChange((event, session) => {
      callback(session?.user || null)
    })
  },
}
```

#### Setup Admin User in Supabase

1. Go to Supabase Dashboard
2. Auth → Users → Add user
3. Email: your-admin@dkollah.org
4. Password: (generate strong password)
5. Create user

---

### Option 3: Use Supabase Realtime + Third-party Tools

#### Using Retool (Low-code)

1. Sign up at [retool.com](https://retool.com)
2. Create new app
3. Connect Supabase database
4. Auto-generate admin interface
5. Deploy

**Cost:** Free tier available, $10+/month for production

#### Using Budibase (Open-source)

1. Deploy Budibase (self-hosted or cloud)
2. Connect Supabase
3. Create admin screens
4. Deploy

**Cost:** Free self-hosted, cloud tier available

---

## Recommended: Hybrid Approach

### For Your Team:

**Week 1-2:** Use Supabase Studio
- Quick start
- No setup needed
- Good for initial management

**Week 3+:** Build Vue Admin Dashboard
- Custom UI matching your brand
- Better UX for your specific needs
- More control

---

## Admin Dashboard Features Checklist

### Contact Messages
- [ ] List all messages with filters
- [ ] Mark as read/responded
- [ ] Search by name/email
- [ ] Export to CSV
- [ ] Auto-reply template

### Newsletter Subscribers
- [ ] List active subscribers
- [ ] Segment by signup date
- [ ] Bulk export
- [ ] Unsubscribe management
- [ ] Sync with Brevo

### Comments Management
- [ ] View pending comments
- [ ] Approve/reject
- [ ] Spam filtering
- [ ] Bulk moderation
- [ ] Reply notifications

### Donations Analytics
- [ ] Total donations dashboard
- [ ] Monthly revenue chart
- [ ] Donor list
- [ ] Payment status tracking
- [ ] Tax receipt generation
- [ ] Export for accounting

### System Settings
- [ ] Email templates
- [ ] Payment settings
- [ ] Rate limits
- [ ] User management
- [ ] Activity logs

---

## Security Best Practices

✅ **Do:**
- Enable 2FA for admin accounts
- Use Supabase RLS for row-level access
- Log all admin actions
- Backup data regularly
- Monitor access logs

❌ **Don't:**
- Share admin credentials
- Expose API keys in code
- Bypass validation rules
- Grant unnecessary permissions

---

## Deployment

### Deploy Admin Dashboard to Netlify

```bash
# In admin/ directory
npm run build

# Then add to netlify.toml
[[redirects]]
  from = "/admin/*"
  to = "/admin/index.html"
  status = 200
```

### Protect Admin Routes

Add authentication middleware:

```javascript
// router/index.js
import { useAuthStore } from '@/stores/auth'

router.beforeEach((to, from, next) => {
  if (to.path.startsWith('/admin')) {
    const auth = useAuthStore()
    if (!auth.user) {
      next('/admin/login')
    } else {
      next()
    }
  } else {
    next()
  }
})
```

---

## Monitoring & Analytics

### Setup Google Analytics for Admin Dashboard

```javascript
// Track admin actions
gtag.event('admin_action', {
  action: 'approve_comment',
  value: comment.id,
})
```

### Email Notifications

Receive alerts for:
- New contact forms
- Payment received
- Comments pending approval
- High spam rate

Configure in Brevo or use Netlify Functions.

---

## Support & Resources

- [Supabase Admin Guide](https://supabase.com/docs/guides/api)
- [Retool Documentation](https://docs.retool.com/)
- [Budibase Documentation](https://docs.budibase.com/)
- [Vue Admin Templates](https://tailwindui.com/components/application-ui/navigation)

---

## Next Steps

1. Start with Supabase Studio for immediate management
2. Monitor the dashboard for 1-2 weeks
3. Build custom Vue admin dashboard
4. Deploy and integrate
5. Train team members
