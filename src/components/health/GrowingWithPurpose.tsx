import { Link } from "react-router-dom";

const stages = [
  {
    label: "Operating Organizations",
    body: "Established organizations within the CelluRae ecosystem currently serving individuals, families, healthcare professionals and organizations.",
  },
  {
    label: "Developing Services",
    body: "New wellness, laboratory, diagnostic, workforce and related capabilities being developed as appropriate infrastructure, partnerships, licensing and regulatory requirements are established.",
  },
  {
    label: "Future Vision",
    body: "The long-term CelluRae Health Campus vision — bringing multiple complementary services together within a coordinated physical environment.",
  },
];

const GrowingWithPurpose = () => (
  <section className="bg-background py-16 md:py-24 px-5 sm:px-6 md:px-12">
    <div className="max-w-6xl mx-auto">
      <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-primary mb-4">
        Growing With Purpose
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-light text-foreground max-w-2xl leading-tight">
        Deliberate, responsible expansion — clearly stated.
      </h2>

      <div className="mt-12 grid md:grid-cols-3 gap-8">
        {stages.map((s, i) => (
          <div key={s.label} className="border-t border-primary/30 pt-6">
            <span className="font-body text-[10px] tracking-[0.24em] text-primary/70">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-2xl text-foreground mt-3 mb-3 leading-snug">
              {s.label}
            </h3>
            <p className="font-body text-sm text-foreground/65 leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>

      <Link
        to="/ecosystem"
        className="inline-block mt-10 font-body text-xs tracking-[0.18em] uppercase text-primary border-b border-primary/40 hover:border-primary pb-1"
      >
        See What Is Operating Today →
      </Link>
    </div>
  </section>
);

export default GrowingWithPurpose;
