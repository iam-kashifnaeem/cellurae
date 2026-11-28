import { useState } from "react";
import { Loader2, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { leadSchema, saveInquiry } from "@/lib/inquirySubmission";
import { Button } from "@/components/ui/button";

type Interest =
  | "Community"
  | "Consultation"
  | "Products"
  | "Coaching"
  | "Laboratory"
  | "Advanced Wellness"
  | "Integrative Wellness"
  | "Nutrition"
  | "Hormonal Education"
  | "General"
  | "Wellness & Longevity"
  | "Weight Management"
  | "Digital Products";

interface LeadFormProps {
  interestType: Interest;
  source: string;
  title?: string;
  description?: string;
  goalLabel?: string;
  goalPlaceholder?: string;
  submitLabel?: string;
  successMessage?: string;
  compact?: boolean;
}

const LeadForm = ({
  interestType,
  source,
  title,
  description,
  goalLabel = "What can we help with?",
  goalPlaceholder = "Briefly describe your goals or questions…",
  submitLabel = "Submit Inquiry",
  successMessage = "Thank you — your inquiry has been received. Our team will follow up shortly.",
  compact = false,
}: LeadFormProps) => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", goal: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submissionKey] = useState(() => crypto.randomUUID());
  const [website, setWebsite] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const parsed = leadSchema.safeParse({ ...form, source, interest_type: interestType });
    if (!parsed.success) {
      toast.error("Please provide valid contact details and a brief inquiry.");
      return;
    }
    setSubmitting(true);
    try {
      await saveInquiry({ ...parsed.data, kind: "lead", website }, submissionKey);

      setSubmitted(true);
      toast.success("Inquiry received");
      setForm({ name: "", email: "", phone: "", goal: "" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-10 px-5 bg-gradient-card border border-primary/20 rounded-2xl">
        <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={28} className="text-primary" />
        </div>
        <h3 className="font-display text-xl text-foreground mb-3">Inquiry Received</h3>
        <p className="text-foreground/60 font-body text-sm max-w-sm mx-auto leading-relaxed">
          {successMessage}
        </p>
      </div>
    );
  }

  return (
    <div className={compact ? "" : "bg-card/40 border border-border/30 rounded-2xl p-5 sm:p-7"}>
      {title && (
        <h3 className="font-display text-xl sm:text-2xl text-foreground mb-2">{title}</h3>
      )}
      {description && (
        <p className="text-foreground/50 font-body text-sm mb-5 leading-relaxed">{description}</p>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="hidden" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} /></label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            maxLength={200}
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-secondary border border-border rounded-sm px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
            required
          />
          <input
            type="tel"
            maxLength={50}
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full bg-secondary border border-border rounded-sm px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
            required
          />
        </div>
        <input
          type="email"
          maxLength={200}
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full bg-secondary border border-border rounded-sm px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
          required
        />
        <div>
          <label className="block text-foreground/60 font-body text-xs tracking-widest uppercase mb-2">
            {goalLabel}
          </label>
          <textarea
            rows={4}
            maxLength={5000}
            placeholder={goalPlaceholder}
            value={form.goal}
            onChange={(e) => setForm({ ...form, goal: e.target.value })}
            className="w-full bg-secondary border border-border rounded-sm px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
            required
          />
        </div>
        <Button
          type="submit"
          disabled={submitting}
          className="w-full h-auto bg-gradient-gold text-primary-foreground py-4 text-sm font-body font-bold tracking-widest uppercase rounded-sm hover:opacity-90 transition-opacity glow-gold disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Submitting…
            </>
          ) : (
            submitLabel
          )}
        </Button>
      </form>
    </div>
  );
};

export default LeadForm;
