const audiences = [
  {
    step: "01",
    title: "Individuals & Families",
    body: "Access care, wellness resources, diagnostic services and supportive programs as they become available throughout the ecosystem.",
  },
  {
    step: "02",
    title: "Healthcare Professionals",
    body: "Access employment opportunities, workforce resources, professional development and career pathways.",
  },
  {
    step: "03",
    title: "Healthcare Organizations",
    body: "Access staffing solutions, workforce support, collaborative opportunities and complementary healthcare resources.",
  },
  {
    step: "04",
    title: "Communities",
    body: "Benefit from stronger healthcare access, workforce pipelines, education, community partnerships and targeted initiatives.",
  },
];

const EcosystemFlow = () => (
  <section className="bg-section-champagne py-16 md:py-24 px-5 sm:px-6 md:px-12">
    <div className="max-w-6xl mx-auto">
      <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-primary mb-4">
        How Our Ecosystem Works
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-light text-foreground max-w-3xl leading-tight">
        Different people enter the ecosystem with different needs.
      </h2>
      <p className="font-body text-base text-foreground/70 leading-relaxed mt-6 max-w-3xl">
        Our goal is to create pathways that connect people, professionals, organizations and
        communities with appropriate resources and opportunities.
      </p>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
        {audiences.map((a) => (
          <div key={a.title} className="relative border-t border-primary/30 pt-6">
            <span className="font-body text-[10px] tracking-[0.24em] text-primary/70">{a.step}</span>
            <h3 className="font-display text-xl text-foreground mt-2 mb-2 leading-snug">
              {a.title}
            </h3>
            <p className="font-body text-sm text-foreground/65 leading-relaxed">{a.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default EcosystemFlow;
