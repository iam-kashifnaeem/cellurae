import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-section-lavender" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-lavender/5 blur-[150px]" />
      <div className="max-w-3xl mx-auto text-center relative z-10 px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">About</p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-5 md:mb-6">
            The <span className="text-gradient-gold">CELLURAE</span> Vision
          </h2>
          <div className="gold-divider w-16 mx-auto mb-6 md:mb-8" />
          <p className="text-foreground/60 font-body text-base sm:text-lg leading-relaxed mb-4">
            CelluRae was created to redefine transformation through science, strategy, and
            elevated care. We believe every woman deserves a personalized path to her
            strongest, most confident self.
          </p>
          <p className="text-foreground/40 font-body text-sm sm:text-base leading-relaxed">
            Our approach combines modern wellness science with the warmth of personalized guidance —
            because real transformation requires both expertise and empathy. This is wellness, elevated.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
