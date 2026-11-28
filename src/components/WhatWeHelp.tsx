import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Star, Heart, Sparkles, Zap, Moon, Brain, Dna, ArrowRight } from "lucide-react";

const items = [
  { icon: Star, label: "Weight Loss & Metabolic Wellness", slug: "weight-loss", primary: true, desc: "Expert-guided lifestyle protocols for sustainable wellness and metabolic optimization.", badge: "Most Popular" },
  { icon: Heart, label: "Hormonal Wellness & Perimenopause", slug: "hormonal-balance", desc: "Lifestyle support to ease the transition and help you feel like yourself again.", badge: "Signature Care" },
  { icon: Sparkles, label: "Skin, Hair & Radiance", slug: "skin-hair-radiance", desc: "Advanced wellness routines for radiant skin, healthy hair, and natural glow.", badge: "Aesthetic Renewal" },
  { icon: Zap, label: "Energy & Vitality", slug: "energy-fatigue", desc: "Lifestyle and recovery support to help reclaim your natural vitality.", badge: "Performance Boost" },
  { icon: Moon, label: "Sexual Wellness", slug: "sexual-wellness", desc: "Discreet, science-inspired wellness guidance for desire and intimacy.", badge: "Vitality Enhancement" },
  { icon: Brain, label: "Cognitive Clarity", slug: "cognitive-clarity", desc: "Lifestyle strategies for sharper focus, memory, and mental performance.", badge: "Mental Optimization" },
  { icon: Dna, label: "Longevity & Cellular Wellness", slug: "longevity-cellular-health", desc: "Wellness routines that support healthy aging and long-term vitality.", badge: "Advanced Longevity" },
];

const WhatWeHelp = () => {
  return (
    <section className="py-14 sm:py-20 md:py-28 px-5 sm:px-6 md:px-12 lg:px-20 relative overflow-hidden" id="services">
      <div className="absolute inset-0 bg-section-lavender" />
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-lavender/10 blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[200px] md:w-[300px] h-[200px] md:h-[300px] rounded-full bg-primary/8 blur-[100px]" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-4 sm:mb-6"
        >
          <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">What We Help With</p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl light-section-text leading-tight">
            A New Standard in Body &{" "}
            <span className="text-gradient-gold italic">Wellness Optimization</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-14"
        >
          <p className="light-section-text-muted font-body text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Are you feeling low energy, stubborn weight gain, mood shifts, or poor sleep? 
            You're not broken — your body just needs the right support.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                to={`/services/${item.slug}`}
                className={`group block p-4 sm:p-5 rounded-xl border transition-all h-full ${
                  item.primary
                    ? "bg-primary/10 border-primary/30 hover:border-primary/50 hover:bg-primary/15 shadow-lg shadow-primary/5"
                    : "bg-white/60 border-border/20 hover:border-primary/30 hover:bg-white/80 shadow-sm"
                }`}
              >
                <span className="text-[10px] font-body tracking-[0.2em] uppercase text-primary/80 mb-2 block" style={{ fontFamily: '"Great Vibes", cursive', fontSize: '13px', letterSpacing: '0.05em', textTransform: 'none' }}>
                  {item.badge}
                </span>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${
                  item.primary ? "bg-primary/20" : "bg-lavender/10"
                }`}>
                  <item.icon size={18} className={item.primary ? "text-primary" : "light-section-text-muted"} />
                </div>
                <h3 className={`font-body text-sm tracking-wide mb-1 ${
                  item.primary ? "text-primary font-semibold" : "light-section-text font-medium"
                }`}>
                  {item.label}
                </h3>
                <p className="light-section-text-muted font-body text-xs leading-relaxed mb-3">
                  {item.desc}
                </p>
                <span className="flex items-center gap-1 text-primary/70 group-hover:text-primary font-body text-xs tracking-wider uppercase mt-auto group-hover:gap-2 transition-all">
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

export default WhatWeHelp;
