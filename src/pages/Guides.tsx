import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import ContactFooter from "@/components/ContactFooter";

import DigitalGuidesGrid from "@/components/DigitalGuidesGrid";
import { motion } from "framer-motion";

const Guides = () => {
  useEffect(() => {
    document.title = "Digital Protocols — CelluRae";
  }, []);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section className="relative pt-32 md:pt-40 pb-12 px-5 sm:px-8">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative max-w-4xl mx-auto text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-[10px] uppercase tracking-[0.4em] text-primary/70 mb-4">Digital Protocols</div>
              <h1 className="font-display text-4xl md:text-6xl text-foreground mb-5">
                Curated Protocols for <span className="text-gradient-gold italic">Energy, Balance & Optimization</span>
              </h1>
              <p className="text-foreground/60 max-w-2xl mx-auto font-body">
                Step-by-step rituals crafted by our wellness experts — instantly downloadable protocols designed to elevate every chapter of your CelluRae journey.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="px-5 sm:px-8 pb-24">
          <DigitalGuidesGrid variant="page" />
        </section>

        <section className="max-w-3xl mx-auto px-5 sm:px-8 pb-20">
          <p className="text-foreground/40 text-xs italic text-center font-body leading-relaxed">
            CELLURAE provides wellness education, lifestyle guidance, and digital resources. For personalized guidance, you can{" "}
            <a
              href="/booking"
              className="text-primary hover:text-gold-light not-italic underline underline-offset-2 transition-colors"
            >
              book a consultation with our team
            </a>
            .
          </p>
        </section>
      </main>
      <ContactFooter />
    </div>
  );
};

export default Guides;
