import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import DigitalGuidesGrid, { useDigitalProducts } from "@/components/DigitalGuidesGrid";

const DigitalGuidesSection = () => {
  const { products } = useDigitalProducts();
  if (products.length === 0) return null;

  return (
    <section className="relative py-20 md:py-28 px-5 sm:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="text-[10px] uppercase tracking-[0.4em] text-primary/70 mb-4">Digital Protocols</div>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
            Sacred Practices, <span className="text-gradient-gold italic">Beautifully Distilled</span>
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto font-body text-sm md:text-base">
            A curated collection of wellness rituals — instantly downloadable, designed to elevate every chapter of your transformation.
          </p>
        </motion.div>

        <DigitalGuidesGrid variant="section" limit={3} />

        <div className="text-center mt-12">
          <Link to="/guides" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-primary hover:text-primary/80 transition-colors">
            Enter the Library <ArrowRight size={14}/>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DigitalGuidesSection;
