import { HeartHandshake, Sparkles, FlaskConical, Users, GraduationCap, HandHeart } from "lucide-react";

const areas = [
  { key: "care", label: "Care", icon: HeartHandshake, body: "Home & community-based care." },
  { key: "wellness", label: "Wellness", icon: Sparkles, body: "Integrative wellness & longevity." },
  { key: "lab", label: "Lab", icon: FlaskConical, body: "Laboratory & specimen collection." },
  { key: "staffing", label: "Staffing", icon: Users, body: "Healthcare workforce solutions." },
  { key: "education", label: "Education", icon: GraduationCap, body: "Training & career pathways." },
  { key: "community", label: "Community", icon: HandHeart, body: "Community impact initiatives." },
];

const OneEcosystemSection = () => (
  <section className="bg-section-light py-16 md:py-24 px-5 sm:px-6 md:px-12">
    <div className="max-w-6xl mx-auto">
      <div className="max-w-3xl">
        <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-primary mb-4">
          One Healthcare Ecosystem
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-light text-foreground leading-tight">
          Multiple services. One connected vision for healthier communities.
        </h2>
        <p className="font-body text-base text-foreground/70 leading-relaxed mt-6">
          CelluRae Health brings together complementary healthcare organizations, services,
          workforce solutions, education and community initiatives within one interconnected
          ecosystem.
        </p>
        <p className="font-body text-base text-foreground/70 leading-relaxed mt-4">
          Our model is designed around a simple belief: healthcare works better when the pieces
          work together.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-border rounded-2xl overflow-hidden border border-border">
        {areas.map(({ key, label, icon: Icon, body }) => (
          <div key={key} className="bg-background px-5 py-7 md:py-9 text-center">
            <Icon className="mx-auto text-primary" size={26} strokeWidth={1.25} />
            <p className="font-body text-[11px] tracking-[0.22em] uppercase text-foreground mt-4">
              {label}
            </p>
            <p className="font-body text-xs text-foreground/55 leading-relaxed mt-2">{body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default OneEcosystemSection;
