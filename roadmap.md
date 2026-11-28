# CELLURAE HEALTH reconstruction

## Global inquiry email routing (Nov 4, 2026)
- [x] Audit all inquiry forms and existing workflow destinations; no GoHighLevel connection found in source.
- [x] Harden saved submissions, source tracking, spam protection and duplicate prevention without replacing existing pipelines; 28 pages / 56 desktop-mobile submissions saved and read back. Removed duplicate legacy insertion and sensitive logging.
- [ ] Add owner notifications and customer acknowledgments after sender verification — blocked by timed-out DNS verification for notify.www.cellurae.com.
- [x] Test all public inquiry forms on desktop/mobile, verify saved records in correct internal pipelines and provide per-form report. Repeat key returned one row; spam rejected. Exact test IDs cleaned up.
- [ ] Verify owner/customer delivery, supported Reply-To and initial-enqueue failure retries — blocked by sender-domain verification; prepared private inquiry templates but no submission send triggers wired.
- [ ] Obtain final preview approval before publication; do not publish automatically.

- [x] Complete source-based existing-site/integration audit and prepare incremental reconstruction plan.
- [x] Owner approved the plan; source audit, preserved-record count checkpoint and public permission checks completed.
- [x] Phase 1 foundation: navigation, homepage, readiness-controlled service catalog and core inquiry capture. Approved uploaded logo installed.
- [x] Phase 2 pages: nine collection/screening pages, employers, laboratory/TPA partnerships and readiness-gated appointment requests. Real employer/partner inquiries submitted and read back; no services activated.
- [x] Phase 3 implementation: industry pages, procurement hub, protected document upload link workflow, admin capability editor, four sales pipelines and deadline/renewal fields.
- [ ] Verify signed-in administration, secure invitation/upload/download and capability export end-to-end — blocked by unavailable owner session; owner must sign in to preview or identify the authorized test account.
- [ ] CRM synchronization and notification/reminder delivery — no GoHighLevel connection verified; connection settings and successful delivery tests required before activation. In-page deadline and renewal indicators are implemented; outbound automation is not activated.
- [ ] Phase 4: activate expanded services only after owner-supplied operational verification.
- [x] Phase 5 pages: secondary educational wellness, preserved resource/detail/checkout routes, future-clinic labeling and safe legacy wellness destinations.
- [x] Replace exact Tree of Life branding — approved uploaded logo installed in navigation, footer, agreement PDFs and browser icon.
- [x] Urgent customer-facing correction (Nov 2026): removed all startup/launch language from public pages; homepage rebuilt around "Professional Testing & Screening. Personalized Service."; nine service cards with images and service-specific CTAs; nav simplified to Home | Services | Employers | Government | Wellness | About | Contact with Book Now | Business Accounts buttons; employer section "Workforce Screening Made Simple" with Open a Business Account / Request Corporate Pricing; added Logistics & Fleet and Government Agencies employer pages and Specialty Collection Services catalog entry; government page retitled with Request a Proposal CTA. Internal readiness statuses remain admin-only.
- [ ] Owner preview and approval of redesigned homepage, service pages and booking workflows — required before any publication.
- [ ] Pre-launch: end-to-end checks, verified business details, owner approval and separately authorized publication.

Operational activation waits on verified qualifications, service availability, business location, partner agreements and approved prices where applicable. CRM automation activation waits on verified connection settings and successful delivery tests.

Verification: 32 new/public routes rendered without runtime errors; mobile/tablet overflow checks passed; nine service-rule tests passed; employer, government and partner inquiries saved in correct initial stages; anonymous private-inquiry/admin-catalog/private-approval/paid-path checks passed; Coming Soon appointment requests rejected server-side. Existing eight products, zero purchase rows and thirteen legacy lead rows retained. No current full backup inventory is accessible to tools; daily database backup/export excludes storage files and must be checked in the owner interface before launch. Existing security results are stale and retain an agreement-upload warning; no clean-security claim or publication made.- [x] Complete website repair (Nov 2026): service-specific preparation checklists for every service (DOT/Non-DOT/DNA/immigration DNA/fingerprinting/breath alcohol/phlebotomy/hair/I-9/background/specialty) in src/data/prepChecklists.ts; service pages rebuilt to the standard structure (photo, short explanation, who it's for, what to bring, how the appointment works, booking CTA, FAQs); /book rebuilt as a 7-step wizard (service, location, date/time, contact, preparation review, confirm, confirmation) with back navigation and a full instructions confirmation screen; homepage/services cards updated to the 10-service list incl. DOT and Non-DOT split; outdated wellness-division logo band replaced with current Screening · Diagnostics · Wellness branding; 6 new checklist tests pass (15 total).
- [ ] Booking wizard's full 7-step path activates automatically when the owner marks a service Active or Request Only in admin; until then /book shows the general appointment request form (verified rendering).

## Production readiness (Nov 2026) — blocked items before publish
- [ ] Calendar integration for real reservations / double-booking prevention (no calendar connected)
- [ ] CRM pipeline (GoHighLevel or other) — inquiries currently stored in the website's own pipeline only
- [ ] Owner/customer confirmation emails — email sending disabled
- [ ] Confirmed collection-site address, per-service prices, credentials, lab/vendor agreements, service activation by owner
