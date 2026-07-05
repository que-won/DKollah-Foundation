# Production Setup

## 1. Brevo
1. Create a Brevo account and generate an API key from SMTP & API > API Keys.
2. Add the key to Netlify environment variables as BREVO_API_KEY.
3. Set CONTACT_EMAIL and ADMIN_EMAIL to your verified sender and admin addresses.

## 2. Supabase
1. Create a Supabase project.
2. Run the migration in supabase/migrations/001_init_schema.sql.
3. Store the project URL and service role key in Netlify environment variables.

## 3. Netlify
1. Connect this repository to Netlify.
2. Set the build command to npm run build.
3. Add the environment variables listed in .env.example.
4. Deploy.

## 4. Verification
- Submit a contact form and confirm the data appears in Supabase.
- Confirm the admin and confirmation emails are sent through Brevo.
- Run npm run build locally before deployment.
