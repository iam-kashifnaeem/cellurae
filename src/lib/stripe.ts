import { loadStripe, Stripe } from "@stripe/stripe-js";

type StripeEnv = "sandbox" | "live";

const clientToken = import.meta.env.VITE_PAYMENTS_CLIENT_TOKEN as string | undefined;
const environment: StripeEnv = clientToken?.startsWith("pk_test_") ? "sandbox" : "live";

let stripePromise: Promise<Stripe | null> | null = null;

export function isStripeConfigured(): boolean {
  return !!clientToken;
}

export function getStripe(): Promise<Stripe | null> {
  if (!clientToken) {
    // Return a resolved-null promise instead of throwing, so React rendering
    // does not crash. The UI layer should check isStripeConfigured() first.
    return Promise.resolve(null);
  }
  if (!stripePromise) {
    stripePromise = loadStripe(clientToken);
  }
  return stripePromise;
}

export function getStripeEnvironment(): StripeEnv {
  return environment;
}
