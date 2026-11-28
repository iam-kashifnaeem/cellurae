import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { StripeCheckoutModal } from "@/components/StripeCheckoutModal";

const tiers = [
  {
    name: "Monthly Basic",
    price: "$14.99",
    cadence: "/ month",
    description: "Flexible monthly access to begin your wellness journey.",
    features: [
      "Access to private wellness community",
      "Weekly group sessions",
      "Lifestyle and detox guidance",
      "Community support",
    ],
    cta: "Join Monthly",
    priceId: "community_monthly",
    highlighted: false,
  },
  {
    name: "Annual Premium",
    price: "$149.99",
    cadence: "/ year",
    description: "Best value · Full year of guidance + complimentary consultation.",
    features: [
      "Full access to private wellness community",
      "Weekly group sessions",
      "Lifestyle and detox protocols",
      "Priority support",
      "Complimentary 30-minute 1:1 wellness session",
    ],
    cta: "Join Annual",
    priceId: "community_annual",
    highlighted: true,
  },
];

const CommunitySection = () => {
  const [checkout, setCheckout] = useState<{ priceId: string; title: string } | null>(null);
  return (
    <section className="py-16 sm:py-20 md:py-24 px-5 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-deep" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-lavender/5 blur-[180px]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">
            Private Membership
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-5">
            Join the CelluRae{" "}
            <span className="text-gradient-gold italic">Wellness Community</span>
          </h2>
          <p className="text-foreground/50 font-body text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            A private wellness space designed to support your transformation through lifestyle
            guidance, detox protocols, accountability, and ongoing education around weight
            optimization, hormonal balance, vitality, and full-body optimization.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-4xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-2xl backdrop-blur-sm p-7 sm:p-9 overflow-hidden flex flex-col ${
                tier.highlighted
                  ? "border-2 border-primary/50 bg-card/70 glow-gold"
                  : "border border-border/30 bg-card/40"
              }`}
            >
              {tier.highlighted && (
                <>
                  <div className="absolute top-0 right-0 w-[200px] h-[200px] rounded-full bg-primary/10 blur-[80px]" />
                  <div className="absolute -top-px left-1/2 -translate-x-1/2 bg-gradient-gold text-primary-foreground text-[10px] tracking-[0.25em] uppercase font-body font-bold px-4 py-1.5 rounded-b-md flex items-center gap-1.5">
                    <Sparkles size={11} />
                    Best Value
                  </div>
                </>
              )}

              <div className="relative z-10 flex flex-col flex-1">
                <div className="text-center mb-6 pt-3">
                  <p className="text-primary font-body text-[10px] tracking-[0.3em] uppercase mb-3">
                    {tier.name}
                  </p>
                  <div className="flex items-baseline justify-center gap-2 mb-2">
                    <span className="font-display text-4xl sm:text-5xl text-gradient-gold">
                      {tier.price}
                    </span>
                    <span className="text-foreground/50 font-body text-sm">{tier.cadence}</span>
                  </div>
                  <p className="text-foreground/40 font-body text-xs tracking-wide px-2">
                    {tier.description}
                  </p>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-foreground/70 font-body text-sm"
                    >
                      <Check
                        size={14}
                        className={`mt-1 shrink-0 ${
                          tier.highlighted ? "text-primary" : "text-primary/70"
                        }`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setCheckout({ priceId: tier.priceId, title: `CelluRae Community — ${tier.name}` })}
                  className={`inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-body font-bold tracking-widest uppercase rounded-sm transition-opacity hover:opacity-90 w-full ${
                    tier.highlighted
                      ? "bg-gradient-gold text-primary-foreground glow-gold"
                      : "border border-primary/40 text-primary hover:bg-primary/10"
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-foreground/40 font-body text-xs tracking-wider mt-8"
        >
          Secure checkout via Stripe · After payment, you'll receive instant access to our private wellness community.
        </motion.p>
      </div>
      {checkout && (
        <StripeCheckoutModal
          priceId={checkout.priceId}
          productTitle={checkout.title}
          onClose={() => setCheckout(null)}
        />
      )}
    </section>
  );
};

export default CommunitySection;
