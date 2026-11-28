import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Leaf,
  FlaskConical,
  Brain,
  HeartPulse,
  Activity,
  Users,
  BookOpen,
  Dna,
  ArrowRight,
} from "lucide-react";

const pillars = [
  {
    icon: Brain,
    title: "Integrative Wellness",
    desc: "Flagship program — biofeedback, hypnotherapy, NLP, aromatherapy, herbal wellness, breathwork, and mind-body practices.",
    href: "/integrative-wellness",
    highlight: true,
  },
  {
    icon: FlaskConical,
    title: "Laboratory Services",
    desc: "Flagship program — specimen collection, biomarker monitoring, preventive screening, and full laboratory coordination.",
    href: "/laboratory-services",
    highlight: true,
  },
  {
    icon: Leaf,
    title: "Wellness Coaching & Lifestyle Optimization",
    desc: "Holistic wellness coaching, accountability, healthy-aging strategy, and sustainable habit design.",
    href: "/services#coaching",
  },
  {
    icon: HeartPulse,
    title: "Hormonal Wellness",
    desc: "Energy, vitality, hormonal balance, metabolism, and healthy aging — explained and supported.",
    href: "/services#hormonal",
  },
  {
    icon: Activity,
    title: "Weight Management & Metabolic Wellness",
    desc: "Lifestyle-based weight management, nutrition education, healthy habits, and accountability.",
    href: "/weight-management",
  },
  {
    icon: Users,
    title: "Community",
    desc: "A private circle of women supporting each other through every wellness milestone.",
    href: "/community",
  },
  {
    icon: BookOpen,
    title: "Digital Products",
    desc: "Self-paced wellness, nutrition, and longevity guides you can use on your own time.",
    href: "/resources",
  },
  {
    icon: Dna,
    title: "Advanced Wellness Options",
    desc: "Physician-guided weight, metabolic, hormonal, and longevity support programs.",
    href: "/advanced-wellness",
  },
];

const WellnessPillars = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-5 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-section-champagne" />
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-lavender/8 blur-[150px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">
            A Wellness, Integrative Health & Laboratory Services Company
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-4">
            Integrative Wellness & Laboratory Services{" "}
            <span className="text-gradient-gold italic">at the Core</span>
          </h2>
          <p className="text-foreground/50 font-body text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Two flagship programs — Integrative Wellness and Laboratory Services — supported by wellness coaching,
            hormonal wellness, weight management, community, digital products, and physician-guided
            advanced options. One platform for whole-person longevity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <Link
                to={p.href}
                className={`group block h-full p-6 rounded-2xl border transition-all ${
                  p.highlight
                    ? "border-primary/40 bg-primary/5 hover:border-primary/60"
                    : "border-border/30 bg-card/40 hover:border-primary/30"
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center mb-4 ${
                    p.highlight ? "bg-primary/20" : "bg-primary/10"
                  }`}
                >
                  <p.icon size={20} className="text-primary" />
                </div>
                <h3 className="font-display text-base text-foreground mb-2 leading-snug">{p.title}</h3>
                <p className="text-foreground/50 font-body text-sm leading-relaxed mb-4">
                  {p.desc}
                </p>
                <span className="inline-flex items-center gap-2 text-primary font-body text-[11px] tracking-widest uppercase group-hover:gap-3 transition-all">
                  Learn More <ArrowRight size={12} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WellnessPillars;
