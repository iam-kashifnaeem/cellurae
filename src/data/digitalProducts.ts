/**
 * Digital guides & bundles for the static (GoHighLevel AI Studio) build.
 * Replaces the old `digital_products` database table.
 *
 * checkout_url: paste the GoHighLevel payment link / order-form URL for each product.
 * Empty checkout_url → the "Get Started" button shows a "contact us to purchase" message.
 *
 * TODO(owner): prices below are PROVISIONAL. Recovered texts come from the original seed
 * migration; Sacred Alchemy and the four bundles had no copy in the code export — fill them
 * in (title, description, price) from Stripe, then set status to "published".
 */
export interface DigitalProduct {
  id: string;
  slug: string;
  title: string;
  short_description: string | null;
  full_details: string | null;
  whats_included: string | null;
  who_its_for: string | null;
  how_to_use: string | null;
  expected_focus: string | null;
  category: string | null;
  price_cents: number;
  compare_at_price_cents: number | null;
  cover_image_url: string | null;
  checkout_url: string;
  status: "published" | "draft";
  sort_order: number;
}

const base = { compare_at_price_cents: null, cover_image_url: null, checkout_url: "" } as const;

export const digitalProducts: DigitalProduct[] = [
  {
    ...base,
    id: "30-day-metabolic-reset",
    slug: "30-day-metabolic-reset",
    title: "30-Day Metabolic Reset",
    short_description: "A guided 30-day lifestyle protocol to reset daily routines, support metabolism, improve consistency, and rebuild healthy habits from the ground up.",
    full_details: "A comprehensive, structured 30-day wellness journey designed to help you re-establish the foundations of metabolic wellness through daily routines, intentional nourishment, mindful movement, and reflective practice.",
    whats_included: "• Meal rhythm guidance\n• Hydration support\n• Detox-style food reset\n• Movement and habit tracking\n• Weekly reflection prompts\n• Educational topics may include metabolic support options such as GLP-1 wellness discussions, NAD+ education, and lifestyle-based metabolic support",
    who_its_for: "Women seeking to reset their metabolic rhythm, build sustainable lifestyle habits, and explore foundational wellness practices.",
    how_to_use: "Read the introduction, then follow the daily prompts in order. Use the weekly reflection pages each Sunday. Pair with a journal for best results.",
    expected_focus: "Metabolic rhythm, daily consistency, hydration, mindful nourishment, gentle movement.",
    category: "Lifestyle Reset",
    price_cents: 4999,
    status: "published",
    sort_order: 1,
  },
  {
    ...base,
    id: "hormonal-balance-blueprint",
    slug: "hormonal-balance-blueprint",
    title: "Hormonal Balance Blueprint",
    short_description: "A holistic lifestyle blueprint for women navigating hormonal shifts, perimenopause, low energy, mood changes, sleep disruption, and body changes.",
    full_details: "An educational and reflective guide for women in transition. The Blueprint walks you through hormonal wellness fundamentals and provides a structured framework for tracking symptoms and building daily rituals that support resilience.",
    whats_included: "• Hormonal wellness education\n• Food and lifestyle rhythm support\n• Sleep and stress support\n• Symptom reflection tracker\n• Questions to discuss with a licensed provider\n• Educational peptide topics may include NAD+ for cellular wellness, GHK-Cu for skin and hair wellness, and general hormone-support education",
    who_its_for: "Women in perimenopause, post-partum, or any season of hormonal change who want lifestyle-first education and a clear conversation framework with their provider.",
    how_to_use: "Begin with the education chapters, then use the symptom tracker daily for 14 days. Bring the provider question prompts to your next appointment.",
    expected_focus: "Hormonal wellness education, symptom awareness, sleep, stress, and reflective tracking.",
    category: "Hormonal Wellness",
    price_cents: 4999,
    status: "published",
    sort_order: 2,
  },
  {
    ...base,
    id: "energy-and-vitality-system",
    slug: "energy-and-vitality-system",
    title: "Energy & Vitality System",
    short_description: "A structured wellness guide designed to support everyday energy, movement, sleep, hydration, and daily vitality.",
    full_details: "A practical, no-fluff system for rebuilding daily energy through small, repeatable rituals. Each section gives you a routine to try, a prompt to reflect on, and educational context to deepen your understanding.",
    whats_included: "• Morning and evening routines\n• Hydration and mineral support\n• Gentle movement plan\n• Energy tracking\n• Fatigue reflection prompts\n• Educational peptide topics may include NAD+ for cellular energy, MOTS-c for metabolic wellness, and Glutathione for antioxidant wellness",
    who_its_for: "Anyone experiencing low energy, afternoon fatigue, or seeking a clear daily rhythm to support vitality.",
    how_to_use: "Set up your morning and evening routines in week one. Track your energy daily. Revisit the reflection prompts every Friday.",
    expected_focus: "Daily energy, hydration, sleep, movement, and recovery rituals.",
    category: "Vitality",
    price_cents: 4999,
    status: "published",
    sort_order: 3,
  },
  // TODO(owner): copy + price missing from the code export — fill in, then publish.
  ...[
    ["sacred-alchemy", "Sacred Alchemy", 4],
    ["bundle-reset-duo", "Reset Duo Bundle", 5],
    ["bundle-feminine-balance", "Feminine Balance Bundle", 6],
    ["bundle-complete-alchemy", "Complete Alchemy Bundle", 7],
    ["bundle-sacred-quartet", "Sacred Quartet Bundle", 8],
  ].map(([slug, title, sort]) => ({
    ...base, id: slug as string, slug: slug as string, title: title as string,
    short_description: null, full_details: null, whats_included: null, who_its_for: null, how_to_use: null, expected_focus: null,
    category: null, price_cents: 0, status: "draft" as const, sort_order: sort as number,
  })),
];

export const publishedProducts = () =>
  digitalProducts.filter(p => p.status === "published").sort((a, b) => a.sort_order - b.sort_order);
