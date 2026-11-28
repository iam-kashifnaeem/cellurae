// Official government/standards sources relevant to each service. Links point to
// the agency's own pages; they describe the rules, not CELLURAE credentials.
export interface RegRef { label: string; url: string }

const DOT: RegRef[] = [
  { label: "49 CFR Part 40 — DOT drug & alcohol testing procedures (eCFR)", url: "https://www.ecfr.gov/current/title-49/subtitle-A/part-40" },
  { label: "U.S. DOT Office of Drug & Alcohol Policy & Compliance", url: "https://www.transportation.gov/odapc" },
];
const SAMHSA: RegRef = { label: "SAMHSA — Drug-Free Workplace resources", url: "https://www.samhsa.gov/workplace" };
const OSHA_BBP: RegRef = { label: "OSHA — Bloodborne Pathogens Standard (29 CFR 1910.1030)", url: "https://www.osha.gov/bloodborne-pathogens" };
const CLIA: RegRef = { label: "CMS — Clinical Laboratory Improvement Amendments (CLIA)", url: "https://www.cms.gov/medicare/quality/clinical-laboratory-improvement-amendments" };
const AABB: RegRef = { label: "AABB — Relationship testing standards & accredited facilities", url: "https://www.aabb.org" };

export const regulatoryReferences: Record<string, RegRef[]> = {
  "drug-testing": [...DOT, SAMHSA],
  "dot-drug-testing": DOT,
  "non-dot-drug-testing": [SAMHSA],
  "hair-drug-testing": [SAMHSA],
  "breath-alcohol-testing": DOT,
  "dna-testing": [AABB],
  "immigration-dna": [AABB, { label: "U.S. Department of State — Travel.State.Gov", url: "https://travel.state.gov" }, { label: "U.S. Citizenship and Immigration Services (USCIS)", url: "https://www.uscis.gov" }],
  fingerprinting: [
    { label: "FBI — Identity History Summary Checks", url: "https://www.fbi.gov/services/cjis/identity-history-summary-checks" },
    { label: "Washington State Patrol — Criminal history & fingerprinting", url: "https://www.wsp.wa.gov/crime/criminal-history/" },
  ],
  "lab-collection": [CLIA, OSHA_BBP],
  "mobile-collection": [...DOT, OSHA_BBP],
  "specialty-collection": [SAMHSA, OSHA_BBP],
  "background-screening": [{ label: "FTC — Fair Credit Reporting Act", url: "https://www.ftc.gov/legal-library/browse/statutes/fair-credit-reporting-act" }],
  "i9-verification": [{ label: "USCIS — I-9 Central", url: "https://www.uscis.gov/i-9-central" }],
  "weight-management-dna-testing": [CLIA],
};

export const referencesFor = (slug: string): RegRef[] => regulatoryReferences[slug] ?? [];
