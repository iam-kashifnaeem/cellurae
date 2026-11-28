import { Link } from "react-router-dom";

const categories = [
  "Government & Public Sector",
  "Healthcare Organizations",
  "Foundations & Philanthropy",
  "Workforce Development",
  "Educational Institutions",
  "Community Organizations",
  "Employers & Corporate Partners",
  "Research & Innovation",
];

const PartnershipsPreview = () => (
  <section className="bg-section-champagne py-16 md:py-24 px-5 sm:px-6 md:px-12">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16 items-start">
      <div>
        <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-primary mb-4">
          Partnerships
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-light text-foreground leading-tight">
          Building Healthier Communities Requires Collaboration.
        </h2>
        <p className="font-body text-base text-foreground/70 leading-relaxed mt-6">
          CelluRae Health welcomes opportunities to collaborate with government agencies, healthcare
          organizations, educational institutions, employers, foundations, community organizations
          and other mission-aligned partners.
        </p>
        <p className="font-body text-base text-foreground/70 leading-relaxed mt-4">
          Our ecosystem creates opportunities for collaboration across healthcare access, workforce
          development, healthy aging, wellness, education and community impact.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row gap-4">
          <Link
            to="/partnerships"
            className="bg-gradient-gold text-primary-foreground px-8 py-4 text-xs font-body font-bold tracking-[0.18em] uppercase rounded-sm hover:opacity-90 transition-opacity text-center"
          >
            Partner With CelluRae
          </Link>
          <Link
            to="/impact"
            className="border border-primary/40 text-primary px-8 py-4 text-xs font-body font-bold tracking-[0.18em] uppercase rounded-sm hover:bg-primary/10 transition-colors text-center"
          >
            Explore Our Impact
          </Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden border border-border">
        {categories.map((c) => (
          <div key={c} className="bg-background px-6 py-6">
            <p className="font-body text-[11px] tracking-[0.16em] uppercase text-foreground/75 leading-relaxed">
              {c}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PartnershipsPreview;
