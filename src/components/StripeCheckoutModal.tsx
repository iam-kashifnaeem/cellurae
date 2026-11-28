import { forwardRef, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from "@stripe/react-stripe-js";
import { getStripe, getStripeEnvironment, isStripeConfigured } from "@/lib/stripe";
import { supabase } from "@/integrations/supabase/client";
import { X, Loader2 } from "lucide-react";

interface Props {
  priceId: string;
  customerEmail?: string;
  productTitle: string;
  onClose: () => void;
}

export const StripeCheckoutModal = forwardRef<HTMLDivElement, Props>(function StripeCheckoutModal(
  { priceId, customerEmail, productTitle, onClose },
  ref,
) {
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const fetchClientSecret = async (): Promise<string> => {
    const isCommunity = priceId.startsWith("community_");
    const returnUrl = `${window.location.origin}/checkout/return?session_id={CHECKOUT_SESSION_ID}${isCommunity ? "&type=community" : ""}`;
    const { data, error } = await supabase.functions.invoke("create-checkout", {
      body: {
        priceId,
        customerEmail,
        returnUrl,
        environment: getStripeEnvironment(),
      },
    });
    if (error || !data?.clientSecret) {
      const msg = error?.message || data?.error || "Failed to start checkout";
      setError(msg);
      throw new Error(msg);
    }
    setReady(true);
    return data.clientSecret as string;
  };

  const content = (
    <div ref={ref} className="fixed inset-0 z-[200] bg-background/90 backdrop-blur-sm flex items-start justify-center overflow-y-auto p-4 sm:p-8">
      <div className="relative bg-card border border-primary/20 rounded-lg w-full max-w-2xl my-4 shadow-2xl shadow-primary/10">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border/30 sticky top-0 bg-card rounded-t-lg z-10">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-primary/70">Secure checkout</div>
            <div className="font-display text-base text-foreground mt-0.5 line-clamp-1">{productTitle}</div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close checkout"
            className="text-foreground/60 hover:text-foreground p-2"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-2 sm:p-4 min-h-[400px]">
          {!isStripeConfigured() ? (
            <div className="p-8 text-center text-sm text-foreground/70 space-y-3">
              <p className="text-foreground font-medium">Checkout is not yet available on this site.</p>
              <p className="text-foreground/60">
                Online payments are still being activated. Please try again shortly, or{" "}
                <a href="mailto:hello@cellurae.com" className="text-primary underline">contact us</a>{" "}
                to complete your purchase.
              </p>
            </div>
          ) : error ? (
            <div className="p-6 text-center text-sm text-red-400">{error}</div>
          ) : (
            <>
              {!ready && (
                <div className="flex justify-center items-center py-20">
                  <Loader2 className="animate-spin text-primary" />
                </div>
              )}
              <EmbeddedCheckoutProvider stripe={getStripe()} options={{ fetchClientSecret }}>
                <EmbeddedCheckout />
              </EmbeddedCheckoutProvider>
            </>
          )}
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") return content;
  return createPortal(content, document.body);
});
