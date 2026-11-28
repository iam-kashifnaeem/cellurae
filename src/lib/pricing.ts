// Auto-mapped launch-discount original prices, in cents.
// price_cents -> compare_at original price_cents
const TIER_MAP: Record<number, number> = {
  4999: 7999,
  9999: 14999,
  12900: 19900,
  19900: 29900,
};

/**
 * Resolve the "original" (compare-at) price.
 * Manual override (compare_at_price_cents) wins; otherwise auto-map by tier.
 * Returns null if no original price applies (no discount badge shown).
 */
export const resolveOriginalPriceCents = (
  priceCents: number,
  compareAt?: number | null
): number | null => {
  if (compareAt && compareAt > priceCents) return compareAt;
  const auto = TIER_MAP[priceCents];
  if (auto && auto > priceCents) return auto;
  return null;
};

export const formatPrice = (cents: number) => `$${(cents / 100).toFixed(2)}`;
