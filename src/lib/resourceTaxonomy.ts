// Maps existing digital-product categories onto CelluRae Health ecosystem
// resource groups. No product data is changed — this is presentation only.

export interface ResourceGroup {
  key: string;
  title: string;
  blurb: string;
  division: string;
}

export const RESOURCE_GROUPS: ResourceGroup[] = [
  {
    key: "wellness",
    title: "Wellness & Longevity",
    blurb:
      "Educational resources supporting healthy habits, metabolic wellness, hormonal health, energy and whole-person well-being.",
    division: "CelluRae Wellness Clinic",
  },
  {
    key: "caregiving",
    title: "Caregiving & Healthcare",
    blurb:
      "Practical education for family caregivers, senior care, home care and healthcare fundamentals.",
    division: "Sweet Home Private Care · Synthbridge Academy",
  },
  {
    key: "professional",
    title: "Professional Development",
    blurb:
      "Leadership, communication and workplace skills for professionals across healthcare and beyond.",
    division: "Synthbridge Academy",
  },
  {
    key: "ai",
    title: "AI & Digital Skills",
    blurb:
      "Applied technology and AI literacy resources for modern work and emerging careers.",
    division: "Synthbridge Academy",
  },
  {
    key: "business",
    title: "Business & Entrepreneurship",
    blurb:
      "Foundations for building, operating and growing a business or independent practice.",
    division: "Synthbridge Academy",
  },
  {
    key: "personal",
    title: "Personal Growth",
    blurb:
      "Resources supporting mindset, resilience, financial literacy and personal development.",
    division: "Synthbridge Academy",
  },
  {
    key: "career",
    title: "Career & Workforce Development",
    blurb:
      "Career readiness, workforce pathways and skills for entering or advancing in healthcare.",
    division: "Synthbridge Academy",
  },
];

const RULES: { key: string; match: RegExp }[] = [
  { key: "caregiving", match: /caregiv|senior|dementia|home care|elder/i },
  { key: "ai", match: /\bai\b|artificial intelligence|digital skill|technolog|automation|prompt/i },
  { key: "business", match: /business|entrepreneur|startup|marketing|sales/i },
  { key: "career", match: /career|workforce|job|resume|employment|training/i },
  { key: "professional", match: /professional|leadership|management|communication/i },
  { key: "personal", match: /personal growth|mindset|financial|productivity|self-development/i },
  {
    key: "wellness",
    match: /wellness|nutrition|hormon|metabol|longevity|sleep|stress|aging|lifestyle|vitality|herbal|self-care|mind-body|bundle|reset|balance|alchemy/i,
  },
];

export const groupForResource = (category: string | null, title: string): string => {
  const haystack = `${category ?? ""} ${title}`;
  for (const rule of RULES) {
    if (rule.match.test(haystack)) return rule.key;
  }
  return "wellness";
};

export const divisionFor = (groupKey: string): string =>
  RESOURCE_GROUPS.find((g) => g.key === groupKey)?.division ?? "CelluRae Health";
