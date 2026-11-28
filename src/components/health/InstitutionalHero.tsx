import { Link } from "react-router-dom";
import heroImage from "@/assets/health-hero-institution.jpg";
import heroMobile from "@/assets/health-hero-mobile.jpg";

const InstitutionalHero = () => {
  return (
    <section className="relative min-h-[86vh] lg:min-h-[88vh] flex items-start md:items-end overflow-hidden">
      <picture className="absolute inset-0">
        <source media="(min-width: 768px)" srcSet={heroImage} />
        <img
          src={heroMobile}
          alt="A physician, nurses, a caregiver with an older adult and a healthcare professional in a modern healthcare center"
          width={1024}
          height={1536}
          className="w-full h-full object-cover object-bottom md:object-center"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/95 via-charcoal/80 to-charcoal/25 md:bg-gradient-to-r md:from-charcoal/90 md:via-charcoal/70 md:to-charcoal/25" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-12 pt-24 md:pt-32 pb-16 md:pb-24">
        <p className="font-body text-[10px] sm:text-xs tracking-[0.32em] uppercase text-gold-light mb-4">
          CelluRae Health
        </p>

        <h1 className="font-display text-[1.9rem] leading-[1.15] sm:text-5xl lg:text-6xl font-light text-plum-foreground max-w-4xl">
          Building the Future of Integrated Community Healthcare
        </h1>

        <p className="mt-4 md:mt-5 font-body text-[11px] sm:text-base tracking-[0.16em] uppercase text-gold-light">
          Care · Science · Workforce · Wellness · Community
        </p>

        <p className="mt-4 font-body text-sm sm:text-base md:text-lg leading-relaxed text-plum-foreground/80 max-w-xl">
          An interconnected healthcare ecosystem supporting people, professionals, organizations
          and communities.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 sm:items-center">
          <Link
            to="/ecosystem"
            className="bg-gradient-gold text-primary-foreground px-8 py-3.5 md:py-4 text-xs font-body font-bold tracking-[0.18em] uppercase rounded-sm hover:opacity-90 transition-opacity text-center"
          >
            Explore Our Ecosystem
          </Link>
          <Link
            to="/partnerships"
            className="border border-gold-light/60 text-plum-foreground px-8 py-3.5 md:py-4 text-xs font-body font-bold tracking-[0.18em] uppercase rounded-sm hover:bg-plum-foreground/10 transition-colors text-center"
          >
            Partner With Us
          </Link>
        </div>

        <Link
          to="/vision"
          className="inline-block mt-5 font-body text-[11px] tracking-[0.18em] uppercase text-gold-light/90 border-b border-gold-light/40 hover:border-gold-light pb-1"
        >
          Our Vision →
        </Link>
      </div>
    </section>
  );
};

export default InstitutionalHero;
