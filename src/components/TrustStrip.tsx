import { motion } from "framer-motion";
import { Shield, FlaskConical, HeartHandshake, TrendingUp } from "lucide-react";

const points = [
  { icon: Shield, label: "Personalized Protocols", desc: "Every wellness plan is built around your unique lifestyle and goals." },
  { icon: FlaskConical, label: "Advanced Wellness Solutions", desc: "Expert-guided lifestyle protocols designed for real results." },
  { icon: HeartHandshake, label: "Ongoing Support", desc: "Your wellness team adapts your guidance as your needs evolve." },
  { icon: TrendingUp, label: "Real, Lasting Results", desc: "Transformation that goes beyond the number on the scale." },
];

const TrustStrip = () => {
  return (
    <section className="relative py-12 md:py-24">
      <div className="absolute inset-0 bg-section-champagne" />
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-display text-lg sm:text-xl md:text-2xl italic light-section-text mb-8 md:mb-12 leading-relaxed"
        >
          Not another weight loss program.{" "}
          <span className="text-gradient-gold">A precision approach to wellness.</span>
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {points.map((point, i) => (
            <motion.div
              key={point.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-2 sm:gap-3"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-primary/40 flex items-center justify-center bg-primary/10">
                <point.icon size={20} className="text-primary" />
              </div>
              <p className="light-section-text font-body text-[11px] sm:text-xs tracking-widest uppercase font-semibold">
                {point.label}
              </p>
              <p className="light-section-text-muted font-body text-xs leading-relaxed">
                {point.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
