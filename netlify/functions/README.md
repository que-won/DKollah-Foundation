# Netlify Functions

This folder contains serverless handlers for the DKollah Foundation site.

## Endpoints
- POST /api/contact
- POST /api/newsletter

## Required environment variables
- BREVO_API_KEY
- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY
- SITE_URL
- CONTACT_EMAIL
- ADMIN_EMAIL

Website form records are inserted through the browser's Supabase publishable
client under Row Level Security. The latest form and newsletter INSERT policies
must be applied for public submissions to save. Netlify Functions send optional
Brevo notifications after the database write; an email delivery failure does
not undo the saved submission. Never use a `VITE_` variable for a service-role
key.

## Security notes
- Never expose secrets in the browser.
- Public form rows are limited by Supabase INSERT policies; administrators alone can read them.
- Netlify notification endpoints validate requests and apply CORS and rate limiting.
