CREATE TABLE IF NOT EXISTS public.website_banners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  banner_key TEXT NOT NULL UNIQUE CHECK (banner_key ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  image_url TEXT NOT NULL CHECK (image_url ~* '^https://[^[:space:]]+$'),
  alt_text TEXT NOT NULL DEFAULT '' CHECK (length(alt_text) <= 250),
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.website_banners ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public reads website banners" ON public.website_banners;
CREATE POLICY "Public reads website banners"
  ON public.website_banners FOR SELECT
  USING (TRUE);

DROP POLICY IF EXISTS "Admins manage website banners" ON public.website_banners;
CREATE POLICY "Admins manage website banners"
  ON public.website_banners FOR ALL
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

GRANT SELECT ON public.website_banners TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.website_banners TO authenticated;

DROP TRIGGER IF EXISTS website_banners_touch ON public.website_banners;
CREATE TRIGGER website_banners_touch
BEFORE UPDATE ON public.website_banners
FOR EACH ROW EXECUTE FUNCTION public.website_cms_touch_updated_at();

DROP TRIGGER IF EXISTS website_banners_audit ON public.website_banners;
CREATE TRIGGER website_banners_audit
AFTER INSERT OR UPDATE OR DELETE ON public.website_banners
FOR EACH ROW EXECUTE FUNCTION public.website_cms_audit_change();
DKollah-Foundation