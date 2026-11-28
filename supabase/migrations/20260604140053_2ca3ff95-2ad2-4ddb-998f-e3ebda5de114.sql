
-- 1. Token-validated read of an agreement
CREATE OR REPLACE FUNCTION public.get_agreement_by_token(_token text)
RETURNS public.agreements
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT * FROM public.agreements WHERE sign_token = _token LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public.get_agreement_by_token(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_agreement_by_token(text) TO anon, authenticated;

-- 2. Token-validated signing
CREATE OR REPLACE FUNCTION public.sign_agreement_by_token(
  _token text,
  _signed_name text,
  _signed_pdf_path text,
  _signed_ip text DEFAULT NULL
) RETURNS public.agreements
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE r public.agreements;
BEGIN
  UPDATE public.agreements
  SET status = 'signed',
      signed_at = now(),
      signed_name = _signed_name,
      signed_pdf_path = _signed_pdf_path,
      signed_ip = COALESCE(_signed_ip, signed_ip)
  WHERE sign_token = _token
    AND status IN ('draft','sent')
  RETURNING * INTO r;
  IF r.id IS NULL THEN
    RAISE EXCEPTION 'Invalid or already-signed agreement';
  END IF;
  RETURN r;
END;
$$;
REVOKE ALL ON FUNCTION public.sign_agreement_by_token(text,text,text,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.sign_agreement_by_token(text,text,text,text) TO anon, authenticated;

-- 3. Remove permissive anon RLS on agreements
DROP POLICY IF EXISTS "Public can view agreement by token" ON public.agreements;
DROP POLICY IF EXISTS "Public can sign agreement" ON public.agreements;

-- 4. Lock down agreements storage bucket
DROP POLICY IF EXISTS "Public read agreements bucket" ON storage.objects;

DROP POLICY IF EXISTS "Anon can upload signed agreement" ON storage.objects;
CREATE POLICY "Anon can upload signed agreement under valid token"
ON storage.objects FOR INSERT TO anon, authenticated
WITH CHECK (
  bucket_id = 'agreements'
  AND EXISTS (
    SELECT 1 FROM public.agreements a
    WHERE a.sign_token = split_part(name, '/', 1)
      AND a.status IN ('draft','sent')
  )
);

-- 5. Hide internal PDF paths on digital_products from anon
REVOKE SELECT (pdf_storage_path, pdf_storage_paths) ON public.digital_products FROM anon;

-- 6. Fix mutable search_path on email-queue helpers and restrict execution
ALTER FUNCTION public.delete_email(text, bigint) SET search_path = public, pgmq;
ALTER FUNCTION public.enqueue_email(text, jsonb) SET search_path = public, pgmq;
ALTER FUNCTION public.move_to_dlq(text, text, bigint, jsonb) SET search_path = public, pgmq;
ALTER FUNCTION public.read_email_batch(text, integer, integer) SET search_path = public, pgmq;

REVOKE EXECUTE ON FUNCTION public.delete_email(text, bigint) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.enqueue_email(text, jsonb) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.read_email_batch(text, integer, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.delete_email(text, bigint) TO service_role;
GRANT EXECUTE ON FUNCTION public.enqueue_email(text, jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.move_to_dlq(text, text, bigint, jsonb) TO service_role;
GRANT EXECUTE ON FUNCTION public.read_email_batch(text, integer, integer) TO service_role;
