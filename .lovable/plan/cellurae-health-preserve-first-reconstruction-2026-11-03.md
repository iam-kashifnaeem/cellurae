# CELLURAE HEALTH — preserve-first reconstruction

## 1. Existing website audit

The current website leads with an institutional healthcare ecosystem and wellness, rather than collection and workforce screening. It has established pages, branding assets, resources, customer accounts, paid-product checkout, lead capture, agreement signing and admin tools. These must remain intact while the new public-facing experience is introduced incrementally.

- **Keep:** existing domain; digital products, files and purchase records; Stripe checkout and fulfillment; customer access; blog/resources; wellness content that meets the new scope; existing lead records; agreements; unsubscribe/email preferences; authentication and admin access.
- **Rework:** homepage, navigation, service descriptions, contact pathways, availability labels and screening-specific appointment requests.
- **Review:** legacy claims about diagnostic testing, results interpretation, hormone/medical services, hypnosis and future clinical services. Preserve records and products; hide or revise unsupported public claims rather than deleting business assets.
- **Source audit limitation:** code confirms systems exist, not that hosted settings, external connections, delivery or service credentials are operational. Live configuration and end-to-end verification are still required.
- **Reference reviewed:** the supplied Coach Eli page describes a five-week business mentorship, training and vendor introductions. It is not proof of CELLURAE qualifications, laboratory accreditation, agreements, equipment, operating address or approved service availability. Do not copy its price, endorsements, certificates or marketing promises into CELLURAE claims.

## 2. Proposed sitemap

**Main navigation:** Home · Services · For Employers · Government & Contracts · Wellness · Resources · About. Primary actions: Book an Appointment and Request a Business Quote. Mobile adds call and directions only when their contact/location details are confirmed.

| Area | Pages |
|---|---|
| Home | `/` — screening-first homepage with six service categories, individual/employer pathways, government and laboratory partnership previews, secondary wellness and branded footer |
| Services | `/services`; `/services/drug-testing`; `/services/dot-drug-testing`; `/services/non-dot-drug-testing`; `/services/dna-testing`; `/services/fingerprinting`; `/services/breath-alcohol-testing`; `/services/mobile-collection`; `/services/lab-collection`; `/services/background-screening` |
| Employers | `/employers`; `/industries/transportation`; `/industries/healthcare-staffing`; `/industries/construction`; `/industries/small-business` |
| Partners | `/partners/laboratories`; `/partners/tpa-networks`; retain `/partnerships` as the general partnership destination |
| Government | `/government` with vendor-information, capability-statement and proposal-request sections |
| Appointments | `/book` — readiness-controlled appointment/request flow; preserve `/booking` for existing wellness consultations and compatibility |
| Wellness | `/wellness`; `/wellness/weight-management`; `/wellness/nutrition-lifestyle`; `/wellness/integrative-wellness` |
| Resources | `/resources`; `/resources/faq`; `/resources/preparation`; existing `/guides/:slug`, `/blog`, `/blog/:id` |
| About and policies | `/about`; `/contact`; `/location`; `/privacy`; `/terms` |

Keep `/ecosystem`, `/impact`, `/vision`, existing wellness URLs, community, agreement, account and checkout routes accessible. Move secondary ecosystem material out of primary positioning without deleting it. Maintain canonical URLs and compatibility links; implement redirects only when destinations and search impact are reviewed. Do not create fictional local locations.

## 3. Integrations to preserve and verify

- Lovable Cloud lead capture and existing admin follow-up.
- Stripe product catalog, checkout sessions, payment webhook, purchase history and time-limited product delivery.
- Customer authentication, protected admin roles and team management.
- Private member documents, signed agreements and token-scoped agreement access.
- Existing email queue, transaction templates, suppressions and unsubscribe handling. Preserve activation settings; test before enabling new notifications.
- No GoHighLevel connection or analytics provider was identified in the source audit. Inspect connected-service configuration before adding or duplicating either. If GoHighLevel exists, extend its existing workflows; otherwise request authorization/connection details before synchronizing records.

## 4. Design, components and page templates

Keep a premium, clinical and welcoming appearance using the specified plum, gold, sage, ivory, charcoal and white palette. Use elegant serif headings and readable sans-serif service copy. Alternate light sections with selective plum bands and restrained gold accents.

- Replace the logo only after the owner uploads the approved Tree of Life artwork; derive header/mobile/footer/favicon and supporting assets from that artwork without redrawing it.
- Reuse existing buttons, forms, SEO helpers, history-aware back navigation, resource cards and page structures where suitable.
- Add a shared site layout, readiness-aware service cards, service detail template, audience-specific industry/partner template, inquiry forms and appointment-request flow.
- Service pages include collection-versus-analysis disclosures, preparation, identification/authorization requirements, availability and unique FAQs.
- Use realistic, section-specific imagery that does not imply advanced onsite testing. Keep faces and subjects visible on mobile, avoid empty image frames, and optimize/lazy-load supporting imagery.
- Maintain resources as editorial supporting materials; do not turn the homepage into a store or change existing checkout destinations.

## 5. Service activation plan

Each service is controlled individually. None becomes active because a page was created.

| Status | Public behavior |
|---|---|
| Draft | Hidden from public pages and booking |
| Coming Soon | Informational only; no booking or operational claims |
| Request Only | Inquiry allowed, clearly subject to availability and verification; no confirmed appointment |
| Active | Bookable only with authorized readiness and confirmed availability |
| Paused | Temporarily unavailable; excluded from booking |

Start unverified screening services as **Coming Soon**. General employer, laboratory and procurement interest may be submitted without promising service delivery. Request Only and Active require owner approval supported by the relevant qualifications, partner arrangements and procedures. Do not invent appointment slots, prices, duration, coverage, address or hours.

Activation review is specific to DOT collector qualifications; BAT/STT proficiency/equipment/calibration; DNA chain-of-custody and receiving-lab requirements; Live Scan approvals/access; Washington phlebotomy requirements; background-screening consent/vendor responsibilities; and I-9/E-Verify authorization boundaries.

## 6. Security and compliance dependencies

- Preserve private paid-product storage and restricted file-path access. Obtain current security results and reproduce any paid-file finding before deciding on a fix; source review alone does not prove an unauthenticated download vulnerability.
- Verify payment webhook configuration, product eligibility and allowed checkout return destinations without disrupting purchases.
- Restrict service activation, vendor profile, lead stages and documents to authorized administrators; enforce permissions beyond the visible admin interface.
- Public forms collect only necessary contact/scheduling/business information, with server-side validation, spam/rate protections and clear consent/success/failure messages.
- No SSNs, medical histories, identification documents or test results in ordinary forms or email/SMS. Procurement attachments use private access-controlled storage with file/size validation.
- Review privacy policy, terms, retention and applicable Washington, consumer-reporting, DOT and HIPAA obligations. Do not claim HIPAA compliance or legal approval without appropriate verification.
- Verify business location, service areas, contact information, credentials and partner relationships before publishing corresponding claims. Government profile fields stay unpublished until verified; never fabricate UEI, CAGE, NAICS, registrations, certifications, insurance or awards.
- Owner approval is required before launch. This plan does not authorize publication.

## 7. Technical details — additive data and workflows

Preserve existing `digital_products`, `digital_product_purchases`, `consultation_leads`, user roles, email queues, storage and payment functions. Review live schema and policies before migrations; take a recoverable backup/export using available platform facilities before changes. No destructive schema replacement.

Proposed additions, only where existing systems do not already cover the need:

1. **Service catalog:** name, description, audience, status, location, booking method, qualifications, partner dependencies, approved price/duration, preparation, availability and CTA. Protect approval fields; record activation changes. Public reads must exclude Draft and nonpublic qualification details.
2. **Verified locations and business profile:** confirmed address/coverage/contact and verified vendor credentials; admin capability-statement editor and request/delivery workflow. Omit unknown fields from public output.
3. **Typed inquiries:** individual, employer, laboratory/TPA and procurement records linked to existing lead/contact handling, with required audience-specific fields. Procurement includes reference, volume, coverage, term, deadline and private attachments.
4. **Appointments:** requests and confirmations only when no existing scheduler covers them. Recheck service status and slot availability on submission; coordination-required services remain requests until confirmed.
5. **Sales workflows:** preserve external CRM if available; otherwise extend existing admin lead handling with individual, employer, lab/TPA and the brief's eleven procurement stages. Add proposal/renewal reminders and retryable outbound events where needed; test before activation.
6. **Audit and retention:** protect administrative change history and define approved retention/document deletion behavior without deleting historic customer purchases.

Use additive migrations with explicit grants and access policies, server-side handlers for protected operations, and reusable React page templates. Add concrete tests for every service-status/permission rule and availability check; run existing relevant tests and real end-to-end flows.

## 8. Implementation phases and acceptance

**Phase 1 — Foundation:** inventory and recoverable preservation checkpoint; approved branding; navigation/homepage; admin-managed service catalog; core inquiry capture. All unverified services stay informational.

**Phase 2 — Revenue pages:** unique screening/collection pages, employer page and quote form, laboratory partnerships and `/book`. Validate individual and employer submissions through to admin readback and, if connected, CRM delivery.

**Phase 3 — Contract acquisition:** audience-specific industry/TPA pages; government hub; secure procurement form/documents; verified capability-statement editor; sales stages and tested deadline/renewal reminders.

**Phase 4 — Expanded service activation:** activate DNA, fingerprinting, alcohol, phlebotomy and other services separately only after their requirements are verified. Until then retain informational pages, not false bookable offerings.

**Phase 5 — Wellness and future clinic:** refresh secondary non-clinical wellness, retain digital-product URLs/access and relevant resources, and label future clinical capabilities accurately.

**Pre-launch acceptance:** verify every CTA, mobile navigation, service gating, appointment confirmations, audience-specific forms, admin permissions, secure document access, CRM routing and enabled acknowledgments; regression-check paid checkout/access and historical records; check desktop/tablet/mobile imagery, contrast and accessibility; review metadata/redirects and confirmed contact details. Present the finished preview for final owner approval, then publish only when requested.

### Inputs still needed before activation or launch

- Approved Tree of Life logo upload, as selected by the owner.
- Evidence of CELLURAE's actual operational service readiness, confirmed site/coverage/hours, qualifications and partner agreements. The training reference does not supply these.
- Verified government vendor information, approved prices/availability where applicable, and any existing CRM connection needed for live synchronization.

Work can proceed on the informational foundation after plan approval without inventing these facts.