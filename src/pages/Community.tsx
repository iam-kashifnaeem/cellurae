import Navbar from "@/components/Navbar";
import PageBackBar from "@/components/PageBackBar";
import ContactFooter from "@/components/ContactFooter";
import CommunitySection from "@/components/CommunitySection";
import WhatHappensNext from "@/components/WhatHappensNext";
import SEO from "@/components/SEO";
import { motion } from "framer-motion";
import { Users, BookOpen, Heart, Calendar, MessageCircle, Sparkles } from "lucide-react";

const benefits = [
  { icon: Users, title: "Wellness Support", desc: "A private space of like-minded women on a shared longevity journey." },
  { icon: Heart, title: "Accountability", desc: "Stay consistent with daily prompts and group encouragement." },
  { icon: BookOpen, title: "Education", desc: "Weekly lessons on hormones, nutrition, and lifestyle optimization." },
  { icon: Calendar, title: "Group Sessions", desc: "Live wellness sessions and Q&A with the CelluRae team." },
  { icon: Sparkles, title: "Wellness Resources", desc: "Protocols, recipes, and lifestyle templates updated regularly." },
  { icon: MessageCircle, title: "Community Access", desc: "Direct connection to coaches and a private member chat." },
];

const Community = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="CelluRae Community — Private Wellness Membership for Women"
        description="Join the CelluRae private wellness community for accountability, education, group sessions, and ongoing wellness support designed for women 35-65."
        path="/community"
      />
      <Navbar />
      <PageBackBar fallback="/" crumbs={[{ label: "Home", to: "/" }, { label: "Community" }]} />

      <section className="pt-6 sm:pt-8 pb-10 px-5 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-deep" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-lavender/8 blur-[170px]" />
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">Private Membership</p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-5 leading-tight">
              The CelluRae <span className="text-gradient-gold italic">Wellness Community</span>
            </h1>
            <p className="text-foreground/60 font-body text-base max-w-2xl mx-auto leading-relaxed">
              A premium, private space for women committed to wellness, longevity, and lifestyle
              transformation — with accountability, education, and ongoing support.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 px-5 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 rounded-2xl border border-border/30 bg-card/40"
              >
                <div className="w-11 h-11 rounded-full bg-primary/15 flex items-center justify-center mb-4">
                  <b.icon size={20} className="text-primary" />
                </div>
                <h3 className="font-display text-lg text-foreground mb-2">{b.title}</h3>
                <p className="text-foreground/50 font-body text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CommunitySection />
      <WhatHappensNext />
      <ContactFooter />
    </div>
  );
};

export default Community;
