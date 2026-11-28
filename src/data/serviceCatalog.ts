/**
 * Central CELLURAE HEALTH service catalog — single source for category landing pages,
 * navigation, CTA destinations, the AI service guide and the GoHighLevel handover.
 * Operational activation stays in the protected collection_services table (admin dashboard);
 * this file never makes a service bookable on its own.
 */
import urineImage from "@/assets/urine-drug-collection.jpg";
import hairImage from "@/assets/hair-drug-collection.jpg";
import breathImage from "@/assets/breath-alcohol-testing.jpg";
import phlebotomyImage from "@/assets/lab-phlebotomy.jpg";
import labSuppliesImage from "@/assets/lab-specimen-collection.jpg";
import mobileImage from "@/assets/mobile-collection-service.jpg";
import corporateImage from "@/assets/corporate-workforce-screening.jpg";
import swabImage from "@/assets/dna-cheek-swab.jpg";
import dnaKitImage from "@/assets/dna-testing-real.jpg";
import scannerImage from "@/assets/livescan-fingerprint-scanner.jpg";
import inkImage from "@/assets/fingerprinting-service.jpg";
import backgroundImage from "@/assets/background-screening-service.jpg";
import i9Image from "@/assets/i9-employment-documents.jpg";
import genderImage from "@/assets/gender-reveal-collection.jpg";
import paramedicalImage from "@/assets/paramedical-insurance-exam.jpg";
import labModernImage from "@/assets/lab-professional-modern.jpg";
import coachingImage from "@/assets/wellness-coaching-session.jpg";

export type AppointmentType = "In-office" | "Mobile" | "In-office or mobile" | "Inquiry";

export interface CatalogService {
  /** Stable ID used for CTA tracking and GoHighLevel calendar mapping. */
  id: string;
  name: string;
  summary: string;
  image: string;
  alt: string;
  /** Activation slug in collection_services that governs bookability. */
  activationSlug: string;
  /** Authoritative detail page. */
  pageUrl: string;
  appointmentType: AppointmentType;
  /** Filled in by the business when confirmed; null = not published. */
  durationMinutes: number | null;
  price: string | null;
  paymentRequired: boolean | null;
  /** Assign a GoHighLevel calendar or booking link here; empty = on-site request form. */
  ghlBookingUrl: string;
  /** Search phrases the AI guide should recognize. */
  keywords: string[];
  regulated?: "DOT" | "Non-DOT" | "Legal" | "Non-legal";
}

export interface ServiceCategory {
  id: string;
  name: string;
  path: string;
  headline: string;
  intro: string;
  image: string;
  alt: string;
  primaryCta: { id: string; label: string };
  secondaryCta?: { id: string; label: string; to: string };
  services: CatalogService[];
  related?: { label: string; to: string }[];
  note?: string;
}

const svc = (s: Omit<CatalogService, "durationMinutes" | "price" | "paymentRequired" | "ghlBookingUrl"> & Partial<CatalogService>): CatalogService => ({ durationMinutes: null, price: null, paymentRequired: null, ghlBookingUrl: "", ...s });

export const serviceCategories: ServiceCategory[] = [
  {
    id: "drug-alcohol", name: "Drug & Alcohol Testing", path: "/services/drug-alcohol-testing",
    headline: "Drug & Alcohol Testing", intro: "DOT and non-DOT specimen collection, hair testing and breath alcohol testing for individuals and employers. Laboratory analysis is completed by independent authorized laboratories.",
    image: urineImage, alt: "Sealed urine specimen cup with temperature strip beside a custody form",
    primaryCta: { id: "cta-book-drug-testing", label: "Schedule Your Test" },
    secondaryCta: { id: "cta-drug-business-account", label: "Open a Business Account", to: "/employers#inquiry" },
    note: "DOT tests follow federal rules (49 CFR Part 40) for safety-sensitive employees. A non-DOT test cannot replace a required DOT test.",
    services: [
      svc({ id: "dot-drug-test", name: "DOT Drug Testing", regulated: "DOT", summary: "Federally regulated urine collection for safety-sensitive employees.", image: urineImage, alt: "Urine specimen cup and federal custody form", activationSlug: "dot-drug-testing", pageUrl: "/services/dot-drug-testing", appointmentType: "In-office or mobile", keywords: ["dot", "dot drug test", "cdl", "trucking", "fmcsa"] }),
      svc({ id: "non-dot-drug-test", name: "Non-DOT Drug Testing", regulated: "Non-DOT", summary: "Urine collection that follows your employer's own testing policy.", image: urineImage, alt: "Urine specimen collection cup on a clean counter", activationSlug: "non-dot-drug-testing", pageUrl: "/services/non-dot-drug-testing", appointmentType: "In-office or mobile", keywords: ["drug test", "urine test", "workplace drug test"] }),
      svc({ id: "pre-employment-drug-screen", name: "Pre-Employment Drug Screening", summary: "Collection for new hires — DOT or non-DOT, as your employer requires.", image: urineImage, alt: "Urine collection supplies for a pre-employment test", activationSlug: "drug-testing", pageUrl: "/services/drug-testing", appointmentType: "In-office or mobile", keywords: ["pre-employment", "new hire drug test"] }),
      svc({ id: "random-drug-screen", name: "Random Drug Screening", summary: "Collections for employer random testing programs.", image: urineImage, alt: "Specimen cup prepared for a random collection", activationSlug: "drug-testing", pageUrl: "/services/drug-testing", appointmentType: "In-office or mobile", keywords: ["random testing"] }),
      svc({ id: "post-accident-screen", name: "Post-Accident Screening", summary: "Timely collection after a workplace or vehicle incident.", image: urineImage, alt: "Specimen collection supplies ready for post-accident testing", activationSlug: "drug-testing", pageUrl: "/services/drug-testing", appointmentType: "In-office or mobile", keywords: ["post-accident", "after accident"] }),
      svc({ id: "reasonable-suspicion-screen", name: "Reasonable Suspicion Screening", summary: "Collection when a trained supervisor documents reasonable suspicion.", image: urineImage, alt: "Documented specimen collection materials", activationSlug: "drug-testing", pageUrl: "/services/drug-testing", appointmentType: "In-office or mobile", keywords: ["reasonable suspicion", "reasonable cause"] }),
      svc({ id: "return-to-duty-collection", name: "Return-to-Duty & Follow-Up", summary: "Collections required before and after returning to safety-sensitive work.", image: urineImage, alt: "Collection cup and custody form for follow-up testing", activationSlug: "dot-drug-testing", pageUrl: "/services/dot-drug-testing", appointmentType: "In-office", keywords: ["return to duty", "follow-up testing", "sap"] }),
      svc({ id: "hair-drug-test", name: "Hair Drug Testing", summary: "A small hair sample collected with a sealed kit for laboratory testing.", image: hairImage, alt: "Hair collection kit with foil packet, scissors and specimen envelope", activationSlug: "specialty-collection", pageUrl: "/services/drug-alcohol-testing#hair-drug-test", appointmentType: "In-office", keywords: ["hair test", "hair follicle"] }),
      svc({ id: "breath-alcohol-test", name: "Breath Alcohol Testing", summary: "Breath testing with approved equipment for DOT and non-DOT programs.", image: breathImage, alt: "Breath alcohol testing device", activationSlug: "breath-alcohol-testing", pageUrl: "/services/breath-alcohol-testing", appointmentType: "In-office or mobile", keywords: ["breathalyzer", "alcohol test", "bat"] }),
    ],
  },
  {
    id: "lab-mobile", name: "Lab & Mobile Services", path: "/services/lab-mobile-services",
    headline: "Lab & Mobile Services", intro: "Blood draws, specimen collection and laboratory kit collections — at our location or yours. Your specimens go to the laboratory named on your order, and results come from that laboratory or your ordering provider.",
    image: phlebotomyImage, alt: "Collection professional performing a blood draw",
    primaryCta: { id: "cta-book-lab", label: "Book Lab Appointment" },
    secondaryCta: { id: "cta-request-mobile", label: "Request Mobile Services", to: "/book?service=mobile-collection" },
    note: "Bring your lab order, photo ID and any kit you were sent. We do not analyze specimens on-site.",
    services: [
      svc({ id: "phlebotomy-blood-draw", name: "Phlebotomy & Blood Draws", summary: "A professional blood draw using the tubes your lab order requires.", image: phlebotomyImage, alt: "Blood draw by a collection professional", activationSlug: "lab-collection", pageUrl: "/services/lab-collection", appointmentType: "In-office or mobile", keywords: ["blood draw", "phlebotomy", "blood work", "labs"] }),
      svc({ id: "lab-specimen-collection", name: "Laboratory Specimen Collection", summary: "Collection of ordered specimens, labeled and packaged for your laboratory.", image: labSuppliesImage, alt: "Organized specimen collection supplies", activationSlug: "lab-collection", pageUrl: "/services/lab-collection", appointmentType: "In-office", keywords: ["specimen collection", "lab test"] }),
      svc({ id: "lab-kit-collection", name: "Laboratory Kit Collections", summary: "Help completing a collection kit sent to you by a laboratory.", image: labModernImage, alt: "Laboratory collection kit prepared on a counter", activationSlug: "specialty-collection", pageUrl: "/services/specialty-testing#lab-kit-collection", appointmentType: "In-office", keywords: ["lab kit", "test kit", "shipping kit"] }),
      svc({ id: "mobile-phlebotomy", name: "Mobile Phlebotomy", summary: "A blood draw at your home or office within our service area.", image: mobileImage, alt: "Mobile collection kit prepared for a visit", activationSlug: "mobile-collection", pageUrl: "/services/mobile-collection", appointmentType: "Mobile", keywords: ["mobile lab", "mobile blood draw", "home blood draw"] }),
      svc({ id: "mobile-workplace-screening", name: "Mobile Workplace Screening", summary: "Our collectors come to your worksite for group or scheduled screening.", image: corporateImage, alt: "Workforce screening at an employer site", activationSlug: "mobile-collection", pageUrl: "/services/mobile-collection", appointmentType: "Mobile", keywords: ["onsite testing", "workplace screening"] }),
      svc({ id: "onsite-employer-collection", name: "On-Site Employer Collections", summary: "Recurring on-site collection days for employers.", image: corporateImage, alt: "Employer team coordinating on-site collections", activationSlug: "mobile-collection", pageUrl: "/services/mobile-collection", appointmentType: "Mobile", keywords: ["on-site", "employer collection"] }),
    ],
  },
  {
    id: "dna", name: "DNA Testing", path: "/services/dna-testing",
    headline: "DNA Testing", intro: "Cheek-swab DNA collection for paternity, family relationship and immigration cases. Testing is completed by qualified laboratory partners.",
    image: swabImage, alt: "Collector holding a cheek swab beside DNA sample envelopes",
    primaryCta: { id: "cta-book-dna", label: "Schedule DNA Testing" },
    note: "Legal tests use verified ID and a documented chain of custody so results can be used by courts or agencies. Non-legal tests are for personal knowledge only.",
    related: [{ label: "Weight Management DNA Testing", to: "/services/weight-management-dna-testing" }, { label: "Health & Wellness DNA Testing", to: "/services/specialty-testing#wellness-dna" }],
    services: [
      svc({ id: "legal-paternity-dna", name: "Legal Paternity DNA Test", regulated: "Legal", summary: "Chain-of-custody collection for court, child support or legal records.", image: swabImage, alt: "Cheek swab and sealed DNA envelopes", activationSlug: "dna-testing", pageUrl: "/services/dna-testing#legal-paternity-dna", appointmentType: "In-office", keywords: ["legal paternity", "court dna", "child support"] }),
      svc({ id: "non-legal-paternity-dna", name: "Non-Legal Paternity DNA Test", regulated: "Non-legal", summary: "Private paternity testing for personal peace of mind.", image: dnaKitImage, alt: "DNA collection kit being prepared", activationSlug: "dna-testing", pageUrl: "/services/dna-testing#non-legal-paternity-dna", appointmentType: "In-office", keywords: ["paternity test", "peace of mind dna"] }),
      svc({ id: "relationship-dna", name: "Relationship DNA Test", summary: "Testing for grandparents, aunts, uncles and other relatives.", image: swabImage, alt: "Cheek swab kit for relationship testing", activationSlug: "dna-testing", pageUrl: "/services/dna-testing#relationship-dna", appointmentType: "In-office", keywords: ["grandparent dna", "relationship test"] }),
      svc({ id: "maternity-dna", name: "Maternity DNA Test", summary: "Confirms a biological mother–child relationship.", image: dnaKitImage, alt: "DNA kit prepared for maternity testing", activationSlug: "dna-testing", pageUrl: "/services/dna-testing#maternity-dna", appointmentType: "In-office", keywords: ["maternity test"] }),
      svc({ id: "sibling-dna", name: "Sibling DNA Test", summary: "Shows whether siblings share one or both biological parents.", image: swabImage, alt: "Cheek swabs for sibling testing", activationSlug: "dna-testing", pageUrl: "/services/dna-testing#sibling-dna", appointmentType: "In-office", keywords: ["sibling test", "brother sister dna"] }),
      svc({ id: "immigration-dna", name: "Immigration DNA Test", regulated: "Legal", summary: "Collection following AABB-accredited laboratory and embassy or USCIS instructions.", image: swabImage, alt: "Sealed DNA sample envelopes for an immigration case", activationSlug: "dna-testing", pageUrl: "/services/dna-testing#immigration-dna", appointmentType: "In-office", keywords: ["immigration dna", "uscis dna", "embassy dna"] }),
    ],
  },
  {
    id: "fingerprinting", name: "Fingerprinting & Background Screening", path: "/services/fingerprinting-background-screening",
    headline: "Fingerprinting & Background Screening", intro: "Digital Live Scan, ink fingerprint cards, employment background screening and I-9 support for job seekers, licensing applicants and employers.",
    image: scannerImage, alt: "Finger placed on an electronic Live Scan fingerprint scanner",
    primaryCta: { id: "cta-book-fingerprinting", label: "Book Fingerprinting" },
    secondaryCta: { id: "cta-employer-screening", label: "Request Employer Screening", to: "/employers#inquiry" },
    note: "Live Scan sends prints electronically. Ink cards are printed on paper and mailed by you or your agency. Check which one your agency asks for.",
    services: [
      svc({ id: "livescan-fingerprinting", name: "Live Scan Fingerprinting", summary: "Digital prints captured on an electronic scanner and submitted electronically where approved.", image: scannerImage, alt: "Electronic fingerprint scanner", activationSlug: "fingerprinting", pageUrl: "/services/fingerprinting", appointmentType: "In-office", keywords: ["live scan", "digital fingerprints", "electronic fingerprinting"] }),
      svc({ id: "ink-fingerprinting", name: "Ink Fingerprinting", summary: "Fingerprints rolled onto the FD-258 or agency card you bring.", image: inkImage, alt: "Fingerprints being rolled onto a paper fingerprint card", activationSlug: "fingerprinting", pageUrl: "/services/fingerprinting", appointmentType: "In-office", keywords: ["ink card", "fd-258", "fingerprint card", "nursing license fingerprints"] }),
      svc({ id: "employment-background-screening", name: "Employment Background Screening", summary: "Background screening coordination for employers, with candidate consent.", image: backgroundImage, alt: "Screening documents organized on a desk", activationSlug: "background-screening", pageUrl: "/services/background-screening", appointmentType: "Inquiry", keywords: ["background check", "background screening"] }),
      svc({ id: "i9-verification-support", name: "I-9 Verification Support", summary: "Help for employers completing Form I-9 document review with new hires.", image: i9Image, alt: "Employment eligibility form with passport and ID card", activationSlug: "background-screening", pageUrl: "/services/background-screening", appointmentType: "In-office or mobile", keywords: ["i-9", "i9", "employment eligibility"] }),
    ],
  },
  {
    id: "specialty", name: "Specialty Testing", path: "/services/specialty-testing",
    headline: "Specialty Testing", intro: "Early gender reveal testing, paramedical insurance services, wellness DNA testing and specialty laboratory kit collections — completed with laboratory partners.",
    image: genderImage, alt: "Collector preparing an early gender reveal collection kit for an expectant mother",
    primaryCta: { id: "cta-book-specialty", label: "Schedule Specialty Collection" },
    services: [
      svc({ id: "gender-reveal-test", name: "Early Gender Reveal Testing", summary: "A small blood sample collected and sent to a laboratory partner that reports baby's gender.", image: genderImage, alt: "Expectant mother at a gender reveal collection appointment", activationSlug: "specialty-collection", pageUrl: "/services/specialty-testing#gender-reveal-test", appointmentType: "In-office", keywords: ["gender reveal", "baby gender", "boy or girl"] }),
      svc({ id: "paramedical-insurance", name: "Paramedical Insurance Services", summary: "Specimen collection and measurements requested for a life insurance application.", image: paramedicalImage, alt: "Examiner taking a blood pressure reading at a client's home", activationSlug: "specialty-collection", pageUrl: "/services/specialty-testing#paramedical-insurance", appointmentType: "In-office or mobile", keywords: ["insurance exam", "paramedical", "life insurance labs"] }),
      svc({ id: "wellness-dna", name: "Health & Wellness DNA Testing", summary: "Educational genetic wellness insights through approved laboratory-partner tests.", image: dnaKitImage, alt: "Wellness DNA collection kit", activationSlug: "weight-management-dna-testing", pageUrl: "/services/weight-management-dna-testing", appointmentType: "In-office", keywords: ["genetic wellness", "wellness dna", "health dna"] }),
      svc({ id: "lab-kit-collection-specialty", name: "Specialized Laboratory Kit Collections", summary: "Assistance with approved laboratory-partner kits and specialty specimens.", image: labModernImage, alt: "Specialty laboratory kit on a counter", activationSlug: "specialty-collection", pageUrl: "/services/specialty-testing#lab-kit-collection", appointmentType: "In-office", keywords: ["specialty kit", "specialty specimen"] }),
    ],
  },
  {
    id: "wellness", name: "Weight Management & Wellness", path: "/wellness",
    headline: "Understand Your Body. Transform Your Wellness.", intro: "Explore a personalized approach to weight management through genetic wellness insights, nutrition education and sustainable lifestyle support.",
    image: coachingImage, alt: "Wellness coaching conversation in a bright room",
    primaryCta: { id: "cta-book-weight-dna", label: "Book Weight Management DNA Test" },
    services: [
      svc({ id: "weight-management-dna", name: "Weight Management DNA Testing", summary: "Laboratory-partner genetic testing on selected nutrition, metabolism and weight traits.", image: dnaKitImage, alt: "Wellness DNA collection kit", activationSlug: "weight-management-dna-testing", pageUrl: "/services/weight-management-dna-testing", appointmentType: "In-office", keywords: ["weight loss dna", "weight-loss dna", "metabolism dna", "weight management"] }),
      svc({ id: "weight-loss-support", name: "Weight Loss Support", summary: "Lifestyle education, healthy habits and sustainable goals.", image: coachingImage, alt: "Wellness coaching session", activationSlug: "weight-management-dna-testing", pageUrl: "/wellness/weight-management", appointmentType: "Inquiry", keywords: ["weight loss", "lose weight"] }),
      svc({ id: "healthy-weight-gain", name: "Healthy Weight Gain Support", summary: "Education on reaching and keeping a healthy weight.", image: coachingImage, alt: "Wellness coaching session", activationSlug: "weight-management-dna-testing", pageUrl: "/wellness/weight-management#weight-gain", appointmentType: "Inquiry", keywords: ["weight gain", "gain weight"] }),
      svc({ id: "weight-maintenance", name: "Weight Maintenance", summary: "Long-term habits and accountability.", image: coachingImage, alt: "Wellness coaching session", activationSlug: "weight-management-dna-testing", pageUrl: "/wellness/weight-management#maintenance", appointmentType: "Inquiry", keywords: ["maintain weight"] }),
      svc({ id: "nutrition-lifestyle-education", name: "Nutrition & Lifestyle Education", summary: "Practical resources for informed wellness decisions.", image: coachingImage, alt: "Wellness coaching session", activationSlug: "weight-management-dna-testing", pageUrl: "/wellness/nutrition-lifestyle", appointmentType: "Inquiry", keywords: ["nutrition", "lifestyle"] }),
    ],
  },
];

export const allCatalogServices = serviceCategories.flatMap(c => c.services.map(s => ({ ...s, categoryId: c.id, categoryName: c.name })));

/** Where a booking CTA goes: assigned GoHighLevel link first, otherwise the on-site appointment request form. */
export function bookingHref(s: Pick<CatalogService, "ghlBookingUrl" | "activationSlug" | "id">): string {
  return s.ghlBookingUrl || `/book?service=${s.activationSlug}&item=${s.id}`;
}
export const isExternalHref = (href: string) => /^https?:\/\//.test(href);
