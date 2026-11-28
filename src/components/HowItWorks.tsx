import { motion } from "framer-motion";

const steps = [
  { number: "01", title: "Wellness Consultation", desc: "We learn about your goals, history, and lifestyle to build a wellness plan that truly fits you — not a one-size-fits-all program." },
  { number: "02", title: "Personalized Protocol", desc: "Based on your consultation, we design an expert-guided wellness protocol with targeted nutrition, lifestyle routines, and ongoing coaching." },
  { number: "03", title: "Transformation", desc: "With continuous support and adaptive guidance, your routines begin to shift — more energy, confidence, and lasting results you can feel." },
];

const HowItWorks = () => {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-dark-to-light" />
      <div className="max-w-5xl mx-auto relative z-10 px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-16"
        >
          <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">How It Works</p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground">
            Your Journey, <span className="text-gradient-gold italic">Simplified</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center relative"
            >
              <div className="text-gradient-gold font-display text-4xl sm:text-5xl md:text-6xl font-light mb-4">
                {step.number}
              </div>
              <div className="gold-divider w-12 mx-auto mb-4" />
              <h3 className="font-display text-lg sm:text-xl text-foreground mb-3">{step.title}</h3>
              <p className="text-foreground/50 font-body text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
