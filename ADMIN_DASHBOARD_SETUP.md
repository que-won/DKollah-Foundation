# Website Content Management Setup

The existing administrator sign-in at `/admin` now links to **Website
Management** at `/admin/website`. The dashboard includes database-backed
navigation, page management, a Cloudinary media library, page preview, and
audit history. Existing specialized Vue pages remain the default; admins can
choose to render a page with editable CMS sections instead.

## Supabase setup

Apply the migrations in order in the Supabase SQL Editor (or your normal
migration workflow):

1. `supabase/migrations/001_init_schema.sql`
2. `supabase/migrations/202607170001_create_form_submissions.sql`
3. `supabase/migrations/202612220001_create_site_content.sql`
4. `supabase/migrations/202612220002_create_website_cms.sql`
5. `supabase/migrations/202612230001_expand_site_content_collections.sql`
6. `supabase/migrations/202612230002_create_website_impact_metrics.sql`
7. `supabase/migrations/202612230003_admin_analytics_policies.sql`
8. `supabase/migrations/202612230004_fix_newsletter_public_insert.sql`
9. `supabase/migrations/202612240001_allow_public_form_submissions.sql`
10. `supabase/migrations/202612240002_create_website_banners.sql`

The website CMS migration creates and seeds the current main and header
navigation, route records for existing pages, page sections, media attachments,
publication policies, and audit history. Existing specialized page components
are preserved by default. It also enables Supabase Realtime for navigation and
page updates when the `supabase_realtime` publication is available.

The website banners migration enables public reads and administrator-only
updates for labeled banner image overrides. The **Banner Management** module
identifies each placement by page and section, including the home hero carousel
and page call-to-action banners. CMS-created page hero images remain editable
from their named page in **Pages Management**. The site keeps its current
bundled images until an administrator saves a replacement.

The collection expansion migration enables database-backed Gallery, Our Team,
Reports, Volunteer, and Partner entries. After applying it, sign in to Content
Studio and choose **Import all site content** (or import an empty collection)
to copy the existing bundled entries into Supabase without overwriting rows
already stored there.

The impact metrics migration stores the four homepage figures in Supabase,
creates a value-change history for comparisons, and seeds the current displayed
values. The `/admin/analytics` dashboard lets administrators update those
figures and compares database-backed content, donations, form submissions, and
newsletter subscriber totals. The **Submission inbox** on the analytics page
shows the latest contact, volunteer, partnership, and newsletter records with
a filter for each submission type. Apply
`supabase/migrations/202612230003_admin_analytics_policies.sql` after the impact
metrics migration to grant read access to these metrics only for administrator
accounts. Analytics refresh every 30 seconds; impact figures also refresh on
the homepage. The dashboard uses the signed-in Supabase client and does not
require additional Netlify environment variables.

Website contact, volunteer, and partnership forms are stored in
`public.form_submissions`; newsletter signups are stored in
`public.newsletter_subscribers`. The two latest migrations grant public INSERT
access for these forms while keeping SELECT access restricted to administrators.
Brevo confirmation/welcome email delivery is separate from saving the records.

Create an administrator in Supabase Authentication and set the user's **app
metadata** (not user metadata) to `{"role":"admin"}`. From the SQL Editor:

```sql
UPDATE auth.users
SET raw_app_meta_data =
  COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
WHERE id = 'your-auth-user-uuid';
```

Keep public sign-up disabled. Sign out and back in after setting the role to
refresh the access token. Supabase Row Level Security allows public reads only
of published pages, visible menus, and published page sections; all writes
require the administrator app-metadata role.

## Environment

Frontend values (local `.env.local` and the deployment build environment):

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
```

Do not expose a Supabase service-role key to the frontend.

For administrator image uploads and deletion, configure these server-side
values for the Netlify Functions:

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-server-only-service-role-key
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-server-only-api-secret
CLOUDINARY_CMS_UPLOAD_PRESET=your-signed-restricted-preset
```

Configure the Cloudinary CMS preset as a **signed** preset restricted to JPG,
PNG, WebP, GIF, and AVIF images with a 10 MB maximum. The upload-signature
function verifies the Supabase administrator token before signing. Deploy the
Netlify Functions along with the site; local image uploads require running the
Netlify Functions development server rather than Vite alone.

## Admin workflow

- **Navigation Management:** edit main/header menus and links, assign internal
  links to managed pages, use HTTPS for external links, choose tab behavior,
  reorder by dragging, enable/disable, and preview.
- **Pages Management:** edit page details, route, parent menu, hero, SEO, and
  rich-text/image/gallery/video/download/button sections. New pages are drafts;
  publishing makes their URL publicly readable. Existing routes keep their
  specialized layout by default. Select the CMS page layout to replace a
  legacy page body with editable sections.
- **Media Library:** upload approved images to Cloudinary, set alt text, reuse
  them as hero or section media, and remove unattached assets.
- **Website Preview:** open published pages and review administrator audit
  history. Draft pages can be previewed inside the page editor.
- **Content records:** existing programs, projects, news, and impact stories
  remain managed separately at `/admin`.

Existing legacy page copy is not automatically imported into the CMS. Those
pages keep their specialized layout and functionality by default, with CMS
sections appended beneath it. Choosing the CMS page layout hides the legacy
component so administrators can rebuild the page body with CMS sections; any
specialized forms or interactions in the hidden component will also disappear.
Recreate required content and workflows before publishing that layout change.

