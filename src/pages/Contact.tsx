import { HOURS_LINES, SERVICE_AREA } from "@/lib/businessHours";
import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import PageBackBar from "@/components/PageBackBar";
import ContactFooter from "@/components/ContactFooter";
import SEO from "@/components/SEO";
import LeadForm from "@/components/LeadForm";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Contact CelluRae — Wellness & Longevity Support"
        description="Reach the CelluRae wellness team. Email, phone, text, or submit a general inquiry for coaching, laboratory services, integrative wellness, or community support."
        path="/contact"
      />
      <Navbar />
      <PageBackBar fallback="/" crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]} />

      <section className="pt-6 sm:pt-8 pb-16 px-5 sm:px-6 relative">
        <div className="absolute inset-0 bg-gradient-deep" />
        <div className="absolute top-1/4 left-0 w-[300px] h-[300px] rounded-full bg-lavender/8 blur-[140px]" />
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <p className="text-primary font-body text-xs tracking-[0.3em] uppercase mb-4">Get In Touch</p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
              We're Here to <span className="text-gradient-gold italic">Support You</span>
            </h1>
            <p className="text-foreground/50 font-body text-base max-w-xl mx-auto">
              Questions about wellness coaching, laboratory services, community, or our advanced
              wellness options? Reach our team — we usually respond within 24 hours.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 mb-12">
            <a href="mailto:support@cellurae.com" className="p-5 rounded-2xl border border-border/30 bg-card/40 hover:border-primary/30 transition-colors flex flex-col items-center text-center">
              <Mail size={22} className="text-primary mb-3" />
              <p className="text-foreground/40 font-body text-xs tracking-widest uppercase mb-1">Email</p>
              <p className="text-foreground font-body text-sm">support@cellurae.com</p>
            </a>
            <a href="tel:+14043483658" className="p-5 rounded-2xl border border-border/30 bg-card/40 hover:border-primary/30 transition-colors flex flex-col items-center text-center">
              <Phone size={22} className="text-primary mb-3" />
              <p className="text-foreground/40 font-body text-xs tracking-widest uppercase mb-1">Call</p>
              <p className="text-foreground font-body text-sm">(404) 348-3658</p>
            </a>
            <a href="sms:+14043483658" className="p-5 rounded-2xl border border-border/30 bg-card/40 hover:border-primary/30 transition-colors flex flex-col items-center text-center">
              <MessageCircle size={22} className="text-primary mb-3" />
              <p className="text-foreground/40 font-body text-xs tracking-widest uppercase mb-1">Text</p>
              <p className="text-foreground font-body text-sm">(404) 348-3658</p>
            </a>
          </div>

          <div className="text-center mb-12 font-body text-sm text-muted-foreground space-y-1">
            <p className="text-foreground/40 text-xs tracking-widest uppercase mb-2">Business Hours</p>
            {HOURS_LINES.map((l) => <p key={l}>{l}</p>)}
            <p className="pt-2">{SERVICE_AREA}</p>
          </div>

          <div className="max-w-2xl mx-auto">
            <LeadForm
              interestType="General"
              source="contact-page"
              title="Send Us a Message"
              description="Tell us what you're looking for and our team will route your inquiry to the right specialist."
            />
          </div>
        </div>
      </section>

      <ContactFooter />
    </div>
  );
};

export default Contact;
