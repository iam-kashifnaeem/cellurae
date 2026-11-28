import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Users, CalendarCheck, Sparkles, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Users,
    number: "01",
    title: "Join the private community",
    description:
      "Secure your membership and gain instant access to our private wellness community, weekly live sessions, and lifestyle protocols.",
  },
  {
    icon: CalendarCheck,
    number: "02",
    title: "Book your complimentary consultation",
    description:
      "Schedule your 1:1 wellness consultation to align your goals with a personalized lifestyle roadmap.",
  },
  {
    icon: Sparkles,
    number: "03",
    title: "Begin your transformation journey",
    description:
      "Follow your guided protocols, join weekly sessions, and stay supported every step of the way.",
  },
];

const WhatHappensNext = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24 px-5 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-section-sage" />
      <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-primary/5 blur-[150px]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-14"
        >
          <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">
            Your Path
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-4">
            What Happens <span className="text-gradient-gold italic">Next</span>
          </h2>
          <p className="text-foreground/50 font-body text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            A clear, supported path from first step to lasting transformation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative rounded-2xl border border-border/30 bg-card/50 backdrop-blur-sm p-6 sm:p-7"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center">
                  <step.icon size={20} className="text-primary" />
                </div>
                <span className="font-display text-2xl text-foreground/20 italic">
                  {step.number}
                </span>
              </div>
              <h3 className="font-display text-lg sm:text-xl text-foreground mb-3">
                {step.title}
              </h3>
              <p className="text-foreground/50 font-body text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 border border-primary/40 text-primary px-6 sm:px-8 py-3.5 text-xs font-body font-semibold tracking-widest uppercase rounded-sm hover:bg-primary/10 transition-all"
          >
            Book Your Complimentary Consultation <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatHappensNext;
