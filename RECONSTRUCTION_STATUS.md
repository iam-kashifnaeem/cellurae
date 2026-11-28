# Reconstruction status

## Preserved systems
Existing Stripe checkout/fulfillment functions, product records/files, customer accounts, purchase history, agreements, email suppression/unsubscribe handling and lead records were not deleted or replaced. All collection changes are additive. Record-count checkpoint: eight digital products, zero purchase rows and thirteen legacy consultation leads, unchanged after implementation.

## New flows
- Public catalog uses explicit readiness statuses and rejects unapproved appointment requests server-side.
- Employer, partner and procurement forms save typed business inquiries into their initial sales stages.
- Collection Operations is admin-only; admin service data comes from an authorized RPC so internal approval information is not public.
- Procurement document requests are issued by administrators; private PDF uploads require an unexpired seven-day token. Files are limited to 5 MB and five documents per request; downloads require admin authorization and use five-minute signed URLs.
- Capability statement profile is unpublished until marked verified; export contains only populated verified profile fields and Active services.
- CRM event is currently a non-PII browser conversion signal only, not a connected analytics reporting destination. No external CRM synchronization or new outbound reminders were activated.

## Checks completed
32 routes render, nine readiness/pipeline tests pass, no browser runtime errors in route checks, mobile/tablet have no horizontal overflow. Employer, laboratory-partner and government inquiry submissions saved and were read back through privileged queries. Signed-out callers cannot read business inquiries, invoke the admin catalog RPC, read private approval notes or retrieve paid-product file paths. Coming Soon requests are rejected.

## Checks awaiting inputs
Owner authentication could not be minted automatically: multiple auth users exist and none match the requesting owner. Signed-in admin edits, document invitation/upload/download, capability export and existing paid checkout delivery still require authenticated end-to-end verification. Public submission tests do not establish those flows.

Approved owner-uploaded Tree of Life logo installed in navigation, footer, agreement PDFs and favicon. Operational activation, actual address/coverage/hours/prices, partner verification, legal review, live CRM settings, outbound acknowledgment/reminder testing and final publication approval remain owner-dependent. New pages are not permission to operate a service.

## Recovery and security limitations
Code changes are preserved through the managed project history. No full database export or verified backup timestamp was obtained: those require the owner-facing Cloud backup/export controls. Daily database snapshots and database exports do not include storage files. Existing storage was untouched. The available security scan is stale and contains an agreement-upload policy warning; no current clean-security assertion is made.