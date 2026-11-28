import Navbar from "@/components/Navbar";
import ContactFooter from "@/components/ContactFooter";
import SEO from "@/components/SEO";
import PageHeader from "@/components/health/PageHeader";
import campus from "@/assets/health-campus-vision.jpg";
import legacyBuilding from "@/assets/ekk-legacy-building.png.asset.json";
import { Link } from "react-router-dom";

const spaces = [
  "Welcome / Navigation",
  "CelluRae Wellness Clinic",
  "Laboratory & Specimen Collection",
  "Sweet Home Private Care",
  "Quaint Management & Staffing",
  "SynthBridge Academy (Workforce & Training)",
  "Community Programs",
  "Administrative Headquarters",
  "Potential future clinical services",
];

const Vision = () => (
  <div className="min-h-screen bg-background">
    <SEO
      title="Our Vision | Future CelluRae Health Campus"
      description="The long-term vision for a multidisciplinary CelluRae Health Campus bringing care, workforce, wellness, diagnostics and community services together."
      path="/vision"
    />
    <Navbar />
    <PageHeader
      backTo="/"
      crumbs={[{ label: "Home", to: "/" }, { label: "Our Vision" }]}
      eyebrow="Our Vision for the Future"
      title="Imagine Healthcare Under One Roof."
      intro="A long-term concept: a multidisciplinary healthcare campus where complementary services can operate collaboratively under one coordinated platform."
    />

    <section className="bg-background py-16 md:py-24 px-5 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-2xl overflow-hidden shadow-soft border border-border">
          <img
            src={campus}
            alt="Architectural visualization of the envisioned CelluRae Health Campus"
            width={1600}
            height={1008}
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
        <p className="font-body text-xs tracking-[0.14em] uppercase text-muted-foreground mt-4 text-center">
          Conceptual visualization — the campus is not yet built or operating.
        </p>

        <div className="rounded-2xl overflow-hidden shadow-soft border border-border mt-12">
          <img
            src={legacyBuilding.url}
            alt="Concept visualization of the EKK Legacy Building housing CelluRae Health and partner organizations"
            loading="lazy"
            className="w-full h-auto"
          />
        </div>
        <p className="font-body text-xs tracking-[0.14em] uppercase text-muted-foreground mt-4 text-center">
          Concept visualization — one building bringing complementary organizations together.
        </p>
      </div>
    </section>

    <section className="bg-section-light py-20 md:py-28 px-5 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20">
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-light text-foreground leading-tight">
            Inside the campus concept
          </h2>
          <p className="font-body text-base text-foreground/70 leading-relaxed mt-6">
            Our long-term vision is to develop a multidisciplinary healthcare campus where care,
            workforce, wellness, diagnostics and community services can operate collaboratively
            while maintaining the professional standards and regulatory requirements of their
            respective disciplines.
          </p>
        </div>
        <ul className="grid sm:grid-cols-2 gap-3 self-start">
          {spaces.map((s) => (
            <li
              key={s}
              className="border border-border rounded-xl bg-card px-5 py-4 font-body text-sm text-foreground/75"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="bg-section-plum py-20 md:py-24 px-5 sm:px-6 md:px-12 text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-light text-plum-foreground">
          Integrated Care. A Brighter Tomorrow.™
        </h2>
        <p className="font-body text-sm md:text-base text-plum-foreground/70 mt-5 leading-relaxed">
          We welcome funders, agencies and healthcare organizations interested in the development of
          integrated community healthcare infrastructure.
        </p>
        <Link
          to="/partnerships"
          className="inline-block mt-9 bg-gradient-gold text-primary-foreground px-8 py-4 text-xs font-body font-bold tracking-[0.18em] uppercase rounded-sm hover:opacity-90 transition-opacity"
        >
          Partner With CelluRae
        </Link>
      </div>
    </section>

    <ContactFooter />
  </div>
);

export default Vision;
