import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import PageBackBar from "@/components/PageBackBar";
import ContactFooter from "@/components/ContactFooter";
import LeadForm from "@/components/LeadForm";
import SEO from "@/components/SEO";
import {
  Brain,
  Wind,
  Sparkles,
  Leaf,
  HeartPulse,
  Flower2,
  Activity,
  Sun,
  Compass,
  ArrowRight,
  BookOpen,
  Users,
  ChevronDown,
} from "lucide-react";
import integrativeImg from "@/assets/integrative-breathwork.jpg";
import integrativeMeditationImg from "@/assets/integrative-meditation.jpg";

const modalities = [
  { icon: Activity, title: "Biofeedback", desc: "Use your body's own signals — heart rate variability, breath, tension — to retrain the nervous system toward calm and resilience." },
  { icon: Brain, title: "Hypnotherapy", desc: "Guided, evidence-informed hypnotherapy to support habit change, stress relief, sleep, and inner alignment." },
  { icon: Compass, title: "Neuro-Linguistic Programming (NLP)", desc: "Reframe limiting thought patterns and install supportive language, beliefs, and behaviors that compound over time." },
  { icon: Flower2, title: "Aromatherapy", desc: "Therapeutic-grade essential oil protocols for mood, sleep, focus, hormonal balance, and energetic clearing." },
  { icon: Leaf, title: "Herbal Wellness", desc: "Adaptogenic and traditional herbal education to support stress, sleep, immunity, hormones, and longevity." },
  { icon: Sparkles, title: "Holistic Nutrition", desc: "Whole-food, anti-inflammatory, and intuitive nutrition rooted in lifestyle — not diet culture." },
  { icon: Wind, title: "Breathwork", desc: "Functional and transformational breathwork to regulate the nervous system, expand energy, and clear stuck emotion." },
  { icon: HeartPulse, title: "Mind-Body Wellness", desc: "Bridging psychology, physiology, and lifestyle so what you feel, think, and do all move in the same direction." },
  { icon: Sun, title: "Stress Management", desc: "Practical, daily nervous-system tools so you can stop white-knuckling your life and start regulating it." },
];

const lifeStack = [
  { title: "Lifestyle Optimization", desc: "Sleep, light, movement, recovery, environment, and rhythm — the unsexy levers that change everything." },
  { title: "Wellness Transformation", desc: "Multi-month, structured wellness journeys for women ready for more than another quick fix." },
  { title: "Consciousness & Personal Development", desc: "Identity work, meaning-making, and the inner shift that makes the outer change stick." },
];

const faqs = [
  {
    q: "What is integrative wellness, exactly?",
    a: "Integrative wellness blends evidence-informed modalities — like biofeedback, breathwork, hypnotherapy, NLP, aromatherapy, herbal wellness, holistic nutrition, and mind-body practices — into one personalized lifestyle plan. It's not 'alternative vs. conventional.' It's whole-person.",
  },
  {
    q: "Who is this for?",
    a: "Women 35+ who feel like they've optimized the outside — workouts, supplements, skincare — and now want to work on the inside. Stress, sleep, nervous system, mindset, lifestyle, and longevity.",
  },
  {
    q: "Do I need a medical diagnosis to start?",
    a: "No. Integrative wellness is education, coaching, and lifestyle-based. It complements — but does not replace — care from your licensed providers.",
  },
  {
    q: "How is this different from regular wellness coaching?",
    a: "Coaching focuses on goals, habits, and accountability. Integrative wellness adds mind-body modalities (breathwork, biofeedback, hypnotherapy, NLP, aromatherapy, herbal wellness) so the change happens at the nervous-system and identity level — not just the to-do list.",
  },
  {
    q: "Can integrative wellness be combined with laboratory or physician-guided services?",
    a: "Yes. Many clients pair integrative wellness with our Laboratory Services for baseline data, and with our Advanced Wellness Options for physician-guided clinical support.",
  },
];

const IntegrativeWellness = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Integrative Wellness — Biofeedback, Hypnotherapy, NLP, Breathwork & Herbal Wellness"
        description="CelluRae's flagship Integrative Wellness program: biofeedback, hypnotherapy, NLP, aromatherapy, herbal wellness, holistic nutrition, breathwork, mind-body wellness, stress management, and lifestyle optimization for whole-person longevity."
        path="/integrative-wellness"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Integrative Wellness",
          provider: { "@type": "Organization", name: "CelluRae" },
          areaServed: "US",
          description:
            "Integrative wellness services combining biofeedback, hypnotherapy, NLP, aromatherapy, herbal wellness, holistic nutrition, breathwork, mind-body wellness, stress management, lifestyle optimization, wellness transformation, and consciousness & personal development.",
          serviceType: [
            "Biofeedback",
            "Hypnotherapy",
            "Neuro-Linguistic Programming",
            "Aromatherapy",
            "Herbal Wellness",
            "Holistic Nutrition",
            "Breathwork",
            "Mind-Body Wellness",
            "Stress Management",
            "Lifestyle Optimization",
          ],
        }}
      />
      <Navbar />
      <PageBackBar fallback="/services" crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Integrative Wellness" }]} />

      {/* Hero */}
      <section className="pt-6 sm:pt-8 pb-12 px-5 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-deep" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-lavender/8 blur-[150px]" />
        <div className="max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">Flagship Service · Integrative Wellness</p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-5 leading-tight">
              Whole-Person Wellness for{" "}
              <span className="text-gradient-gold italic">Body, Mind & Lifestyle</span>
            </h1>
            <p className="text-foreground/55 font-body text-base leading-relaxed mb-6">
              Biofeedback, hypnotherapy, NLP, aromatherapy, herbal wellness, holistic nutrition,
              breathwork, and mind-body practices — woven into one personalized longevity plan.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/booking?source=integrative-wellness&interest=Integrative%20Wellness"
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
            <img src={integrativeImg} alt="Integrative wellness — mind-body, breathwork, herbal wellness" loading="lazy" className="w-full aspect-[4/3] object-cover object-top" />
          </motion.div>
        </div>
      </section>

      {/* Modalities grid */}
      <section className="py-14 sm:py-20 px-5 sm:px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-3">Our Modalities</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-3">
              Nine Disciplines, <span className="text-gradient-gold italic">One Integrated Plan</span>
            </h2>
            <p className="text-foreground/55 font-body text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              We don't bolt modalities together. We weave them into a wellness experience built around your nervous system,
              your lifestyle, and your goals.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {modalities.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="p-6 rounded-2xl border border-border/30 bg-card/40 hover:border-primary/30 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-primary/15 flex items-center justify-center mb-4">
                  <m.icon size={20} className="text-primary" />
                </div>
                <h3 className="font-display text-lg text-foreground mb-2">{m.title}</h3>
                <p className="text-foreground/55 font-body text-sm leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial image band */}
      <section className="px-5 sm:px-6">
        <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden border border-border/30">
          <img
            src={integrativeMeditationImg}
            alt="Quiet meditation moment inside a CelluRae integrative wellness suite"
            loading="lazy"
            width={1280}
            height={960}
            className="w-full aspect-[16/10] object-cover object-top"
          />
        </div>
      </section>

      {/* Lifestyle stack */}
      <section className="py-14 sm:py-20 px-5 sm:px-6 bg-card/20">

        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-3">The Lifestyle Layer</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground">
              Beyond Modalities — <span className="text-gradient-gold italic">A New Way of Living</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {lifeStack.map((s) => (
              <div key={s.title} className="p-6 rounded-2xl border border-primary/15 bg-background/40">
                <h3 className="font-display text-lg text-foreground mb-2">{s.title}</h3>
                <p className="text-foreground/55 font-body text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO content block */}
      <section className="py-14 px-5 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-4">
            What Integrative Wellness Means at CelluRae
          </h2>
          <div className="space-y-4 text-foreground/65 font-body text-sm sm:text-base leading-relaxed">
            <p>
              Integrative wellness is the next evolution beyond fragmented self-care. Instead of stacking unrelated
              tactics — a supplement here, a meditation app there, a juice cleanse next month — we design one cohesive,
              personalized plan that honors the body, mind, lifestyle, and energetic systems as a single ecosystem.
            </p>
            <p>
              CelluRae's flagship Integrative Wellness offering blends <strong className="text-foreground/85">biofeedback,
              hypnotherapy, NLP, aromatherapy, herbal wellness, holistic nutrition, breathwork, mind-body wellness, and
              stress management</strong> with structured lifestyle optimization. The result is a wellness foundation that
              supports hormones, energy, recovery, sleep, mood, and long-term longevity — naturally and sustainably.
            </p>
            <p>
              Pair Integrative Wellness with our <Link to="/laboratory-services" className="text-primary hover:underline">Laboratory Services</Link> for
              data-informed personalization, or with our <Link to="/advanced-wellness" className="text-primary hover:underline">Advanced Wellness Options</Link> for
              physician-guided clinical pathways. Many of our most successful members combine all three.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 sm:py-20 px-5 sm:px-6 bg-card/20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-3">Frequently Asked</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground">
              Common <span className="text-gradient-gold italic">Questions</span>
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={i} className="border border-border/30 rounded-xl bg-background/40 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-base sm:text-lg text-foreground">{f.q}</span>
                    <ChevronDown size={18} className={`text-primary shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open && (
                    <div className="px-5 pb-5 text-foreground/60 font-body text-sm leading-relaxed">{f.a}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lead form */}
      <section className="py-14 sm:py-20 px-5 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-3">Start the Conversation</p>
            <h2 className="font-display text-2xl sm:text-3xl text-foreground">
              Begin Your <span className="text-gradient-gold italic">Integrative Journey</span>
            </h2>
            <p className="text-foreground/55 font-body text-sm mt-3">
              Tell us where you are and what you're hoping to shift — we'll follow up with a personalized starting point.
            </p>
          </div>
          <LeadForm
            interestType="Integrative Wellness"
            source="integrative-wellness-page"
            title="Integrative Wellness Inquiry"
            description="Share your goals — stress, sleep, hormones, energy, mindset, or all of it."
            goalLabel="What would you like to work on?"
            goalPlaceholder="E.g. nervous-system regulation, hormonal balance, breathwork, hypnotherapy for habits…"
            submitLabel="Request Information"
          />
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4 text-center">
            <Link to="/community" className="inline-flex items-center justify-center gap-2 text-primary text-xs font-body font-bold tracking-widest uppercase hover:underline">
              <Users size={14} /> Join Community <ArrowRight size={13} />
            </Link>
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

export default IntegrativeWellness;
