// Agreement templates — different programs have different terms.
// Duration values match the dropdown options in GenerateAgreementModal.

export type ProgramTemplate = {
  id: string;
  duration: string; // value stored in agreements.program_duration
  label: string; // display label
  compliance: string;
  scope: string[];
  commitments: string[];
  description?: string;
};

const BASE_COMPLIANCE =
  "CelluRae provides wellness education, lifestyle guidance, and accountability support. We do not provide medical advice, diagnosis, or treatment. Clients should consult a licensed healthcare provider for medical concerns.";

export const AGREEMENT_TEMPLATES: ProgramTemplate[] = [
  {
    id: "discovery-4w",
    duration: "4 weeks",
    label: "Discovery — 4 weeks",
    description: "Short-form intro program for habit foundations.",
    compliance: BASE_COMPLIANCE,
    scope: [
      "Initial wellness assessment and baseline review",
      "Foundational nutrition and lifestyle education",
      "Weekly accountability check-ins (4 sessions)",
      "Access to the CelluRae community and core resources",
    ],
    commitments: [
      "Attend the 4 scheduled weekly check-ins",
      "Complete the agreed habit and nutrition baselines",
      "Communicate any health concerns to your CelluRae coach",
      "Consult a licensed healthcare provider for any medical concerns",
    ],
  },
  {
    id: "metabolic-8w",
    duration: "8 weeks",
    label: "Metabolic Reset — 8 weeks",
    description: "Mid-length program focused on metabolic and habit reset.",
    compliance: BASE_COMPLIANCE,
    scope: [
      "Personalized metabolic and lifestyle assessment",
      "Customized nutrition and habit plan tailored to your goals",
      "Bi-weekly coaching sessions plus async messaging support",
      "Progress tracking, body composition, and weekly accountability",
      "Access to the CelluRae community and educational library",
    ],
    commitments: [
      "Engage honestly and openly with the program",
      "Follow agreed nutrition, movement, and accountability practices",
      "Track progress and submit weekly reflections",
      "Communicate any health concerns or changes to your CelluRae coach",
      "Consult a licensed healthcare provider for any medical concerns",
    ],
  },
  {
    id: "signature-12w",
    duration: "12 weeks",
    label: "Signature Program — 12 weeks",
    description: "Flagship CelluRae program. Comprehensive coaching and support.",
    compliance: BASE_COMPLIANCE,
    scope: [
      "Personalized wellness education and lifestyle guidance",
      "Nutritional and habit coaching aligned with your goals",
      "Weekly accountability check-ins and progress tracking",
      "Body composition and biomarker review at 4-week intervals",
      "Access to the CelluRae community, advanced resources, and signature workshops",
    ],
    commitments: [
      "Engage honestly and openly with the program",
      "Follow agreed lifestyle, nutrition, and accountability practices",
      "Attend scheduled coaching sessions and complete weekly reflections",
      "Communicate any health concerns or changes to your CelluRae coach",
      "Consult a licensed healthcare provider for any medical concerns",
    ],
  },
  {
    id: "longevity-24w",
    duration: "24 weeks",
    label: "Longevity Journey — 24 weeks",
    description: "Extended program for sustained transformation and longevity.",
    compliance: BASE_COMPLIANCE,
    scope: [
      "Comprehensive longevity-focused assessment and goal mapping",
      "Phased nutrition, movement, and recovery protocols",
      "Weekly coaching sessions plus continuous async support",
      "Quarterly progress reviews including body composition and biomarkers",
      "Priority access to CelluRae community, workshops, and partner specialists",
    ],
    commitments: [
      "Commit to the full 24-week journey with consistent engagement",
      "Follow agreed lifestyle, nutrition, recovery, and accountability practices",
      "Attend scheduled coaching sessions and complete progress reviews",
      "Communicate any health concerns or changes to your CelluRae coach",
      "Consult a licensed healthcare provider for any medical concerns",
    ],
  },
];

// Backwards-compatible defaults for older agreements where duration may be
// missing or non-standard. The 12-week Signature Program is treated as the
// canonical default.
const DEFAULT_TEMPLATE = AGREEMENT_TEMPLATES.find((t) => t.id === "signature-12w")!;

export function getTemplateForDuration(duration: string | null | undefined): ProgramTemplate {
  if (!duration) return DEFAULT_TEMPLATE;
  const match = AGREEMENT_TEMPLATES.find(
    (t) => t.duration.toLowerCase() === duration.toLowerCase()
  );
  return match ?? DEFAULT_TEMPLATE;
}
