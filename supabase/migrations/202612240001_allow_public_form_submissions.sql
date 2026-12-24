-- Allow the public website to create submissions while keeping reads admin-only.

ALTER TABLE public.form_submissions ENABLE ROW LEVEL SECURITY;
GRANT USAGE ON SCHEMA public TO anon, authenticated;

DROP POLICY IF EXISTS "Public can submit website forms" ON public.form_submissions;
CREATE POLICY "Public can submit website forms"
  ON public.form_submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    type IN ('contact', 'volunteer', 'partnership')
    AND full_name IS NOT NULL
    AND length(btrim(full_name)) BETWEEN 1 AND 160
    AND email IS NOT NULL
    AND length(email) <= 254
    AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    AND (phone IS NULL OR length(phone) <= 80)
    AND (subject IS NULL OR length(subject) <= 180)
    AND (message IS NULL OR length(message) <= 5000)
    AND (type <> 'contact' OR length(btrim(coalesce(message, ''))) > 0)
    AND (type <> 'partnership' OR length(btrim(coalesce(message, ''))) > 0)
  );

GRANT INSERT ON TABLE public.form_submissions TO anon, authenticated;
