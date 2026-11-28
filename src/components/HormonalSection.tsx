import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import hormonalImage from "@/assets/hormonal-couple.jpg";

const HormonalSection = () => {
  return (
    <section className="py-14 sm:py-20 md:py-28 px-5 sm:px-6 md:px-12 lg:px-20 relative">
      <div className="absolute inset-0 bg-section-blush" />
      <div className="absolute top-0 left-0 w-[200px] md:w-[400px] h-[200px] md:h-[400px] rounded-full bg-lavender/8 blur-[120px]" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
            <div className="rounded-2xl overflow-hidden glow-lavender shadow-xl">
              <img
                src={hormonalImage}
                alt="Confident woman representing vitality and balance"
                loading="lazy"
                width={1024}
                height={1024}
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <p className="text-accent font-body text-xs tracking-[0.3em] uppercase mb-4">Hormonal Support</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl light-section-text mb-5 md:mb-6 leading-tight">
              Beyond Weight Loss —{" "}
              <span className="italic text-accent">Supporting Your Body at Every Stage</span>
            </h2>
            <p className="light-section-text-muted font-body text-base leading-relaxed mb-4">
              As the body evolves, so should your care. Our protocols support hormonal
              balance, energy, and long-term vitality — designed to help you thrive at
              every chapter.
            </p>
            <p className="light-section-text-muted font-body text-sm leading-relaxed mb-6 md:mb-8">
              From perimenopause to post-menopause, we address hot flashes, mood shifts, sleep disruption,
              and metabolic changes with personalized lifestyle protocols that work with your body's natural rhythms.
            </p>
            <Link
              to="/services/hormonal-balance"
              className="inline-block border-2 border-accent/50 text-accent px-6 sm:px-8 py-3.5 text-xs font-body font-semibold tracking-widest uppercase rounded-sm hover:bg-accent/10 transition-all"
            >
              Learn More
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HormonalSection;
