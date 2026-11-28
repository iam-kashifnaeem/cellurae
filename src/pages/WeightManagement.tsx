import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import PageBackBar from "@/components/PageBackBar";
import ContactFooter from "@/components/ContactFooter";
import LeadForm from "@/components/LeadForm";
import SEO from "@/components/SEO";
import { Activity, Apple, Users, HeartPulse, Sparkles, ArrowRight, BookOpen } from "lucide-react";
import weightImg from "@/assets/weight-loss-woman.jpg";

const pillars = [
  { icon: Apple, title: "Nutrition Education", desc: "Lifestyle-based eating frameworks that nourish hormones, metabolism, and longevity." },
  { icon: Activity, title: "Healthy Habit Formation", desc: "Practical, sustainable wellness habits designed to compound over time." },
  { icon: HeartPulse, title: "Hormonal Influences on Weight", desc: "Understand how hormones shape metabolism, cravings, energy, and body composition." },
  { icon: Sparkles, title: "Metabolic Wellness", desc: "Whole-body wellness education to support energy, recovery, and metabolic balance." },
  { icon: Users, title: "Accountability & Community Support", desc: "Weekly touchpoints and a private community of women on the same journey." },
];

const WeightManagement = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Weight Management & Metabolic Wellness — CelluRae"
        description="Lifestyle-based weight management, nutrition education, hormonal wellness, metabolic support, and accountability — designed for sustainable transformation."
        path="/weight-management"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Weight Management & Metabolic Wellness",
          provider: { "@type": "Organization", name: "CelluRae" },
          areaServed: "US",
          description:
            "Lifestyle-based weight management combining nutrition education, healthy habit formation, hormonal wellness, metabolic education, and community accountability.",
        }}
      />
      <Navbar />
      <PageBackBar fallback="/services" crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Weight Management" }]} />

      {/* Hero */}
      <section className="pt-6 sm:pt-8 pb-12 px-5 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-deep" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-lavender/8 blur-[150px]" />
        <div className="max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">Weight Management & Metabolic Wellness</p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-5 leading-tight">
              Sustainable Weight Wellness,{" "}
              <span className="text-gradient-gold italic">Without the Diet Cycle</span>
            </h1>
            <p className="text-foreground/55 font-body text-base leading-relaxed mb-6">
              Lifestyle-based weight management built on nutrition education, hormonal wellness,
              metabolic support, healthy-habit formation, and a community that keeps you accountable.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/booking?source=weight-management&interest=Weight%20Management"
                className="text-center bg-gradient-gold text-primary-foreground px-6 py-3.5 text-xs font-body font-bold tracking-widest uppercase rounded-sm hover:opacity-90 glow-gold"
              >
                Book Consultation
              </Link>
              <Link
                to="/community"
                className="text-center border border-primary/40 text-primary px-6 py-3.5 text-xs font-body font-bold tracking-widest uppercase rounded-sm hover:bg-primary/10"
              >
                Join Community
              </Link>
              <Link
                to="/resources"
                className="text-center border border-border text-foreground/70 px-6 py-3.5 text-xs font-body font-bold tracking-widest uppercase rounded-sm hover:bg-card/40"
              >
                Explore Digital Products
              </Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl overflow-hidden glow-lavender">
            <img src={weightImg} alt="Woman thriving through sustainable weight wellness" loading="lazy" className="w-full aspect-[4/3] object-cover object-top" />
          </motion.div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-14 sm:py-20 px-5 sm:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-3">What's Included</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground">
              Built for <span className="text-gradient-gold italic">Lasting Results</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-2xl border border-border/30 bg-card/40"
              >
                <div className="w-11 h-11 rounded-full bg-primary/15 flex items-center justify-center mb-4">
                  <p.icon size={20} className="text-primary" />
                </div>
                <h3 className="font-display text-lg text-foreground mb-2">{p.title}</h3>
                <p className="text-foreground/55 font-body text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="py-14 sm:py-20 px-5 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-3">The Journey</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground">
              Sustainable Lifestyle <span className="text-gradient-gold italic">Transformation</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { step: "01", title: "Understand Your Body", desc: "We start with where you are — energy, sleep, stress, hormones, and daily patterns." },
              { step: "02", title: "Build the Foundation", desc: "Nutrition education and realistic habits that fit your actual life, not a rigid plan." },
              { step: "03", title: "Stay Accountable", desc: "Weekly touchpoints, coaching, and a private community that keeps momentum alive." },
              { step: "04", title: "Sustain the Change", desc: "Habits that hold once the program ends — no rebound, no restarting every January." },
            ].map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-2xl border border-border/30 bg-card/40"
              >
                <p className="font-display text-2xl text-primary mb-3">{s.step}</p>
                <h3 className="font-display text-lg text-foreground mb-2">{s.title}</h3>
                <p className="text-foreground/55 font-body text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO content block */}
      <section className="py-12 px-5 sm:px-6 bg-card/20">
        <div className="max-w-4xl mx-auto prose-invert">
          <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-4">A Lifestyle Approach to Weight Wellness</h2>
          <p className="text-foreground/60 font-body text-sm sm:text-base leading-relaxed mb-4">
            CelluRae's weight management program is built around <strong className="text-foreground/80">lifestyle optimization</strong>,
            not deprivation. We combine nutrition education, hormonal wellness, metabolic support, and
            community accountability so women 35+ can build a healthier relationship with their body — and
            see results that actually last.
          </p>
          <p className="text-foreground/60 font-body text-sm sm:text-base leading-relaxed mb-4">
            There are no quick fixes here and no one-size-fits-all meal plans. Instead, you learn how your
            metabolism, hormones, sleep, and stress interact — and how small, repeatable changes compound into
            lasting transformation. Pairing the program with{" "}
            <Link to="/laboratory-services" className="text-primary hover:underline">laboratory testing</Link> and{" "}
            <Link to="/integrative-wellness" className="text-primary hover:underline">integrative wellness</Link>{" "}
            gives you the full picture of what your body actually needs.
          </p>
        </div>
      </section>


      {/* Inquiry form */}
      <section className="py-14 sm:py-20 px-5 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-3">Start Your Journey</p>
            <h2 className="font-display text-2xl sm:text-3xl text-foreground">
              Ready to <span className="text-gradient-gold italic">Get Started?</span>
            </h2>
            <p className="text-foreground/55 font-body text-sm mt-3">
              Share a little about your goals and our team will be in touch.
            </p>
          </div>
          <LeadForm
            interestType="Weight Management"
            source="weight-management-page"
            title="Weight Management Inquiry"
            description="Tell us about your goals — nutrition, accountability, hormonal support, or all of it."
            goalLabel="What can we help with?"
            goalPlaceholder="E.g. lose 20 lbs sustainably, balance hormones, build better habits…"
            submitLabel="Request Information"
          />
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3 text-center">
            <Link to="/resources" className="inline-flex items-center justify-center gap-2 text-primary text-xs font-body font-bold tracking-widest uppercase hover:underline">
              <BookOpen size={14} /> Explore Digital Products <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      <ContactFooter />
    </div>
  );
};

export default WeightManagement;
