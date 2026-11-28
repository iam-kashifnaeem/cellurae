import { pillars } from "@/data/ecosystem";

const PillarsGrid = () => (
  <section className="bg-section-light py-20 md:py-28 px-5 sm:px-6 md:px-12">
    <div className="max-w-6xl mx-auto">
      <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-primary mb-4">
        Core Pillars
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-light text-foreground max-w-2xl leading-tight">
        Six connected components of one healthcare ecosystem.
      </h2>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden">
        {pillars.map((p, i) => (
          <div key={p.key} className="bg-background p-7 md:p-8">
            <span className="font-body text-[10px] tracking-[0.24em] text-primary/70">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-display text-2xl text-foreground mt-3 mb-3 leading-snug">{p.name}</h3>
            <p className="font-body text-sm text-foreground/65 leading-relaxed">{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PillarsGrid;
