ALTER TABLE public.business_inquiries ADD COLUMN IF NOT EXISTS submission_key uuid, ADD COLUMN IF NOT EXISTS source_path text;
ALTER TABLE public.consultation_leads ADD COLUMN IF NOT EXISTS submission_key uuid, ADD COLUMN IF NOT EXISTS source_path text;
CREATE UNIQUE INDEX IF NOT EXISTS business_inquiries_submission_key ON public.business_inquiries(submission_key) WHERE submission_key IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS consultation_leads_submission_key ON public.consultation_leads(submission_key) WHERE submission_key IS NOT NULL;
CREATE OR REPLACE FUNCTION public.save_website_inquiry(payload jsonb) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE v_id uuid; v_key uuid := (payload->>'submission_key')::uuid; v_kind text := payload->>'kind'; v_email text := lower(btrim(payload->>'email')); v_details jsonb := coalesce(payload->'details','{}'); v_clean jsonb;
BEGIN
IF v_key IS NULL OR coalesce(payload->>'website','') <> '' THEN RAISE EXCEPTION 'Submission rejected'; END IF;
IF coalesce(length(btrim(payload->>'name')),0) NOT BETWEEN 1 AND 200 OR coalesce(length(v_email),0) NOT BETWEEN 3 AND 200 OR v_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR coalesce(length(btrim(payload->>'phone')),0) NOT BETWEEN 3 AND 50 OR pg_column_size(payload)>16000 OR coalesce(payload->>'source_path','') !~ '^/[^?#]*$' OR length(payload->>'source_path')>500 THEN RAISE EXCEPTION 'Please provide valid contact details'; END IF;
PERFORM pg_advisory_xact_lock(hashtextextended(v_email,0));
IF v_kind='lead' THEN
SELECT id INTO v_id FROM public.consultation_leads WHERE submission_key=v_key AND email=v_email;
IF v_id IS NOT NULL THEN RETURN v_id; END IF;
IF coalesce(length(btrim(payload->>'goal')),0) NOT BETWEEN 1 AND 5000 OR length(coalesce(payload->>'source',''))>100 THEN RAISE EXCEPTION 'Invalid inquiry'; END IF;
IF EXISTS(SELECT 1 FROM public.consultation_leads WHERE lower(email)=v_email AND created_at>now()-interval '1 minute') THEN RAISE EXCEPTION 'Please wait a minute before sending another inquiry'; END IF;
IF (SELECT count(*) FROM public.consultation_leads WHERE lower(email)=v_email AND created_at>now()-interval '24 hours')>=10 THEN RAISE EXCEPTION 'Daily inquiry limit reached'; END IF;
INSERT INTO public.consultation_leads(name,email,phone,goal,source,interest_type,submission_key,source_path) VALUES(btrim(payload->>'name'),v_email,btrim(payload->>'phone'),btrim(payload->>'goal'),payload->>'source',(payload->>'interest_type')::public.interest_type,v_key,payload->>'source_path') RETURNING id INTO v_id;
ELSIF v_kind IN ('individual','employer','partner','government') THEN
SELECT id INTO v_id FROM public.business_inquiries WHERE submission_key=v_key AND email=v_email;
IF v_id IS NOT NULL THEN RETURN v_id; END IF;
IF jsonb_typeof(v_details)<>'object' THEN RAISE EXCEPTION 'Invalid inquiry details'; END IF;
-- Unassigned appointment inquiries remain inquiries, never confirmed bookings.
IF v_kind='individual' AND coalesce(payload->>'service_slug','')='' THEN
IF EXISTS(SELECT 1 FROM public.business_inquiries WHERE email=v_email AND created_at>now()-interval '1 minute') THEN RAISE EXCEPTION 'Please wait a minute before sending another inquiry'; END IF;
IF (SELECT count(*) FROM public.business_inquiries WHERE email=v_email AND created_at>now()-interval '24 hours')>=10 THEN RAISE EXCEPTION 'Daily inquiry limit reached'; END IF;
IF EXISTS(SELECT 1 FROM jsonb_each(v_details) d WHERE d.key NOT IN ('service_requested','location','preferred_date','notes') OR jsonb_typeof(d.value)<>'string' OR length(d.value #>> '{}')>3000) THEN RAISE EXCEPTION 'Invalid inquiry details'; END IF;
INSERT INTO public.business_inquiries(kind,name,email,phone,organization,details,stage,submission_key,source_path) VALUES(v_kind,btrim(payload->>'name'),v_email,btrim(payload->>'phone'),'',v_details,'New Inquiry',v_key,payload->>'source_path') RETURNING id INTO v_id;
ELSE
-- Existing RPC retains authorization, readiness and pipeline rules.
v_clean := payload - 'submission_key' - 'source_path';
v_clean := jsonb_set(v_clean,'{details}',v_details - 'preferred_time');
v_id := public.submit_business_inquiry(v_clean);
UPDATE public.business_inquiries SET submission_key=v_key,source_path=payload->>'source_path' WHERE id=v_id;
END IF;
ELSE RAISE EXCEPTION 'Invalid inquiry type'; END IF;
RETURN v_id;
END; $$;
REVOKE ALL ON FUNCTION public.save_website_inquiry(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.save_website_inquiry(jsonb) TO service_role;