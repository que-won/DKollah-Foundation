CREATE TABLE IF NOT EXISTS public.site_content (
  collection TEXT NOT NULL CONSTRAINT site_content_collection_check
    CHECK (collection IN ('programs', 'projects', 'news', 'impact_stories', 'gallery', 'team', 'reports', 'volunteers', 'partners')),
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (collection, slug)
);

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read published site content" ON public.site_content;
CREATE POLICY "Public can read published site content"
  ON public.site_content
  FOR SELECT
  USING (is_published = TRUE);

DROP POLICY IF EXISTS "Administrators can manage site content" ON public.site_content;
CREATE POLICY "Administrators can manage site content"
  ON public.site_content
  FOR ALL
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

CREATE OR REPLACE FUNCTION public.update_site_content_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS site_content_updated_at ON public.site_content;
CREATE TRIGGER site_content_updated_at
BEFORE UPDATE ON public.site_content
FOR EACH ROW
EXECUTE FUNCTION public.update_site_content_updated_at();
