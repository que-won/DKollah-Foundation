# Content Studio Setup

The website includes a browser-based content studio at `/admin`. It manages
programs, projects, news, and impact stories; published changes are loaded by
the public website from Supabase. Use the studio for routine content edits
instead of changing source files or using the CLI.

## Configure Supabase

1. Add these values to the frontend environment (for local development, use
   `.env.local`):

   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
   ```

2. Apply `supabase/migrations/202612220001_create_site_content.sql` to your
   Supabase project.
3. Create an administrator in Supabase Authentication. Set the role in the
   user's **app metadata** (not user metadata) using the Supabase SQL Editor:

   ```sql
   UPDATE auth.users
   SET raw_app_meta_data =
     COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   WHERE id = 'your-auth-user-uuid';
   ```

   Keep public sign-up disabled. Only accounts with this app metadata role can
   edit content; published content is publicly readable. Sign out and back in
   after changing the role so Supabase issues a refreshed access token.
4. Deploy the site and open `/admin`. Sign in with the administrator account.
   Choose a collection and use **Import existing site content** to copy the
   current built-in entries into Supabase. After import, edits and publish
   status changes appear on the public pages.

## Editing entries

The studio supports creating, editing, publishing, unpublishing, and deleting
entries in each collection. Title and URL slug are editable separately; all
other content fields are edited as a JSON object so existing page-specific
fields (images, descriptions, galleries, and similar data) remain available.
Keep slugs unique within their collection and use valid JSON.

An unconfigured Supabase project does not enable sign-in or persistence. In
that case, the site continues to display its built-in content.
