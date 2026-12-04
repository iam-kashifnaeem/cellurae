import type { ServiceStatus } from "@/lib/collectionRules";

export interface PublicCollectionService {
  slug: string; name: string; description: string; audience: string; status: ServiceStatus;
  service_location: string; booking_method: string; price_cents: number | null; duration_minutes: number | null;
  preparation_instructions: string; availability: string; cta_destination: string;
  buffer_minutes?: number;
}

/**
 * Service availability for the static (GoHighLevel AI Studio) build.
 * Replaces the old database catalog. Change `status` here to control each service:
 *   "Active"       → bookable (/book wizard + "Book" buttons)
 *   "Request Only" → visitors can send an appointment request
 *   "Coming Soon"  → page visible, requests disabled
 *   "Draft"        → hidden
 * Only mark a service Active/Request Only once it is operationally approved.
 */
const svc = (slug: string, name: string, status: ServiceStatus, extra: Partial<PublicCollectionService> = {}): PublicCollectionService => ({
  slug, name, status, description: "", audience: "", service_location: "", booking_method: "request",
  price_cents: null, duration_minutes: 30, preparation_instructions: "", availability: "", cta_destination: "", buffer_minutes: 10, ...extra,
});

export const collectionServices: PublicCollectionService[] = [
  svc("drug-testing", "Drug Testing", "Request Only"),
  svc("dot-drug-testing", "DOT Drug Testing", "Request Only"),
  svc("non-dot-drug-testing", "Non-DOT Drug Testing", "Request Only"),
  svc("dna-testing", "DNA Testing", "Request Only"),
  svc("fingerprinting", "Fingerprinting", "Request Only"),
  svc("breath-alcohol-testing", "Breath Alcohol Testing", "Request Only"),
  svc("mobile-collection", "Mobile Collection Services", "Request Only"),
  svc("lab-collection", "Phlebotomy & Laboratory Collections", "Request Only"),
  svc("background-screening", "Background Screening", "Request Only"),
  svc("specialty-collection", "Specialty Collection Services", "Request Only"),
  svc("weight-management-dna-testing", "Weight Management DNA Testing", "Coming Soon"),
];
