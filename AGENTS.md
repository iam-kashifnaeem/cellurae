# Project architecture

- Keep screening service availability in the protected collection_services catalog; public pages and inquiry submission must use its readiness state so a page never activates an offering.
- Use collectionContent for editorial service/audience templates and collectionRules for testable readiness/pipeline rules; operational facts remain database-managed so copy cannot override approval.
- Add new collection-business inquiries and vendor profiles alongside legacy lead/product/payment systems, never replacing them, to preserve existing customer records and checkout behavior.
- Enforce collection administration with public.user_roles/has_role policies and public inquiry validation with submit_business_inquiry; visible admin controls are not authorization.
- Use SiteLayout and existing design-system controls for new public pages; all feature colors reference global semantic tokens so visual updates stay consistent.
- Keep paid digital-product delivery, purchases, account routes, agreement workflows and legacy resource URLs unchanged during the reconstruction; legacy wellness source can remain archived while public routes use accurate educational templates.
- Procurement files use a private bucket and expiring team-issued tokens validated by the procurement-documents function; no anonymous storage policies or public document download routes are permitted.
- Public inquiry forms use the server-side submit-website-inquiry endpoint and atomic save_website_inquiry wrapper with stable submission keys; preserve existing lead tables and business RPC pipelines while preventing duplicate inserts and recording origin paths.

- Rule: src/data/serviceCatalog.ts is the single source for service categories, service IDs, CTA/GoHighLevel booking links and the AI guide; regenerate supabase/functions/_shared/serviceCatalog.json with scripts/export-service-catalog.ts after edits so the guide stays in sync.
