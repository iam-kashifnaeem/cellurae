import Navbar from "@/components/Navbar";
import ContactFooter from "@/components/ContactFooter";
import SEO from "@/components/SEO";
import PageHeader from "@/components/health/PageHeader";
import { Link } from "react-router-dom";

const served = [
  "Older adults",
  "Individuals with disabilities",
  "Families and caregivers",
  "Healthcare professionals",
  "Healthcare organizations",
  "Underserved communities",
  "Individuals seeking wellness and preventive health support",
];

const strengthen = [
  { title: "Access to Care", body: "Reducing the distance between people and the support they need." },
  { title: "Healthcare Workforce", body: "Building durable staffing capacity for organizations and families." },
  { title: "Healthy Aging", body: "Helping people remain safe, supported and independent longer." },
  { title: "Preventive Health", body: "Supporting wellness and early awareness rather than late intervention." },
  { title: "Career Pathways", body: "Creating routes into and through healthcare careers." },
  { title: "Community Resilience", body: "Strengthening the systems communities rely on." },
];

const measures = [
  "People Served",
  "Healthcare Workers Placed",
  "Training Participants",
  "Community Programs Delivered",
  "Partner Organizations",
  "Grant-Funded Initiatives",
];

const Impact = () => (
  <div className="min-h-screen bg-background">
    <SEO
      title="Our Impact | CelluRae Health"
      description="Who CelluRae Health serves, what the ecosystem strengthens, and the measures used to report verified impact over time."
      path="/impact"
    />
    <Navbar />
    <PageHeader
      backTo="/"
      crumbs={[{ label: "Home", to: "/" }, { label: "Impact" }]}
      eyebrow="Our Impact"
      title="Measuring What Matters in Community Healthcare"
      intro="Our impact framework defines who we serve, what we strengthen and how progress will be reported as verified data becomes available."
    />

    <section className="bg-background py-20 md:py-28 px-5 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-light text-foreground mb-8">
            Who We Serve
          </h2>
          <ul className="space-y-4">
            {served.map((s) => (
              <li key={s} className="flex gap-3 font-body text-base text-foreground/70 border-b border-border pb-4">
                <span className="text-primary">—</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-light text-foreground mb-8">
            What We Strengthen
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {strengthen.map((s) => (
              <div key={s.title} className="border border-border rounded-xl p-6 bg-card">
                <h3 className="font-display text-xl text-foreground mb-2">{s.title}</h3>
                <p className="font-body text-sm text-foreground/65 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="bg-section-plum py-20 md:py-28 px-5 sm:px-6 md:px-12">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="font-display text-3xl md:text-4xl font-light text-plum-foreground">
          Reporting Framework
        </h2>
        <p className="font-body text-sm md:text-base text-plum-foreground/70 mt-5 max-w-2xl mx-auto leading-relaxed">
          These measures are established now so results can be published as they are verified. No
          figures are reported until they are documented.
        </p>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {measures.map((m) => (
            <div key={m} className="border border-gold/30 rounded-xl p-7 bg-plum-foreground/[0.04]">
              <p className="font-display text-3xl text-gold-light">—</p>
              <p className="font-body text-[11px] tracking-[0.18em] uppercase text-plum-foreground/70 mt-3">
                {m}
              </p>
              <p className="font-body text-[10px] tracking-[0.14em] uppercase text-plum-foreground/40 mt-2">
                Reporting pending verification
              </p>
            </div>
          ))}
        </div>
        <Link
          to="/partnerships"
          className="inline-block mt-12 border border-gold-light/60 text-plum-foreground px-8 py-4 text-xs font-body font-bold tracking-[0.18em] uppercase rounded-sm hover:bg-plum-foreground/10 transition-colors"
        >
          Partnership Opportunities
        </Link>
      </div>
    </section>

    <ContactFooter />
  </div>
);

export default Impact;
