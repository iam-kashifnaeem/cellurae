import { Link } from "react-router-dom";

const FinalCTA = () => (
  <section className="bg-section-plum py-16 md:py-24 px-5 sm:px-6 md:px-12">
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="font-display text-3xl md:text-4xl font-light text-plum-foreground leading-tight">
        Build a Healthier Tomorrow With Us.
      </h2>
      <p className="font-body text-base text-plum-foreground/75 leading-relaxed mt-6">
        Whether you are seeking services, building a healthcare career, representing an
        organization, supporting a community or exploring a strategic partnership, there is a place
        to connect within the CelluRae Health ecosystem.
      </p>
      <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/ecosystem"
          className="bg-gradient-gold text-primary-foreground px-8 py-4 text-xs font-body font-bold tracking-[0.18em] uppercase rounded-sm hover:opacity-90 transition-opacity"
        >
          Explore Our Ecosystem
        </Link>
        <Link
          to="/partnerships"
          className="border border-gold-light/60 text-plum-foreground px-8 py-4 text-xs font-body font-bold tracking-[0.18em] uppercase rounded-sm hover:bg-plum-foreground/10 transition-colors"
        >
          Partner With CelluRae
        </Link>
        <Link
          to="/contact"
          className="border border-plum-foreground/30 text-plum-foreground/85 px-8 py-4 text-xs font-body font-bold tracking-[0.18em] uppercase rounded-sm hover:bg-plum-foreground/10 transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </div>
  </section>
);

export default FinalCTA;
