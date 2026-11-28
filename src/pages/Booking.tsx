import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import PageBackBar from "@/components/PageBackBar";
import ContactFooter from "@/components/ContactFooter";
import { toast } from "sonner";
import { Mail, MessageCircle, CheckCircle, Loader2 } from "lucide-react";
import { leadSchema, saveInquiry } from "@/lib/inquirySubmission";
import { Button } from "@/components/ui/button";
import DoctorConsultCTA from "@/components/DoctorConsultCTA";
import JoinCommunityModal from "@/components/JoinCommunityModal";

const goals = [
  "Weight Loss & Metabolic Wellness",
  "Hormonal Wellness",
  "Skin, Hair & Radiance",
  "Energy & Vitality",
  "Hydration & Recovery",
  "Longevity & Cellular Wellness",
  "Other",
];

const getCampaignSource = () => {
  if (typeof window === "undefined") return "booking-page";
  const params = new URLSearchParams(window.location.search);
  return params.get("source") || params.get("utm_source") || "booking-page";
};

type InterestType =
  | "Community" | "Consultation" | "Products" | "Coaching"
  | "Laboratory" | "Advanced Wellness" | "Integrative Wellness"
  | "Nutrition" | "Hormonal Education" | "General"
  | "Wellness & Longevity" | "Weight Management" | "Digital Products";

const VALID_INTERESTS: InterestType[] = [
  "Community", "Consultation", "Products", "Coaching",
  "Laboratory", "Advanced Wellness", "Integrative Wellness",
  "Nutrition", "Hormonal Education", "General",
  "Wellness & Longevity", "Weight Management", "Digital Products",
];

const getInterestType = (): InterestType => {
  if (typeof window === "undefined") return "Consultation";
  const params = new URLSearchParams(window.location.search);
  const i = params.get("interest");
  return (i && (VALID_INTERESTS as string[]).includes(i)) ? (i as InterestType) : "Consultation";
};

const Booking = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", goal: "" });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionKey] = useState(() => crypto.randomUUID());
  const [website, setWebsite] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.goal) {
      toast.error("Please fill in all fields.");
      return;
    }

    setIsSubmitting(true);
    const source = getCampaignSource();
    const interestType = getInterestType();

    try {
      const lead = leadSchema.parse({ ...form, source: source.slice(0, 100), interest_type: interestType });
      await saveInquiry({ ...lead, kind: "lead", website }, submissionKey);

      setForm({ name: "", email: "", phone: "", goal: "" });
      setSubmitted(true);
      toast.success("Thank you! Your wellness consultation request has been received.");

    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageBackBar fallback="/" crumbs={[{ label: "Home", to: "/" }, { label: "Book a Consultation" }]} />
      <section className="pt-6 sm:pt-8 pb-16 sm:pb-20 px-5 sm:px-6 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full bg-lavender/5 blur-[150px]" />
        <div className="max-w-lg mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8 sm:mb-12"
          >
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">Wellness Consultation</p>
            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-4">
              Start Your <span className="text-gradient-gold italic">Personalized Journey</span>
            </h1>
            <p className="text-foreground/50 font-body text-sm leading-relaxed">
              Request a non-clinical wellness education conversation. This request does not confirm an appointment or provide medical advice.
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 sm:py-16 px-5 sm:px-6 bg-gradient-card border border-primary/20 rounded-2xl"
              >
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={32} className="text-primary" />
                </div>
                <h2 className="font-display text-xl sm:text-2xl text-foreground mb-4">Request Received</h2>
                <p className="text-foreground/60 font-body text-sm leading-relaxed mb-8 max-w-sm mx-auto">
                  Thank you! Your wellness consultation request has been received. Our team will be in touch shortly.
                </p>

              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <label className="hidden" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} /></label>
                  {[
                    { key: "name", label: "Full Name", type: "text", placeholder: "Your name" },
                    { key: "email", label: "Email", type: "email", placeholder: "your@email.com" },
                    { key: "phone", label: "Phone", type: "tel", placeholder: "+1 (555) 000-0000" },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-foreground/60 font-body text-xs tracking-widest uppercase mb-2">
                        {field.label}
                      </label>
                      <input
                        maxLength={field.key === "phone" ? 50 : 200}
                        type={field.type}
                        placeholder={field.placeholder}
                        value={form[field.key as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                        className="w-full bg-secondary border border-border rounded-sm px-4 py-3.5 text-foreground font-body text-base placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                        required
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-foreground/60 font-body text-xs tracking-widest uppercase mb-2">
                      Primary Goal
                    </label>
                    <select
                      value={form.goal}
                      onChange={(e) => setForm({ ...form, goal: e.target.value })}
                      className="w-full bg-secondary border border-border rounded-sm px-4 py-3.5 text-foreground font-body text-base focus:outline-none focus:border-primary/50 transition-colors"
                      required
                    >
                      <option value="">Select your goal</option>
                      {goals.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-auto bg-gradient-gold text-primary-foreground py-4 text-sm font-body font-bold tracking-widest uppercase rounded-sm hover:opacity-90 transition-opacity glow-gold mt-4 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Submitting…
                      </>
                    ) : (
                      "Send Wellness Request"
                    )}
                  </Button>

                  <p className="text-foreground/40 font-body text-xs leading-relaxed text-center pt-2">
                    This session is for educational and wellness guidance purposes only and does not constitute medical advice.
                  </p>
                </form>

                <div className="mt-6 pt-6 border-t border-primary/10">
                  <div className="flex items-center justify-center gap-2 mb-5">
                    <p className="text-foreground/50 font-body text-xs text-center">
                      Prefer guided support before starting?
                    </p>
                    <JoinCommunityModal>
                      {(open) => (
                        <button
                          onClick={open}
                          className="text-primary font-body text-xs font-semibold tracking-wider uppercase hover:underline underline-offset-4 transition-all"
                        >
                          Join the Community
                        </button>
                      )}
                    </JoinCommunityModal>
                  </div>
                </div>

                <div className="mt-4 pt-6 border-t border-border/30">
                  <p className="text-center text-foreground/40 font-body text-xs tracking-wider uppercase mb-4">Or reach us directly</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="mailto:support@cellurae.com"
                      className="flex-1 flex items-center justify-center gap-2 border border-primary/30 text-primary px-5 py-3.5 text-xs font-body font-semibold tracking-widest uppercase rounded-sm hover:bg-primary/10 transition-all"
                    >
                      <Mail size={16} /> Email Us
                    </a>
                    <a
                      href="sms:+14043483658"
                      className="flex-1 flex items-center justify-center gap-2 border border-accent/30 text-accent px-5 py-3.5 text-xs font-body font-semibold tracking-widest uppercase rounded-sm hover:bg-accent/10 transition-all"
                    >
                      <MessageCircle size={16} /> Text Us
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
      <ContactFooter />
    </div>
  );
};

export default Booking;
