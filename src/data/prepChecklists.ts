// Service-specific preparation checklists shown on service pages, during
// booking, and on the appointment confirmation screen.
// Keep these accurate to each service's real requirements — never invent
// requirements, and never collect sensitive identity data through forms.

export interface PrepChecklist {
  /** What the visitor must bring to the appointment. */
  bring: string[];
  /** How to prepare before the appointment. */
  prepare: string[];
  /** Short compliance notes shown where relevant. */
  notes?: string[];
}

export const prepChecklists: Record<string, PrepChecklist> = {
  "dot-drug-testing": {
    bring: [
      "Qualifying government-issued photo identification",
      "Your employer's testing authorization or registration information, if supplied",
      "Any additional written instructions provided by your employer",
    ],
    prepare: [
      "Confirm the collection reason (pre-employment, random, post-accident, return-to-duty or follow-up) with your employer before your appointment",
      "Follow your employer's written instructions — do not change medication, fasting or hydration routines without appropriate guidance",
    ],
    notes: [
      "DOT collections follow current 49 CFR Part 40 requirements, including identity verification and the applicable federal custody-and-control process",
    ],
  },
  "non-dot-drug-testing": {
    bring: [
      "Government-issued photo identification",
      "Employer authorization or laboratory order, where required by your program",
      "Any specific instructions from your employer's testing program",
    ],
    prepare: [
      "Review the instructions from the testing program your employer selected",
      "Arrive a few minutes early so identity verification and paperwork stay unhurried",
    ],
  },
  "dna-testing": {
    bring: [
      "Government-issued photo identification for each adult participant",
      "Guardian or parent documentation for minors, where required",
      "Your laboratory case number or case information, if one was issued",
    ],
    prepare: [
      "For legal testing, confirm the receiving agency or court requirements before your appointment so the correct chain-of-custody process is used",
      "Avoid eating, drinking, smoking or chewing gum for 30 minutes before a cheek-swab collection, unless your laboratory instructs otherwise",
    ],
    notes: [
      "Legal collections follow documented chain-of-custody requirements where applicable",
    ],
  },
  "immigration-dna": {
    bring: [
      "U.S.-based petitioners: government-issued photo identification and the laboratory case information provided with your authorization",
      "Overseas visa applicants: the appointment letter and instructions issued by the U.S. embassy or consulate handling the case",
      "Passport or identification documents specified by the requesting agency",
    ],
    prepare: [
      "Immigration DNA cases must be initiated through an AABB-accredited laboratory — the laboratory coordinates the case with the U.S. Department of State and the embassy or consulate",
      "U.S.-based petitioners are scheduled at an approved collection site; overseas applicants are collected only through the embassy or consulate's designated process",
      "Do not book a generic DNA appointment for a consular case — contact our team with your case documents so the correct procedure is followed",
    ],
    notes: [
      "Immigration collections follow current U.S. Department of State and AABB-accredited laboratory procedures",
    ],
  },
  fingerprinting: {
    bring: [
      "Government-issued photo identification",
      "The requesting agency's instructions or reference number",
      "The ORI number, when required by the requesting agency",
      "Required fingerprint cards or authorization documents, where applicable",
    ],
    prepare: [
      "Confirm with the requesting organization whether ink cards or Live Scan submission is required",
      "Arrive with clean, dry hands — heavy lotions can affect print quality",
    ],
  },
  "breath-alcohol-testing": {
    bring: [
      "Qualifying government-issued photo identification",
      "Your employer's testing authorization information",
    ],
    prepare: [
      "Follow the testing preparation information provided by your employer or the service provider",
      "Do not consume alcohol before a scheduled workplace screening",
    ],
  },
  "lab-collection": {
    bring: [
      "Government-issued photo identification",
      "Your laboratory requisition or authorized order, where required",
      "Any collection kit supplied by your laboratory or provider",
    ],
    prepare: [
      "Follow fasting instructions only when they apply to your ordered tests — your requisition or ordering provider will specify",
      "Follow any additional preparation requirements specific to your laboratory",
      "Drink water as usual unless your order says otherwise",
    ],
  },
  "hair-drug-testing": {
    bring: [
      "Government-issued photo identification",
      "Testing authorization from your employer or requesting organization, where applicable",
    ],
    prepare: [
      "Follow the collection and preparation instructions issued by the testing laboratory",
      "Arrive with hair in its normal state — the collector will follow the laboratory's collection protocol",
    ],
  },
  "i9-verification": {
    bring: [
      "One document from USCIS List A, OR one document from List B plus one document from List C",
      "See the official USCIS Lists of Acceptable Documents: https://www.uscis.gov/i-9-central/form-i-9-acceptable-documents",
    ],
    prepare: [
      "You choose which acceptable documents to present — no employer or verifier may require one specific document when other acceptable options are permitted",
      "Documents must be unexpired and original",
    ],
    notes: [
      "Never send identity or work-authorization documents through ordinary online forms",
    ],
  },
  "background-screening": {
    bring: [
      "Government-issued photo identification",
      "Any authorization or disclosure forms provided by your employer or screening vendor",
    ],
    prepare: [
      "Background screening follows the approved screening vendor's instructions and compliant disclosure and authorization workflows",
      "You will receive the required disclosures and provide authorization before any screening begins",
    ],
    notes: [
      "Sensitive identification data is never collected through unsecured general contact forms",
    ],
  },
  "mobile-collection": {
    bring: [
      "Each participant brings the identification and authorization documents required for their specific service",
    ],
    prepare: [
      "Organizations: identify a suitable private collection space before the visit",
      "Share site access, parking and scheduling details with our team when arranging the visit",
    ],
  },
  "specialty-collection": {
    bring: [
      "Government-issued photo identification",
      "Any paperwork, kit or instructions issued by the requesting organization or service partner",
    ],
    prepare: [
      "Gender-reveal collections: follow the partner laboratory's timing and preparation instructions",
      "Paramedical services: follow the examination provider's preparation instructions, including any fasting requirements",
      "Mobile workplace collections: the organizing employer confirms site requirements in advance",
      "Health and wellness DNA collections: follow the partner laboratory's sample instructions",
    ],
    notes: [
      "Each specialty service follows the actual requirements of its service partner",
    ],
  },
  wellness: {
    bring: ["Any questions or goals you would like to discuss"],
    prepare: ["Complete any pre-session questionnaire your coach sends you"],
  },
  "weight-management-dna-testing": {
    bring: [
      "Government-issued photo identification",
      "Any laboratory order, kit or registration information issued for your test",
    ],
    prepare: [
      "Complete any consent and registration steps required by the laboratory partner before your appointment",
      "Follow the specimen instructions for your specific test — for cheek-swab collections, avoid eating, drinking, smoking or chewing gum for 30 minutes beforehand unless the laboratory instructs otherwise",
    ],
    notes: [
      "Collection method, consent and documentation follow the selected laboratory partner's requirements — not every wellness DNA test uses the same specimen or documents",
      "Results are reported by the laboratory partner through its authorized process",
    ],
  },
};

/** Checklist for a service slug, falling back to a safe generic set. */
export function prepChecklistFor(slug: string): PrepChecklist {
  return (
    prepChecklists[slug] ?? {
      bring: ["Government-issued photo identification", "Any authorization or instructions from the requesting organization"],
      prepare: ["Follow the written instructions provided for your specific service"],
    }
  );
}
