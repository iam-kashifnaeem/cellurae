const values = [
  { name: "People", body: "Healthcare begins with people." },
  { name: "Science", body: "Innovation should be informed by evidence and responsible practice." },
  {
    name: "Opportunity",
    body: "Healthcare systems should create pathways for both those receiving care and those providing it.",
  },
  {
    name: "Longevity",
    body: "We build solutions designed for lasting health, stronger organizations and sustainable communities.",
  },
];

const PurposeValues = () => (
  <section className="bg-background py-20 md:py-28 px-5 sm:px-6 md:px-12">
    <div className="max-w-6xl mx-auto">
      <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-primary mb-4">
        About CelluRae Health
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-light text-foreground max-w-3xl leading-tight">
        To build healthcare systems where people, providers and communities have greater access to
        the resources they need to thrive.
      </h2>

      <div className="grid md:grid-cols-2 gap-10 mt-12">
        <div className="border-t border-primary/30 pt-6">
          <h3 className="font-display text-2xl text-foreground mb-3">Mission</h3>
          <p className="font-body text-base text-foreground/70 leading-relaxed">
            To connect care, workforce, wellness, diagnostics, education and community resources
            through an integrated healthcare ecosystem that improves access, strengthens healthcare
            capacity and supports healthier communities.
          </p>
        </div>
        <div className="border-t border-primary/30 pt-6">
          <h3 className="font-display text-2xl text-foreground mb-3">Vision</h3>
          <p className="font-body text-base text-foreground/70 leading-relaxed">
            To create a scalable model of integrated community healthcare where individuals can
            access coordinated services and healthcare professionals can access meaningful
            opportunities to learn, work and grow.
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
        {values.map((v) => (
          <div key={v.name} className="border border-border rounded-xl bg-card p-7">
            <h4 className="font-display text-xl text-foreground mb-2">{v.name}</h4>
            <p className="font-body text-sm text-foreground/65 leading-relaxed">{v.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PurposeValues;
