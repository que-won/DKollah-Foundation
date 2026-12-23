DROP POLICY IF EXISTS "Allow select donations (authenticated only)" ON public.donations;
DROP POLICY IF EXISTS "Administrators can read donations" ON public.donations;
CREATE POLICY "Administrators can read donations"
  ON public.donations
  FOR SELECT
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
GRANT SELECT ON public.donations TO authenticated;

DROP POLICY IF EXISTS "Allow select contact messages (authenticated only)" ON public.contact_messages;
DROP POLICY IF EXISTS "Administrators can read contact messages" ON public.contact_messages;
CREATE POLICY "Administrators can read contact messages"
  ON public.contact_messages
  FOR SELECT
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
GRANT SELECT ON public.contact_messages TO authenticated;

DROP POLICY IF EXISTS "Administrators can read form submissions" ON public.form_submissions;
CREATE POLICY "Administrators can read form submissions"
  ON public.form_submissions
  FOR SELECT
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
GRANT SELECT ON public.form_submissions TO authenticated;

DROP POLICY IF EXISTS "Administrators can read newsletter subscribers" ON public.newsletter_subscribers;
CREATE POLICY "Administrators can read newsletter subscribers"
  ON public.newsletter_subscribers
  FOR SELECT
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
GRANT SELECT ON public.newsletter_subscribers TO authenticated;

CREATE OR REPLACE FUNCTION public.record_website_impact_metric_change()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
BEGIN
  IF OLD.value IS DISTINCT FROM NEW.value THEN
    INSERT INTO public.website_impact_metric_history (metric_key, value)
    VALUES (NEW.metric_key, NEW.value);
  END IF;
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP POLICY IF EXISTS "Administrators can read impact metric history" ON public.website_impact_metric_history;
CREATE POLICY "Administrators can read impact metric history"
  ON public.website_impact_metric_history
  FOR SELECT
  USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
REVOKE ALL ON public.website_impact_metric_history FROM anon, authenticated;
GRANT SELECT ON public.website_impact_metric_history TO authenticated;
