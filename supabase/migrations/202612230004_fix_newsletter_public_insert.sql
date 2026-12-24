-- Allow the public newsletter form to insert subscribers.

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
GRANT USAGE ON SCHEMA public TO anon, authenticated;

DROP POLICY IF EXISTS "Allow insert newsletter subscribers" ON public.newsletter_subscribers;
CREATE POLICY "Allow insert newsletter subscribers"
  ON public.newsletter_subscribers
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(email) <= 254
    AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  );

GRANT INSERT ON TABLE public.newsletter_subscribers TO anon, authenticated;
GRANT USAGE, SELECT ON SEQUENCE public.newsletter_subscribers_id_seq TO anon, authenticated;
