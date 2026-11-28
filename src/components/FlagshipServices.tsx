import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Brain, FlaskConical } from "lucide-react";
import integrativeImg from "@/assets/integrative-meditation.jpg";
import labImg from "@/assets/lab-phlebotomy.jpg";

const flagships = [
  {
    icon: Brain,
    eyebrow: "Flagship Service",
    title: "Integrative Wellness",
    desc: "Holistic, preventative, lifestyle-based care — biofeedback, hypnotherapy, NLP, aromatherapy, herbal wellness, breathwork, holistic nutrition, and mind-body practices designed to support the whole person.",
    points: ["Whole-person, root-cause approach", "Preventative & lifestyle-first", "Personalized modality stacking"],
    href: "/integrative-wellness",
    image: integrativeImg,
    alt: "Woman practicing guided meditation during an integrative wellness session",
  },
  {
    icon: FlaskConical,
    eyebrow: "Flagship Service",
    title: "Laboratory Services",
    desc: "DNA and genetic wellness testing, biomarker monitoring, preventive screening, specimen collection, and full laboratory coordination — so your wellness plan is guided by data, not guesswork.",
    points: ["DNA & genetic wellness panels", "Biomarker tracking over time", "Clear, translated results"],
    href: "/laboratory-services",
    image: labImg,
    alt: "Laboratory specimen collection for wellness biomarker testing",
  },
];

const FlagshipServices = () => {
  return (
    <section className="section-padding relative">
      <div className="absolute inset-0 bg-section-lavender" />
      <div className="max-w-6xl mx-auto relative z-10 px-5 sm:px-6">
        <div className="text-center mb-10 md:mb-14">
          <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-3">Our Flagship Services</p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground">
            Where CelluRae <span className="text-gradient-gold italic">Goes Deepest</span>
          </h2>
          <p className="text-foreground/55 font-body text-sm sm:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
            Integrative Wellness and Laboratory Services are the foundation of the CelluRae ecosystem —
            everything else we offer is built around them.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {flagships.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl overflow-hidden border border-primary/20 bg-card/40 flex flex-col"
            >
              <img src={f.image} alt={f.alt} loading="lazy" className="w-full aspect-[16/10] object-cover object-top" />
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
                    <f.icon size={18} className="text-primary" />
                  </div>
                  <span className="text-primary font-body text-[10px] tracking-[0.25em] uppercase">{f.eyebrow}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl text-foreground mb-3">{f.title}</h3>
                <p className="text-foreground/55 font-body text-sm leading-relaxed mb-5">{f.desc}</p>
                <ul className="space-y-2 mb-6">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-foreground/70 font-body text-sm">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  to={f.href}
                  className="mt-auto inline-flex items-center gap-2 text-primary font-body text-xs font-bold tracking-widest uppercase hover:underline"
                >
                  Explore {f.title} <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FlagshipServices;
