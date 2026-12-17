DROP POLICY IF EXISTS "Everyone can read site content" ON public.site_content;
CREATE POLICY "Everyone can read published site content" ON public.site_content
  FOR SELECT TO anon, authenticated
  USING (key = 'main');