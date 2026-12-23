ALTER TABLE public.site_content
  DROP CONSTRAINT IF EXISTS site_content_collection_check;
ALTER TABLE public.site_content
  ADD CONSTRAINT site_content_collection_check
  CHECK (collection IN ('programs', 'projects', 'news', 'impact_stories', 'gallery', 'team', 'reports', 'volunteers', 'partners'));

ALTER TABLE public.website_content_collections
  DROP CONSTRAINT IF EXISTS website_content_collections_collection_check;
ALTER TABLE public.website_content_collections
  ADD CONSTRAINT website_content_collections_collection_check
  CHECK (collection IN ('programs', 'projects', 'news', 'impact_stories', 'gallery', 'team', 'reports', 'volunteers', 'partners'));

INSERT INTO public.website_content_collections (collection, is_managed) VALUES
  ('gallery', FALSE),
  ('team', FALSE),
  ('reports', FALSE),
  ('volunteers', FALSE),
  ('partners', FALSE)
ON CONFLICT (collection) DO NOTHING;
