ALTER TABLE public.collection_services
  ADD COLUMN IF NOT EXISTS buffer_minutes integer NOT NULL DEFAULT 10,
  ADD COLUMN IF NOT EXISTS daily_capacity integer NOT NULL DEFAULT 20;
GRANT SELECT (buffer_minutes, daily_capacity) ON public.collection_services TO anon, authenticated;
GRANT ALL ON public.collection_services TO service_role;

CREATE OR REPLACE FUNCTION public.validate_inquiry_hours()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
DECLARE d date; t time;
BEGIN
  IF NEW.kind = 'individual' THEN
    IF coalesce(NEW.details->>'preferred_date','') <> '' THEN
      d := (NEW.details->>'preferred_date')::date;
      IF extract(dow FROM d) = 0 THEN RAISE EXCEPTION 'We are closed on Sundays. Please choose Monday to Saturday.'; END IF;
    END IF;
    IF coalesce(NEW.details->>'preferred_time','') <> '' THEN
      t := (NEW.details->>'preferred_time')::time;
      IF t < time '08:00' OR t >= time '20:00' THEN RAISE EXCEPTION 'Please choose a time between 8:00 AM and 8:00 PM Pacific.'; END IF;
    END IF;
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS business_inquiries_hours ON public.business_inquiries;
CREATE TRIGGER business_inquiries_hours BEFORE INSERT ON public.business_inquiries
  FOR EACH ROW EXECUTE FUNCTION public.validate_inquiry_hours();