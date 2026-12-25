ALTER TABLE public.site_content
  DROP CONSTRAINT IF EXISTS site_content_collection_check;
ALTER TABLE public.site_content
  ADD CONSTRAINT site_content_collection_check
  CHECK (collection IN (
    'programs',
    'projects',
    'news',
    'history_images',
    'impact_stories',
    'gallery',
    'team',
    'reports',
    'volunteers',
    'partners'
  ));

ALTER TABLE public.website_content_collections
  DROP CONSTRAINT IF EXISTS website_content_collections_collection_check;
ALTER TABLE public.website_content_collections
  ADD CONSTRAINT website_content_collections_collection_check
  CHECK (collection IN (
    'programs',
    'projects',
    'news',
    'history_images',
    'impact_stories',
    'gallery',
    'team',
    'reports',
    'volunteers',
    'partners'
  ));

INSERT INTO public.website_content_collections (collection, is_managed)
VALUES ('history_images', TRUE)
ON CONFLICT (collection) DO UPDATE
SET is_managed = EXCLUDED.is_managed;

INSERT INTO public.site_content (collection, slug, title, content, is_published)
VALUES
  (
    'history_images',
    'history-hero',
    'History page — Main hero image',
    jsonb_build_object(
      'image', 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1800&q=80',
      'altText', 'Children learning and growing together',
      'description', 'Background image behind the main Our History introduction.'
    ),
    TRUE
  ),
  (
    'history_images',
    'history-promise',
    'History page — Our promise image',
    jsonb_build_object(
      'image', 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1400&q=80',
      'altText', 'Children smiling together in their community',
      'description', 'Featured photo beside the Our Promise section.'
    ),
    TRUE
  )
ON CONFLICT (collection, slug) DO NOTHING;
