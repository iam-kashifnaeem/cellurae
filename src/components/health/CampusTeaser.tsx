import { Link } from "react-router-dom";
import campus from "@/assets/health-campus-vision.jpg";

const CampusTeaser = () => (
  <section className="bg-section-light py-20 md:py-28 px-5 sm:px-6 md:px-12">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <div className="rounded-2xl overflow-hidden shadow-soft border border-border">
        <img
          src={campus}
          alt="Architectural visualization of the envisioned CelluRae Health Campus"
          width={1600}
          height={1008}
          loading="lazy"
          className="w-full h-auto"
        />
      </div>
      <div>
        <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-primary mb-4">
          Our Vision for the Future
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-light text-foreground leading-tight">
          One Destination. An Ecosystem of Care.
        </h2>
        <p className="font-body text-base text-foreground/70 leading-relaxed mt-6">
          Imagine a place where healthcare, wellness, workforce development, diagnostics,
          education and community resources exist within one coordinated environment. Our long-term
          vision is to develop a multidisciplinary healthcare campus that brings complementary
          services together while preserving the professional, clinical, privacy, licensing and
          regulatory standards required within each discipline.
        </p>
        <p className="font-body text-xs tracking-[0.16em] uppercase text-muted-foreground mt-5">
          Our long-term vision — this campus does not currently exist.
        </p>
        <Link
          to="/vision"
          className="inline-block mt-8 bg-gradient-gold text-primary-foreground px-8 py-4 text-xs font-body font-bold tracking-[0.18em] uppercase rounded-sm hover:opacity-90 transition-opacity"
        >
          Explore Our Vision
        </Link>
      </div>
    </div>
  </section>
);

export default CampusTeaser;
