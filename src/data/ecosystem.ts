export type EcosystemStatus = "operating" | "affiliate" | "developing" | "planned";

export const statusLabel: Record<EcosystemStatus, string> = {
  operating: "Currently Operating",
  affiliate: "Affiliate Organization",
  developing: "In Development",
  planned: "Planned / Future",
};

export interface EcosystemEntity {
  slug: string;
  name: string;
  category: string;
  pillar: string;
  status: EcosystemStatus;
  summary: string;
  detail: string[];
  external?: string;
  internal?: string;
  ctaLabel?: string;
}

export const pillars = [
  {
    key: "care",
    name: "Home Care",
    description: "Home and community-based care solutions.",
  },
  {
    key: "clinical",
    name: "Clinical & Wellness",
    description:
      "Integrative wellness, prevention, longevity, behavioral wellness and future clinical services.",
  },
  {
    key: "lab",
    name: "Lab Services",
    description: "Specimen collection, testing access and future diagnostic services.",
  },
  {
    key: "staffing",
    name: "Staffing Solutions",
    description: "Healthcare workforce recruitment, placement and workforce management.",
  },
  {
    key: "education",
    name: "Education & Workforce Development",
    description: "Training, professional development and pathways into healthcare careers.",
  },
  {
    key: "community",
    name: "Community Impact",
    description:
      "Programs and partnerships addressing healthcare access, workforce barriers and vulnerable populations.",
  },
];

export const entities: EcosystemEntity[] = [
  {
    slug: "sweet-home-private-care",
    name: "Sweet Home Private Care",
    category: "Home & Community-Based Care",
    pillar: "Home Care",
    status: "affiliate",
    summary:
      "Compassionate non-medical home care and supportive services for older adults, individuals with disabilities, individuals living with dementia and Alzheimer's, and others who need assistance to remain safely and independently within their communities.",
    detail: [
      "Support for seniors, individuals with disabilities, and people living with dementia and Alzheimer's.",
      "Assistance with daily living, companionship and family caregiver relief.",
      "Coordination with families to build sustainable care at home.",
    ],
    external: "https://www.sweetprivatecare.org",
    ctaLabel: "Explore Care",
  },
  {
    slug: "quaint-management-staffing",
    name: "Quaint Management & Staffing",
    category: "Healthcare Staffing & Workforce Solutions",
    pillar: "Staffing Solutions",
    status: "affiliate",
    summary:
      "Connecting organizations and families with workforce solutions through recruitment, staffing, workforce coordination and employee management.",
    detail: [
      "Recruitment and placement of healthcare and care-support personnel.",
      "Workforce coordination, scheduling and employee management support.",
      "Partnership with organizations facing persistent staffing pressure.",
    ],
    external: "https://www.quaintmanagement.com",
    ctaLabel: "Explore Staffing",
  },
  {
    slug: "cellurae-wellness",
    name: "CelluRae Wellness Clinic",
    category: "Integrative Wellness & Longevity",
    pillar: "Clinical & Wellness",
    status: "developing",
    summary:
      "A developing whole-person wellness model focused on prevention, longevity, physical wellness, emotional well-being, cognitive health and evidence-informed integrative approaches.",
    detail: [
      "Evidence-informed wellness coaching and integrative health programming.",
      "Current public resources focus on general education, healthy habits and lifestyle learning; future clinical capabilities require separate authorization.",
      "Services are introduced only where appropriately qualified and authorized.",
    ],
    internal: "/integrative-wellness",
    ctaLabel: "Explore Wellness",
  },
  {
    slug: "cellurae-lab-services",
    name: "CelluRae Lab Services",
    category: "Laboratory & Specimen Collection",
    pillar: "Lab Services",
    status: "developing",
    summary:
      "A developing laboratory-services component designed to expand convenient access to specimen collection, testing and diagnostic services through appropriate infrastructure and partnerships.",
    detail: [
      "Intended to support individuals, employers, healthcare organizations and community programs.",
      "May eventually include specimen collection, wellness testing, employer testing and diagnostic partnerships.",
      "Offered only where appropriately licensed and authorized.",
    ],
    internal: "/laboratory-services",
    ctaLabel: "Explore Lab Services",
  },
  {
    slug: "workforce-development",
    name: "Synthbridge Academy",
    category: "Education & Workforce Development",
    pillar: "Education & Workforce Development",
    status: "developing",
    summary:
      "Creating practical learning, professional development and workforce pathways designed to help people build skills, strengthen careers and access opportunities across healthcare and other emerging fields.",
    detail: [
      "Developing stronger healthcare communities requires developing the people who serve them.",
      "Training, professional development and strategic education partnerships.",
      "Pathways into healthcare careers for people entering or advancing in the field.",
    ],
    internal: "/ecosystem",
    ctaLabel: "Explore Education",
  },
  {
    slug: "pathways-of-hope-foundation",
    name: "Pathways of Hope Foundation",
    category: "Community Impact",
    pillar: "Community Impact",
    status: "affiliate",
    summary:
      "Supporting individuals, families and communities through initiatives focused on opportunity, workforce development, aging support, caregiver development and community-based programs.",
    detail: [
      "Workforce development, education and caregiver development initiatives.",
      "Aging support and transitional-support programs.",
      "Community initiatives addressing access and opportunity barriers.",
    ],
    external: "https://www.pathwaysofhope.life",
    ctaLabel: "Explore Community Impact",
  },
];
