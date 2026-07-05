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

## Security notes
- Never expose secrets in the browser.
- All form submissions are validated and sanitised server-side.
- CORS and rate limiting are handled in the middleware layer.
