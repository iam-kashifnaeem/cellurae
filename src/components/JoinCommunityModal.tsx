import { useState, ReactNode } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, MessageCircle } from "lucide-react";
import { StripeCheckoutModal } from "@/components/StripeCheckoutModal";

const TIERS = [
  {
    name: "Monthly Basic",
    price: "$14.99",
    cadence: "per month",
    description: "Private community access, weekly group support, and ongoing wellness guidance.",
    priceId: "community_monthly",
    highlighted: false,
  },
  {
    name: "Annual Premium",
    price: "$149.99",
    cadence: "per year",
    description: "Best value — full year of community access, priority positioning, and a complimentary 30-minute 1:1 wellness session.",
    priceId: "community_annual",
    highlighted: true,
  },
];

interface Props {
  children: (open: () => void) => ReactNode;
}

const JoinCommunityModal = ({ children }: Props) => {
  const [open, setOpen] = useState(false);
  const [checkout, setCheckout] = useState<{ priceId: string; title: string } | null>(null);

  return (
    <>
      {children(() => setOpen(true))}
      {typeof document !== "undefined" && createPortal(
        <>
          <AnimatePresence>
            {open && !checkout && (
              <motion.div
                key="overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm flex items-center justify-center p-5"
                onClick={() => setOpen(false)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="relative w-full max-w-2xl bg-card border border-primary/20 rounded-2xl p-6 sm:p-8 shadow-2xl glow-gold"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setOpen(false)}
                    className="absolute top-4 right-4 text-foreground/40 hover:text-foreground transition-colors"
                    aria-label="Close"
                  >
                    <X size={20} />
                  </button>

                  <div className="text-center mb-6 sm:mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/15 mb-4">
                      <MessageCircle size={20} className="text-primary" />
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl text-foreground mb-2">
                      Join the <span className="text-gradient-gold italic">CelluRae Community</span>
                    </h3>
                    <p className="text-foreground/60 font-body text-sm leading-relaxed max-w-md mx-auto">
                      Choose your membership tier. After secure checkout, you'll receive instant access to our private wellness community.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {TIERS.map((t) => (
                      <button
                        key={t.name}
                        type="button"
                        onClick={() => setCheckout({ priceId: t.priceId, title: `CelluRae Community — ${t.name}` })}
                        className={`group relative flex flex-col rounded-xl border p-5 sm:p-6 transition-all text-left ${
                          t.highlighted
                            ? "border-primary/60 bg-primary/5 hover:border-primary"
                            : "border-border/40 bg-card/50 hover:border-primary/40"
                        }`}
                      >
                        {t.highlighted && (
                          <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-gradient-gold text-primary-foreground text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full inline-flex items-center gap-1">
                            <Sparkles size={10} /> Best Value
                          </div>
                        )}
                        <div className="text-[10px] uppercase tracking-[0.25em] text-primary/70 mb-2">
                          {t.name}
                        </div>
                        <div className="font-display text-3xl text-foreground mb-1">{t.price}</div>
                        <div className="text-foreground/40 text-xs font-body mb-4">{t.cadence}</div>
                        <p className="text-foreground/60 text-sm font-body leading-relaxed mb-5 flex-grow">
                          {t.description}
                        </p>
                        <div
                          className={`text-center text-xs font-body font-bold tracking-widest uppercase py-3 rounded-sm transition-opacity ${
                            t.highlighted
                              ? "bg-gradient-gold text-primary-foreground glow-gold group-hover:opacity-90"
                              : "border border-primary/40 text-primary group-hover:bg-primary/10"
                          }`}
                        >
                          Join Now
                        </div>
                      </button>
                    ))}
                  </div>

                  <p className="text-foreground/40 text-[11px] italic text-center font-body mt-6 leading-relaxed">
                    After payment, you'll receive instant access to our private wellness community. Annual members can book their complimentary 30-minute 1:1 session inside the community.
                  </p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {checkout && (
            <StripeCheckoutModal
              priceId={checkout.priceId}
              productTitle={checkout.title}
              onClose={() => {
                setCheckout(null);
                setOpen(false);
              }}
            />
          )}
        </>,
        document.body,
      )}
    </>
  );
};

export default JoinCommunityModal;
