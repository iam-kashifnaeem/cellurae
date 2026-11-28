
-- 1. Revoke anon read on sensitive PDF path columns of digital_products
REVOKE SELECT (pdf_storage_path, pdf_storage_paths) ON public.digital_products FROM anon;

-- 2. Drop broad SELECT (list) policy on email-assets bucket. Public URL fetches
--    (/object/public/...) bypass RLS, so legitimate <img src> in emails keeps working,
--    but anonymous listing of bucket contents is no longer possible.
DROP POLICY IF EXISTS "Public read access for email-assets" ON storage.objects;

-- 3. Replace consultation_leads insert policy with a validated version
DROP POLICY IF EXISTS "Anyone can submit a consultation lead" ON public.consultation_leads;

CREATE POLICY "Anyone can submit a consultation lead"
ON public.consultation_leads
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(name))  BETWEEN 1 AND 200
  AND char_length(btrim(email)) BETWEEN 3 AND 200
  AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(btrim(phone)) BETWEEN 3 AND 50
  AND char_length(btrim(goal))  BETWEEN 1 AND 5000
);
