const fragments = [
  "Patients receive care in one place.",
  "Testing happens somewhere else.",
  "Families struggle to find qualified caregivers.",
  "Healthcare organizations face workforce shortages.",
  "Communities lack access to training and supportive services.",
];

const WhoWeAre = () => (
  <section className="bg-background py-20 md:py-28 px-5 sm:px-6 md:px-12">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
      <div>
        <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-primary mb-4">
          Who We Are
        </p>
        <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-light leading-tight text-foreground">
          Healthcare Works Better When the Pieces Work Together.
        </h2>
        <div className="gold-divider mt-8 max-w-xs" />
      </div>

      <div>
        <p className="font-body text-base text-foreground/70 leading-relaxed mb-6">
          Healthcare is often fragmented.
        </p>
        <ul className="space-y-3 mb-8">
          {fragments.map((f) => (
            <li key={f} className="flex gap-3 font-body text-base text-foreground/70 leading-relaxed">
              <span className="text-primary mt-[2px]">—</span>
              {f}
            </li>
          ))}
        </ul>
        <p className="font-display text-2xl md:text-3xl font-light text-foreground mb-5">
          CelluRae Health works differently.
        </p>
        <p className="font-body text-base text-foreground/70 leading-relaxed mb-4">
          We connect care, workforce, wellness, diagnostics, education and community support in one
          integrated healthcare ecosystem.
        </p>
        <p className="font-body text-base text-foreground/70 leading-relaxed">
          Instead of treating these challenges independently, our model creates pathways for each
          part of the ecosystem to strengthen the others.
        </p>
      </div>
    </div>
  </section>
);

export default WhoWeAre;
