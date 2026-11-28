REVOKE SELECT ON public.collection_services FROM PUBLIC, anon, authenticated;
REVOKE SELECT (qualification_requirements,partner_dependencies,readiness_verified,approval_notes) ON public.collection_services FROM PUBLIC, anon, authenticated;
GRANT SELECT (slug,name,description,audience,status,service_location,booking_method,price_cents,duration_minutes,preparation_instructions,availability,cta_destination,updated_at) ON public.collection_services TO anon,authenticated;
GRANT ALL ON public.collection_services TO service_role;