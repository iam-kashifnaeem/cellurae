import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, MessageCircle, ArrowLeft, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import BackNav from "@/components/BackNav";
import ContactFooter from "@/components/ContactFooter";
import { StripeCheckoutModal } from "@/components/StripeCheckoutModal";

const TIERS = [
  {
    name: "Monthly Basic",
    price: "$14.99",
    cadence: "per month",
    description:
      "Private community access, weekly group support, and ongoing wellness guidance.",
    perks: [
      "Private wellness community",
      "Weekly group support",
      "Ongoing wellness guidance",
    ],
    priceId: "community_monthly",
    highlighted: false,
  },
  {
    name: "Annual Premium",
    price: "$149.99",
    cadence: "per year",
    description:
      "Best value — a full year of community access, priority positioning, and a complimentary 30-minute 1:1 session inside the CelluRae circle.",
    perks: [
      "Everything in Monthly Basic",
      "Full year of access (save ~17%)",
      "Priority positioning",
      "Complimentary 30-minute 1:1 wellness session",
    ],
    priceId: "community_annual",
    highlighted: true,
  },
];

const JoinCommunity = () => {
  const [checkout, setCheckout] = useState<{ priceId: string; title: string } | null>(null);
  useEffect(() => {
    document.title = "Join the CelluRae Community";
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 md:pt-36 pb-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <BackNav fallback="/" crumbs={[{ label: "Home", to: "/" }, { label: "Community" }]} className="mb-8" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/15 mb-5">
              <MessageCircle size={22} className="text-primary" />
            </div>
            <div className="text-[10px] uppercase tracking-[0.4em] text-primary/70 mb-3">
              Membership
            </div>
            <h1 className="font-display text-3xl md:text-5xl text-foreground mb-4">
              Join the{" "}
              <span className="text-gradient-gold italic">
                CelluRae Community
              </span>
            </h1>
            <p className="text-foreground/70 text-base md:text-lg font-body leading-relaxed max-w-2xl mx-auto">
              Choose the membership that fits your journey. After secure
              checkout you'll receive instant access to our private wellness
              community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            {TIERS.map((t) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setCheckout({ priceId: t.priceId, title: `CelluRae Community — ${t.name}` })}
                className={`group relative flex flex-col rounded-xl border p-6 sm:p-8 transition-all text-left ${
                  t.highlighted
                    ? "border-primary/60 bg-primary/5 hover:border-primary glow-gold"
                    : "border-border/40 bg-card/40 hover:border-primary/40"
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
                <div className="font-display text-4xl text-foreground mb-1">
                  {t.price}
                </div>
                <div className="text-foreground/40 text-xs font-body mb-5">
                  {t.cadence}
                </div>
                <p className="text-foreground/60 text-sm font-body leading-relaxed mb-5">
                  {t.description}
                </p>
                <ul className="space-y-2.5 mb-7 flex-grow">
                  {t.perks.map((p) => (
                    <li
                      key={p}
                      className="flex gap-2.5 items-start text-foreground/70 text-sm font-body"
                    >
                      <Check
                        size={14}
                        className="text-primary mt-1 shrink-0"
                      />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <div
                  className={`text-center text-xs font-body font-bold tracking-widest uppercase py-3.5 rounded-sm transition-opacity ${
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

          <p className="text-foreground/40 text-[11px] italic text-center font-body mt-8 leading-relaxed">
            After payment, you'll receive instant access to our private wellness community. Annual members can book their complimentary 30-minute 1:1 session inside the community.
          </p>
        </div>
      </main>
      <ContactFooter />
      {checkout && (
        <StripeCheckoutModal
          priceId={checkout.priceId}
          productTitle={checkout.title}
          onClose={() => setCheckout(null)}
        />
      )}
    </div>
  );
};

export default JoinCommunity;
