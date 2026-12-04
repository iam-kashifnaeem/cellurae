import { digitalProducts } from "@/data/digitalProducts";

/**
 * GoHighLevel payment links / order forms, keyed by the checkout id the site passes in.
 * Community memberships use these keys; digital guides use their `checkout_url` in digitalProducts.ts.
 * Empty string → visitors see a "contact us to complete your purchase" message.
 */
export const communityCheckoutLinks: Record<string, string> = {
  community_monthly: "",
  community_annual: "",
};

export function checkoutUrlFor(id: string): string {
  return communityCheckoutLinks[id] ?? digitalProducts.find(p => p.slug === id)?.checkout_url ?? "";
}
