import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import PageBackBar from "@/components/PageBackBar";
import ContactFooter from "@/components/ContactFooter";
import LeadForm from "@/components/LeadForm";
import SEO from "@/components/SEO";
import {
  FlaskConical,
  TestTube,
  ClipboardCheck,
  Activity,
  Microscope,
  ShieldCheck,
  HeartPulse,
  Dna,
  ArrowRight,
  BookOpen,
  Users,
  ChevronDown,
} from "lucide-react";
import labImg from "@/assets/lab-phlebotomy.jpg";
import dnaImg from "@/assets/dna-testing-real.jpg";
import specimenImg from "@/assets/lab-specimen-collection.jpg";
import labReviewImg from "@/assets/lab-results-review.jpg";
import labModernImg from "@/assets/lab-professional-modern.jpg";

const labServices = [
  { icon: Dna, title: "DNA & Genetic Wellness Testing", desc: "Insights into how your genes influence metabolism, nutrition response, fitness potential, and longevity — so recommendations are truly personalized." },
  { icon: TestTube, title: "Specimen Collection", desc: "Coordinated blood, saliva, and other specimen collection through trusted licensed partners — convenient and discreet." },
  { icon: ClipboardCheck, title: "Health Screening Support", desc: "Guidance on which screenings to consider and when, based on your goals, age, and health history." },
  { icon: Activity, title: "Wellness Assessments", desc: "Comprehensive wellness intakes that translate lab data into clear, lifestyle-aligned next steps." },
  { icon: Microscope, title: "Biomarker Monitoring", desc: "Ongoing tracking of the markers that matter most for your wellness, hormones, metabolism, and longevity." },
  { icon: FlaskConical, title: "Laboratory Coordination", desc: "End-to-end coordination with labs — from order to results — so nothing slips through the cracks." },
  { icon: HeartPulse, title: "Health Optimization Testing", desc: "Advanced testing options for performance, recovery, hormonal wellness, and healthy aging." },
  { icon: ShieldCheck, title: "Preventive Wellness Screening", desc: "Stay ahead of risks. Identify imbalances early. Make wellness decisions from data, not guesswork." },
];

const faqs = [
  {
    q: "Does CelluRae run the lab tests in-house?",
    a: "CelluRae coordinates specimen collection and ordering through licensed laboratory partners. We provide wellness support, guidance, and interpretation in plain language — your medical provider remains responsible for diagnosis and treatment.",
  },
  {
    q: "Which biomarkers can I track?",
    a: "We support a wide range of options including hormonal panels, metabolic panels, vitamin and micronutrient levels, inflammation markers, thyroid, sex hormones, advanced longevity markers, and DNA/genetic wellness panels. We help you choose based on your goals.",
  },
  {
    q: "What is DNA & Genetic Wellness Testing?",
    a: "Genetic wellness testing analyzes how your DNA influences metabolism, nutrition response, fitness potential, and longevity factors. Results help us tailor recommendations that actually fit your biology rather than generic templates.",
  },
  {
    q: "How are results delivered?",
    a: "Results come directly from the laboratory through their secure portal. We then sit down with you in a wellness review session to translate the numbers into a clear, lifestyle-aligned plan.",
  },
  {
    q: "Do I need a referral?",
    a: "It depends on the test. Many wellness panels and genetic tests can be ordered through our partner network without a separate referral; some advanced clinical tests require physician oversight, which we can help coordinate.",
  },
  {
    q: "How do laboratory services fit with the rest of CelluRae?",
    a: "Lab data is the foundation for everything else. We routinely pair Laboratory Services with Integrative Wellness, Wellness Coaching, Hormonal Wellness, Weight Management, and Advanced Wellness programs so every recommendation is personalized.",
  },
];

const LaboratoryServices = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Laboratory Services — DNA Testing, Biomarker Testing, Health Screening & Wellness Assessments"
        description="CelluRae's flagship Laboratory Services: DNA and genetic wellness testing, specimen collection, health screening support, wellness assessments, biomarker monitoring, laboratory coordination, health optimization testing, and preventive wellness screening."
        path="/laboratory-services"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Laboratory Services",
          provider: { "@type": "Organization", name: "CelluRae" },
          areaServed: "US",
          description:
            "Laboratory services including DNA and genetic wellness testing, specimen collection, health screening support, wellness assessments, biomarker monitoring, laboratory coordination, health optimization testing, and preventive wellness screening.",
          serviceType: [
            "DNA and Genetic Wellness Testing",
            "Specimen Collection",
            "Health Screening Support",
            "Wellness Assessments",
            "Biomarker Monitoring",
            "Laboratory Coordination",
            "Health Optimization Testing",
            "Preventive Wellness Screening",
          ],
        }}
      />
      <Navbar />
      <PageBackBar fallback="/services" crumbs={[{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: "Lab Services" }]} />

      {/* Hero */}
      <section className="pt-6 sm:pt-8 pb-12 px-5 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-deep" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-lavender/8 blur-[150px]" />
        <div className="max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">Flagship Service · Laboratory Services</p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-5 leading-tight">
              Know Your Baselines.{" "}
              <span className="text-gradient-gold italic">Optimize What Matters.</span>
            </h1>
            <p className="text-foreground/55 font-body text-base leading-relaxed mb-6">
              DNA testing, specimen collection, biomarker monitoring, preventive screening, and full laboratory coordination —
              so every wellness decision you make is grounded in your own data.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/booking?source=laboratory-services&interest=Laboratory"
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
            <img src={labImg} alt="CelluRae laboratory and biomarker services" loading="lazy" className="w-full aspect-[4/3] object-cover object-top" />
          </motion.div>
        </div>
      </section>

      {/* Service grid */}
      <section className="py-14 sm:py-20 px-5 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-3">What We Offer</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground mb-3">
              Full-Service <span className="text-gradient-gold italic">Laboratory Support</span>
            </h2>
            <p className="text-foreground/55 font-body text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              From DNA wellness panels to single biomarker tests to comprehensive longevity workups — coordinated, monitored, and translated
              into a wellness plan you can actually use.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {labServices.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="p-6 rounded-2xl border border-border/30 bg-card/40 hover:border-primary/30 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-primary/15 flex items-center justify-center mb-4">
                  <s.icon size={20} className="text-primary" />
                </div>
                <h3 className="font-display text-lg text-foreground mb-2">{s.title}</h3>
                <p className="text-foreground/55 font-body text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Collection & lab gallery */}
      <section className="py-6 sm:py-10 px-5 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-3">How Collection Works</p>
            <h2 className="font-display text-2xl sm:text-3xl text-foreground">
              Coordinated, Labelled, <span className="text-gradient-gold italic">Tracked</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { src: specimenImg, t: "Specimen Collection", c: "Colour-coded tubes, barcoded specimen bags and saliva DNA kits — every sample labelled at the point of collection." },
              { src: labModernImg, t: "Licensed Lab Partners", c: "Samples are processed by trusted licensed laboratories using validated equipment." },
              { src: labReviewImg, t: "Results Review", c: "Your numbers translated into a clear, lifestyle-aligned wellness plan." },
            ].map((g) => (
              <figure key={g.t} className="rounded-2xl overflow-hidden border border-border/30 bg-card/40">
                <img src={g.src} alt={g.t} loading="lazy" className="w-full aspect-[4/3] object-cover object-top" />
                <figcaption className="p-5">
                  <h3 className="font-display text-lg text-foreground mb-1.5">{g.t}</h3>
                  <p className="text-foreground/55 font-body text-sm leading-relaxed">{g.c}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* DNA editorial image band */}
      <section className="px-5 sm:px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 items-center">
          <div className="rounded-2xl overflow-hidden border border-border/30">
            <img
              src={dnaImg}
              alt="DNA saliva collection kit used in CelluRae genetic wellness panels"
              loading="lazy"
              width={1280}
              height={960}
              className="w-full aspect-[4/3] object-cover object-top"
            />
          </div>
          <div>
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-3">DNA & Genetic Wellness</p>
            <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-3">
              Your Genes, <span className="text-gradient-gold italic">Translated</span>
            </h2>
            <p className="text-foreground/65 font-body text-sm sm:text-base leading-relaxed">
              A simple saliva sample unlocks insights into metabolism, nutrient response, fitness potential, hormonal
              pathways, and longevity markers — then we translate the data into a wellness plan your CelluRae team can
              actually execute with you.
            </p>
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="py-14 px-5 sm:px-6 bg-card/20">

        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl text-foreground mb-4">
            Why Lab Data Belongs at the Center of Your Wellness Plan
          </h2>
          <div className="space-y-4 text-foreground/65 font-body text-sm sm:text-base leading-relaxed">
            <p>
              You can't optimize what you don't measure. CelluRae's <strong className="text-foreground/85">Laboratory Services</strong> exist
              so every coaching call, every supplement decision, every hormonal protocol, and every lifestyle change is
              backed by your own real biomarker and genetic data — not a generic template.
            </p>
            <p>
              We coordinate <strong className="text-foreground/85">DNA and genetic wellness testing, specimen collection, health screening,
              wellness assessments, biomarker monitoring, laboratory coordination, health optimization testing, and preventive
              wellness screening</strong> through trusted licensed partners. Then we translate results into a clear
              wellness plan you can act on with your CelluRae team and your medical provider.
            </p>
            <p>
              Most members combine Laboratory Services with{" "}
              <Link to="/integrative-wellness" className="text-primary hover:underline">Integrative Wellness</Link>,{" "}
              <Link to="/services#coaching" className="text-primary hover:underline">Wellness Coaching</Link>, and{" "}
              <Link to="/advanced-wellness" className="text-primary hover:underline">Advanced Wellness Options</Link> —
              creating a complete data-driven longevity strategy.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 sm:py-20 px-5 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-3">Frequently Asked</p>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl text-foreground">
              Lab Services <span className="text-gradient-gold italic">Questions</span>
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={i} className="border border-border/30 rounded-xl bg-card/40 overflow-hidden">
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

      {/* Inquiry form */}
      <section className="py-14 sm:py-20 px-5 sm:px-6 bg-card/20">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-3">Request Lab Support</p>
            <h2 className="font-display text-2xl sm:text-3xl text-foreground">
              Get Started with <span className="text-gradient-gold italic">Laboratory Services</span>
            </h2>
            <p className="text-foreground/55 font-body text-sm mt-3">
              Tell us what kind of testing, DNA panel, or screening you're exploring — we'll respond with options and next steps.
            </p>
          </div>
          <LeadForm
            interestType="Laboratory"
            source="laboratory-services-page"
            title="Laboratory Services Inquiry"
            description="Hormones, metabolism, longevity markers, or a comprehensive workup — share what you're looking for."
            goalLabel="What kind of lab support are you seeking?"
            goalPlaceholder="E.g. DNA/genetic panel, hormonal panel, vitamin D, thyroid, comprehensive longevity screen, biomarker monitoring…"
            submitLabel="Request Lab Info"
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

export default LaboratoryServices;
