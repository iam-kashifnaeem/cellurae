import Navbar from "@/components/Navbar";
import ContactFooter from "@/components/ContactFooter";
import SEO from "@/components/SEO";
import PageHeader from "@/components/health/PageHeader";
import { Link } from "react-router-dom";

const areas = [
  {
    title: "Government & Public Sector Partnerships",
    body: "Collaboration with agencies working on aging services, workforce supply, healthcare access and community health priorities.",
  },
  {
    title: "Healthcare Partnerships",
    body: "Working alongside health systems, provider groups and care organizations on capacity, staffing and coordinated support services.",
  },
  {
    title: "Community-Based Partnerships",
    body: "Partnering with community organizations serving older adults, caregivers, families and underserved populations.",
  },
  {
    title: "Workforce Development",
    body: "Training, apprenticeship-style pathways and employer partnerships that move people into healthcare careers.",
  },
  {
    title: "Educational Partnerships",
    body: "Collaboration with schools, colleges and training providers to build practical pathways into healthcare and related careers.",
  },
  {
    title: "Research & Innovation",
    body: "Interest in collaborations that evaluate integrated care, workforce models and preventive health approaches.",
  },
  {
    title: "Philanthropic & Grant Partnerships",
    body: "Funding relationships supporting access, workforce development and community-impact programming.",
  },
  {
    title: "Corporate Partnerships",
    body: "Employer-facing collaboration on workforce wellness, testing access and supportive services.",
  },
];

const Partnerships = () => (
  <div className="min-h-screen bg-background">
    <SEO
      title="Partnerships & Impact | CelluRae Health"
      description="CelluRae Health collaborates with healthcare organizations, government agencies, community organizations, educational institutions, employers and philanthropic partners."
      path="/partnerships"
    />
    <Navbar />
    <PageHeader
      backTo="/"
      crumbs={[{ label: "Home", to: "/" }, { label: "Partnerships" }]}
      eyebrow="Partnerships & Impact"
      title="Partnering to Build Healthier Communities"
      intro="Complex healthcare and community challenges cannot be solved by one organization alone. CelluRae Health brings together an ecosystem designed for collaboration across care delivery, workforce development, wellness, diagnostics, education and community initiatives. We welcome conversations with organizations seeking innovative and sustainable approaches to strengthening healthcare access and community well-being."
    />

    <section className="bg-background py-20 md:py-28 px-5 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden">
        {areas.map((a) => (
          <div key={a.title} className="bg-card p-8 md:p-10">
            <h2 className="font-display text-2xl text-foreground mb-3 leading-snug">{a.title}</h2>
            <p className="font-body text-sm text-foreground/65 leading-relaxed">{a.body}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="bg-section-champagne py-20 md:py-28 px-5 sm:px-6 md:px-12">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-display text-3xl md:text-4xl font-light text-foreground">
          Interested in Building With Us?
        </h2>
        <p className="font-body text-base text-foreground/70 leading-relaxed mt-5">
          We welcome conversations with funders, agencies and organizations exploring integrated
          approaches to care, workforce and community health.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/contact"
            className="bg-gradient-gold text-primary-foreground px-8 py-4 text-xs font-body font-bold tracking-[0.18em] uppercase rounded-sm hover:opacity-90 transition-opacity"
          >
            Explore Partnership Opportunities
          </Link>
          <Link
            to="/contact"
            className="border border-primary/40 text-primary px-8 py-4 text-xs font-body font-bold tracking-[0.18em] uppercase rounded-sm hover:bg-primary/10 transition-colors"
          >
            Contact Our Team
          </Link>
        </div>
        <p className="font-body text-xs text-muted-foreground mt-8 leading-relaxed">
          CelluRae Health does not claim licenses, accreditations, grant awards or government
          relationships that are not in place. Service availability is identified
          throughout this site.
        </p>
      </div>
    </section>

    <ContactFooter />
  </div>
);

export default Partnerships;
