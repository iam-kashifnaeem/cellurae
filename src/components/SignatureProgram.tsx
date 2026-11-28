import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import glp1Image from "@/assets/metabolic-program.jpg";

const features = [
  "Personalized wellness plan tailored to your lifestyle",
  "Ongoing coaching & adjustments",
  "Adaptive guidance that evolves with you",
];

const SignatureProgram = () => {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-card" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-primary/5 blur-[150px]" />

      <div className="max-w-6xl mx-auto relative z-10 px-5 sm:px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="block"
          >
            <div className="rounded-2xl overflow-hidden glow-gold shadow-xl">
              <img
                src={glp1Image}
                alt="CelluRae Metabolic Reset wellness program"
                loading="lazy"
                width={1024}
                height={768}
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">Signature Program</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-5xl text-foreground mb-5 md:mb-6">
              The CelluRae{" "}
              <span className="text-gradient-gold italic">Metabolic Reset</span>
            </h2>
            <p className="text-foreground/60 font-body text-base md:text-lg leading-relaxed mb-4 max-w-xl">
              A premium, expert-guided program designed to support healthy weight, optimize metabolism,
              and restore confidence through personalized wellness protocols.
            </p>
            <p className="text-foreground/40 font-body text-sm leading-relaxed mb-8 md:mb-10 max-w-lg">
              Whether you're starting your transformation or breaking through a plateau, the Metabolic Reset
              provides a structured path with expert wellness coaching every step of the way.
            </p>

            <div className="gold-divider w-24 mb-8 md:mb-10" />

            <div className="flex flex-col gap-3 sm:gap-4 mb-8 md:mb-10">
              {features.map((f) => (
                <div key={f} className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Check size={13} className="text-primary" />
                  </div>
                  <span className="text-foreground/70 font-body text-sm">{f}</span>
                </div>
              ))}
            </div>

            <Link
              to="/booking"
              className="inline-block bg-gradient-gold text-primary-foreground px-8 sm:px-10 py-4 text-xs font-body font-bold tracking-widest uppercase rounded-sm hover:opacity-90 transition-opacity glow-gold w-full sm:w-auto text-center"
            >
              Start Your Program
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SignatureProgram;
