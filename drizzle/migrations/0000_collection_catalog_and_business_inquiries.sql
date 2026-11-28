CREATE TABLE public.collection_services (
 slug text PRIMARY KEY, name text NOT NULL, description text NOT NULL DEFAULT '', audience text NOT NULL DEFAULT 'Individuals and employers', status text NOT NULL DEFAULT 'Coming Soon' CHECK (status IN ('Draft','Coming Soon','Request Only','Active','Paused')), service_location text NOT NULL DEFAULT '', booking_method text NOT NULL DEFAULT 'Request Appointment' CHECK (booking_method IN ('Request Appointment','Confirmed Scheduling')), qualification_requirements text NOT NULL DEFAULT '', partner_dependencies text NOT NULL DEFAULT '', readiness_verified boolean NOT NULL DEFAULT false, approval_notes text NOT NULL DEFAULT '', price_cents integer CHECK (price_cents >= 0), duration_minutes integer CHECK (duration_minutes > 0), preparation_instructions text NOT NULL DEFAULT '', availability text NOT NULL DEFAULT '', cta_destination text NOT NULL DEFAULT '/book', updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.collection_services TO authenticated;
GRANT SELECT (slug,name,description,audience,status,service_location,booking_method,price_cents,duration_minutes,preparation_instructions,availability,cta_destination,updated_at) ON public.collection_services TO anon;
GRANT ALL ON public.collection_services TO service_role;
ALTER TABLE public.collection_services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public non-draft catalog" ON public.collection_services FOR SELECT TO anon,authenticated USING (status <> 'Draft');
CREATE POLICY "Admins manage catalog" ON public.collection_services FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE FUNCTION public.validate_collection_readiness() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$ BEGIN
 IF NEW.status IN ('Request Only','Active') AND (NOT NEW.readiness_verified OR length(btrim(NEW.approval_notes)) < 10) THEN RAISE EXCEPTION 'Verify operational readiness and document approval before enabling inquiries or booking'; END IF;
 IF NEW.status = 'Active' AND (length(btrim(NEW.service_location)) = 0 OR length(btrim(NEW.availability)) = 0) THEN RAISE EXCEPTION 'Active services require a confirmed location and availability'; END IF;
 NEW.updated_at := now(); RETURN NEW; END; $$;
CREATE TRIGGER collection_readiness BEFORE INSERT OR UPDATE ON public.collection_services FOR EACH ROW EXECUTE FUNCTION public.validate_collection_readiness();
CREATE TABLE public.business_inquiries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), kind text NOT NULL CHECK (kind IN ('individual','employer','partner','government')), name text NOT NULL, email text NOT NULL, phone text NOT NULL, organization text NOT NULL DEFAULT '', service_slug text, details jsonb NOT NULL DEFAULT '{}'::jsonb, stage text NOT NULL DEFAULT '', deadline date, renewal_date date, admin_notes text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.business_inquiries TO authenticated;
GRANT ALL ON public.business_inquiries TO service_role;
ALTER TABLE public.business_inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage business inquiries" ON public.business_inquiries FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TABLE public.collection_business_profile (
 id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1), legal_name text NOT NULL DEFAULT 'CELLURAE HEALTH', address text NOT NULL DEFAULT '', coverage text NOT NULL DEFAULT '', contact_email text NOT NULL DEFAULT '', contact_phone text NOT NULL DEFAULT '', uei text NOT NULL DEFAULT '', cage_code text NOT NULL DEFAULT '', vendor_registration text NOT NULL DEFAULT '', naics_codes text NOT NULL DEFAULT '', credentials text NOT NULL DEFAULT '', insurance text NOT NULL DEFAULT '', certifications text NOT NULL DEFAULT '', partner_capabilities text NOT NULL DEFAULT '', verified boolean NOT NULL DEFAULT false, updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.collection_business_profile TO authenticated;
GRANT SELECT ON public.collection_business_profile TO anon;
GRANT ALL ON public.collection_business_profile TO service_role;
ALTER TABLE public.collection_business_profile ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Verified public profile" ON public.collection_business_profile FOR SELECT TO anon,authenticated USING (verified);
CREATE POLICY "Admins manage business profile" ON public.collection_business_profile FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));
CREATE TABLE public.collection_admin_audit (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), actor_id uuid, entity text NOT NULL, record_key text NOT NULL, previous_status text, next_status text, created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.collection_admin_audit TO authenticated;
GRANT ALL ON public.collection_admin_audit TO service_role;
ALTER TABLE public.collection_admin_audit ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins read collection audit" ON public.collection_admin_audit FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE FUNCTION public.audit_collection_catalog() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
 INSERT INTO public.collection_admin_audit(actor_id,entity,record_key,previous_status,next_status) VALUES(auth.uid(),'service',NEW.slug,CASE WHEN TG_OP='UPDATE' THEN OLD.status ELSE NULL END,NEW.status); RETURN NEW; END; $$;
CREATE TRIGGER collection_catalog_audit AFTER INSERT OR UPDATE ON public.collection_services FOR EACH ROW EXECUTE FUNCTION public.audit_collection_catalog();
CREATE FUNCTION public.submit_business_inquiry(payload jsonb) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE v_kind text := payload->>'kind'; v_email text := lower(btrim(payload->>'email')); v_id uuid; v_stage text; v_status text; v_details jsonb := coalesce(payload->'details','{}'::jsonb); v_key text;
BEGIN
 IF coalesce(payload->>'website','') <> '' THEN RAISE EXCEPTION 'Submission rejected'; END IF;
 IF v_kind IS NULL OR v_kind NOT IN ('individual','employer','partner','government') THEN RAISE EXCEPTION 'Invalid inquiry type'; END IF;
 IF coalesce(length(btrim(payload->>'name')),0) NOT BETWEEN 1 AND 200 OR coalesce(length(v_email),0) NOT BETWEEN 3 AND 200 OR v_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' OR coalesce(length(btrim(payload->>'phone')),0) NOT BETWEEN 3 AND 50 OR coalesce(length(payload->>'organization'),0)>200 OR pg_column_size(payload)>16000 THEN RAISE EXCEPTION 'Please provide valid contact details'; END IF;
 IF v_kind <> 'individual' AND coalesce(length(btrim(payload->>'organization')),0)=0 THEN RAISE EXCEPTION 'Organization is required'; END IF;
 IF jsonb_typeof(v_details) <> 'object' THEN RAISE EXCEPTION 'Invalid details'; END IF;
 FOR v_key IN SELECT jsonb_object_keys(v_details) LOOP
 IF v_key NOT IN ('industry','service_requested','employees','frequency','location','mobile','start_date','notes','dot_agency','volume','reference','coverage','contract_period','deadline','purpose','preferred_date','audience') OR jsonb_typeof(v_details->v_key) <> 'string' OR length(v_details->>v_key)>3000 THEN RAISE EXCEPTION 'Invalid inquiry details'; END IF; END LOOP;
 IF v_kind='individual' THEN
 SELECT status INTO v_status FROM public.collection_services WHERE slug=payload->>'service_slug';
 IF v_status IS NULL OR v_status NOT IN ('Active','Request Only') THEN RAISE EXCEPTION 'This service is not accepting appointment requests'; END IF;
 END IF;
 PERFORM pg_advisory_xact_lock(hashtextextended(v_email,0));
 IF EXISTS(SELECT 1 FROM public.business_inquiries WHERE email=v_email AND created_at>now()-interval '1 minute') THEN RAISE EXCEPTION 'Please wait a minute before sending another inquiry'; END IF;
 IF (SELECT count(*) FROM public.business_inquiries WHERE email=v_email AND created_at>now()-interval '24 hours')>=10 THEN RAISE EXCEPTION 'Daily inquiry limit reached'; END IF;
 v_stage := CASE v_kind WHEN 'government' THEN 'New Procurement Inquiry' WHEN 'employer' THEN 'New Lead' WHEN 'partner' THEN 'New Partnership Lead' ELSE 'Appointment Requested' END;
 INSERT INTO public.business_inquiries(kind,name,email,phone,organization,service_slug,details,stage,deadline) VALUES(v_kind,btrim(payload->>'name'),v_email,btrim(payload->>'phone'),coalesce(payload->>'organization',''),nullif(payload->>'service_slug',''),v_details,v_stage,CASE WHEN coalesce(v_details->>'deadline','')<>'' THEN (v_details->>'deadline')::date ELSE NULL END) RETURNING id INTO v_id;
 RETURN v_id; END; $$;
REVOKE ALL ON FUNCTION public.submit_business_inquiry(jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.submit_business_inquiry(jsonb) TO anon,authenticated,service_role;
CREATE FUNCTION public.validate_business_inquiry_stage() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN
 IF (NEW.kind='government' AND NEW.stage NOT IN ('New Procurement Inquiry','Qualification Review','Solicitation Documents Received','Bid / No-Bid Decision','Proposal in Preparation','Proposal Submitted','Clarifications / Negotiation','Awarded','Not Awarded','Contract Active','Renewal Opportunity')) OR (NEW.kind='employer' AND NEW.stage NOT IN ('New Lead','Qualified Lead','Discovery Scheduled','Quote Sent','Contract Review','Account Approved','Active Account','Renewal')) OR (NEW.kind='partner' AND NEW.stage NOT IN ('New Partnership Lead','Qualification','Credential Review','Agreement Pending','Active Partner','Inactive')) OR (NEW.kind='individual' AND NEW.stage NOT IN ('New Inquiry','Appointment Requested','Appointment Confirmed','Service Completed','Follow-Up','Closed')) THEN RAISE EXCEPTION 'Invalid pipeline stage'; END IF;
 NEW.updated_at:=now(); RETURN NEW; END; $$;
CREATE TRIGGER business_inquiry_stage BEFORE INSERT OR UPDATE ON public.business_inquiries FOR EACH ROW EXECUTE FUNCTION public.validate_business_inquiry_stage();