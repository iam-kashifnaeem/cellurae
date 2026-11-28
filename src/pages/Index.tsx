import { Link } from "react-router-dom";
import { ArrowRight, Building2, CalendarCheck, ClipboardCheck, FlaskConical, Landmark, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import ServiceGuide from "@/components/collection/ServiceGuide";
import ContactFooter from "@/components/ContactFooter";
import BrandServicesBand from "@/components/BrandServicesBand";
import SEO from "@/components/SEO";
import ServiceCards from "@/components/collection/ServiceCards";
import { Button } from "@/components/ui/button";
import hero from "@/assets/home-hero-premium.jpg";
import corporate from "@/assets/corporate-workforce-screening.jpg";
import labCollection from "@/assets/lab-phlebotomy.jpg";
import labSupplies from "@/assets/lab-specimen-collection.jpg";
import mobileCollection from "@/assets/mobile-collection-service.jpg";
import wellness from "@/assets/wellness-coaching-session.jpg";
import nutrition from "@/assets/nutrition-wholefoods.jpg";

const Eyebrow = ({ children, light = false }: { children: string; light?: boolean }) => (
  <div className="mb-5"><p className={`text-xs tracking-[0.25em] uppercase font-semibold mb-3 ${light ? "text-gold-light" : "text-purple"}`}>{children}</p><div className="gold-rule" /></div>
);

const steps = [
  { icon: CalendarCheck, title: "Request", text: "Choose your service and send a request in minutes." },
  { icon: ClipboardCheck, title: "Confirm", text: "Our team confirms requirements, identification and timing." },
  { icon: ShieldCheck, title: "Collect", text: "A professional, documented collection with care and discretion." },
];

const Index = () => (
  <div className="min-h-screen bg-background">
    <SEO title="CELLURAE HEALTH — Professional Testing & Screening. Personalized Service." description="Drug testing, DNA collections, fingerprinting, laboratory collection services, and workforce screening solutions for individuals and businesses." path="/" jsonLd={{ "@context": "https://schema.org", "@type": "Organization", name: "CELLURAE HEALTH", url: "https://www.cellurae.com", slogan: "Screening. Diagnostics. Wellness." }} />
    <Navbar />
    <main>
      {/* Hero */}
      <section className="photo-hero mt-[114px] sm:mt-[138px] md:mt-[158px] min-h-[640px] md:min-h-[720px] flex items-end md:items-center px-5 sm:px-8 pt-64 pb-12 md:py-24">
        <img src={hero} width={1920} height={1088} alt="Collection professional in plum scrubs welcoming a client in a bright collection room" className="photo-hero-img object-[70%_top] md:object-center" fetchPriority="high" />
        <div className="max-w-7xl mx-auto w-full">
          <div className="max-w-xl">
            <Eyebrow light>Screening · Diagnostics · Wellness</Eyebrow>
            <h1 className="font-display text-[34px] md:text-5xl lg:text-6xl text-plum-foreground leading-[1.08] mb-6">Professional Testing, Screening &amp; <span className="text-gold-light">Personalized Wellness</span></h1>
            <p className="text-base md:text-lg text-plum-foreground/90 leading-relaxed mb-8">Convenient laboratory services, workplace screening, DNA testing, fingerprinting and wellness solutions for individuals, businesses and organizations.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" variant="gold" className="rounded-full px-7 h-auto min-h-12 py-3"><Link to="/book" id="cta-home-hero-book">Book an Appointment<ArrowRight /></Link></Button>
              <Button asChild size="lg" variant="outline-light" className="rounded-full px-7 h-auto min-h-12 py-3"><Link to="/services" id="cta-home-hero-services">Explore Our Services</Link></Button>
            </div>
            <div className="mt-4"><Link to="/employers#inquiry" id="cta-home-hero-business" className="inline-flex min-h-11 items-center text-plum-foreground underline underline-offset-4">Open a Business Account →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-card border-b border-gold/30 px-5 py-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {steps.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4 items-start"><span className="rounded-full bg-lavender-soft p-3 text-purple"><Icon className="h-5 w-5" /></span><div><h3 className="font-display text-xl text-plum">{title}</h3><p className="text-sm text-muted-foreground">{text}</p></div></div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-section-lavender-soft py-16 md:py-24 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <Eyebrow>Our services</Eyebrow>
          <h2 className="font-display text-4xl md:text-5xl text-plum mb-4">Our Services</h2>
          <p className="text-muted-foreground mb-10 max-w-2xl">Choose a category to see services, what to bring and how to book.</p>
          <ServiceCards />
        </div>
      </section>

      {/* Weight Management & Wellness feature */}
      <section className="bg-section-sage py-16 md:py-24 px-5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-3">
            <img src={wellness} alt="Wellness coaching conversation" loading="lazy" className="w-full h-64 md:h-80 object-cover object-top rounded-2xl shadow-card" />
            <img src={nutrition} alt="Whole foods for nutrition education" loading="lazy" className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-card mt-8" />
          </div>
          <div>
            <Eyebrow>Weight Management &amp; Wellness</Eyebrow>
            <h2 className="font-display text-4xl text-plum mb-5">Understand Your Body. Transform Your Wellness.</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">Explore a personalized approach to weight management through genetic wellness insights, nutrition education and sustainable lifestyle support.</p>
            <p className="text-muted-foreground leading-relaxed mb-8"><strong className="text-foreground">Weight Management DNA Testing</strong> — laboratory-partner testing on selected traits linked to nutrition, metabolism and weight. Results are educational and do not diagnose conditions.</p>
            <div className="flex gap-3 flex-wrap"><Button asChild className="rounded-full px-6 min-h-11"><Link to="/book?service=weight-management-dna-testing" id="cta-home-book-weight-dna">Book Weight Management DNA Test</Link></Button><Button variant="outline" asChild className="rounded-full px-6 min-h-11"><Link to="/wellness" id="cta-home-explore-wellness">Explore Wellness Services</Link></Button></div>
          </div>
        </div>
      </section>

      {/* Corporate partnership */}
      <section className="bg-section-plum py-16 md:py-24 px-5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative"><img src={corporate} width={1600} height={1072} alt="Illustrative workforce screening coordination with an employer team" loading="lazy" className="w-full h-auto rounded-2xl shadow-card" /><div className="hidden md:block absolute -bottom-4 -right-4 w-full h-full border border-gold/50 rounded-2xl -z-10" /></div>
          <div>
            <Building2 className="text-gold-light mb-5" />
            <Eyebrow light>For employers</Eyebrow>
            <h2 className="font-display text-4xl text-plum-foreground mb-5">Workforce Screening Made Simple.</h2>
            <p className="text-plum-foreground/85 leading-relaxed mb-8">Streamline employee screening and specimen collection with convenient, coordinated services tailored to your organization.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild variant="gold" className="rounded-full px-6"><Link to="/employers#inquiry">Open a Business Account<ArrowRight /></Link></Button>
              <Button asChild variant="outline-light" className="rounded-full px-6"><Link to="/employers#inquiry">Request Corporate Pricing</Link></Button>
            </div>
          </div>
        </div>
      </section>

      {/* Laboratory collection */}
      <section className="bg-background py-16 md:py-24 px-5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <FlaskConical className="text-purple mb-4" />
            <Eyebrow>Mobile services</Eyebrow>
            <h2 className="font-display text-4xl text-plum mb-5">We Come to You.</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">Mobile blood draws, workplace screening and on-site employer collections across our King and Pierce County service area.</p>
            <div className="flex gap-3 flex-wrap"><Button asChild className="rounded-full px-6 min-h-11"><Link to="/book?service=mobile-collection" id="cta-home-request-mobile">Request Mobile Services<ArrowRight /></Link></Button><Button asChild variant="outline" className="rounded-full px-6 min-h-11"><Link to="/partners/laboratories" id="cta-home-lab-partnership">Laboratory Partnership</Link></Button></div>
          </div>
          <div className="order-1 md:order-2 grid grid-cols-5 gap-3">
            <img src={labCollection} alt="Professional laboratory specimen collection" loading="lazy" className="col-span-3 w-full h-72 md:h-96 object-cover object-top rounded-2xl shadow-card" />
            <img src={labSupplies} alt="Organized specimen collection supplies" loading="lazy" className="col-span-2 w-full h-72 md:h-96 object-cover rounded-2xl shadow-card mt-8" />
          </div>
        </div>
      </section>

      {/* Government */}
      <section className="photo-hero py-20 md:py-28 px-5">
        <img src={mobileCollection} alt="" aria-hidden="true" loading="lazy" className="photo-hero-img" />
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl bg-card/95 rounded-2xl p-8 md:p-10 border border-gold/30 shadow-card">
            <Landmark className="text-purple mb-4" />
            <Eyebrow>Government &amp; public sector</Eyebrow>
            <h2 className="font-display text-3xl md:text-4xl text-plum mb-4">Government &amp; Public Sector Screening Solutions.</h2>
            <p className="text-muted-foreground leading-relaxed mb-7">Screening and collection capabilities, mobile collection requests and employer account options for public agencies and government contractors.</p>
            <Button asChild className="rounded-full px-6"><Link to="/government" id="cta-home-government">Government Inquiry<ArrowRight /></Link></Button>
          </div>
        </div>
      </section>

      {/* AI service guide */}
      <section className="bg-section-lavender-soft py-16 px-5">
        <div className="max-w-3xl mx-auto"><Eyebrow>Not sure which service?</Eyebrow><ServiceGuide /></div>
      </section>

      {/* Final CTA */}
      <section className="bg-section-plum py-16 px-5 border-t border-gold/40">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl text-plum-foreground mb-4">Ready to schedule or set up a business account?</h2>
          <p className="text-plum-foreground/80 mb-8">Monday–Saturday 8:00 AM–8:00 PM Pacific · Sunday closed · <a className="underline" href="mailto:support@cellurae.com">support@cellurae.com</a></p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" variant="gold" className="rounded-full px-7"><Link to="/book">Book an Appointment<ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline-light" className="rounded-full px-7"><Link to="/contact" id="cta-home-contact">Contact Us</Link></Button>
          </div>
        </div>
      </section>
    </main>
    <BrandServicesBand />
    <ContactFooter />
  </div>
);
export default Index;
