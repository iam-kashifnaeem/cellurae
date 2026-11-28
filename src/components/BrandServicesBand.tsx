import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const BrandServicesBand = () => {
  return (
    <section className="bg-section-plum py-16 md:py-24 px-5 sm:px-6">
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-gold-light mb-4">
          CELLURAE HEALTH
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-light mb-6 text-plum-foreground">
          Screening <span className="text-gold-light">·</span> Diagnostics{" "}
          <span className="text-gold-light">·</span> Wellness
        </h2>
        <p className="font-body text-sm md:text-base text-plum-foreground/70 max-w-2xl mx-auto leading-relaxed mb-8">
          Professional testing and specimen collection for individuals and
          businesses — supported by personalized wellness services that help you
          act on your results.
        </p>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-gold-light font-body text-sm tracking-wide uppercase border border-gold/40 rounded-full px-6 py-3 hover:bg-gold/10 transition-colors"
        >
          View Services <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
};

export default BrandServicesBand;
