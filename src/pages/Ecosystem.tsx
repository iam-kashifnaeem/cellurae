import Navbar from "@/components/Navbar";
import ContactFooter from "@/components/ContactFooter";
import SEO from "@/components/SEO";
import PageHeader from "@/components/health/PageHeader";
import EcosystemDiagram from "@/components/health/EcosystemDiagram";
import EcosystemOrganizations from "@/components/health/EcosystemOrganizations";
import EcosystemFlow from "@/components/health/EcosystemFlow";
import EcosystemGallery from "@/components/health/EcosystemGallery";
import PillarsGrid from "@/components/health/PillarsGrid";
import { entities } from "@/data/ecosystem";
import StatusBadge from "@/components/health/StatusBadge";

const Ecosystem = () => (
  <div className="min-h-screen bg-background">
    <SEO
      title="Our Ecosystem | CelluRae Health"
      description="CelluRae Health is an umbrella healthcare ecosystem connecting care, workforce solutions, wellness, laboratory services, education and community impact."
      path="/ecosystem"
    />
    <Navbar />
    <PageHeader
      backTo="/"
      crumbs={[{ label: "Home", to: "/" }, { label: "Our Ecosystem" }]}
      eyebrow="Our Ecosystem"
      title="One Ecosystem. Multiple Pathways to Better Health."
      intro="CelluRae Health connects healthcare delivery, wellness, diagnostics, workforce solutions, education and community initiatives within one coordinated platform."
    />
    <EcosystemDiagram />
    <EcosystemOrganizations />
    <EcosystemGallery />

    <section className="bg-section-champagne py-20 md:py-28 px-5 sm:px-6 md:px-12">
      <div className="max-w-5xl mx-auto space-y-12">
        <h2 className="font-display text-3xl md:text-4xl font-light text-foreground">
          Inside each part of the ecosystem
        </h2>
        {entities.map((e) => (
          <div key={e.slug} className="border-t border-primary/25 pt-8 grid md:grid-cols-[1fr_1.4fr] gap-6">
            <div>
              <h3 className="font-display text-2xl text-foreground leading-snug">{e.name}</h3>
              <p className="font-body text-[11px] tracking-[0.18em] uppercase text-primary mt-2 mb-3">
                {e.category}
              </p>
              <StatusBadge status={e.status} />
            </div>
            <ul className="space-y-3">
              {e.detail.map((d) => (
                <li key={d} className="flex gap-3 font-body text-sm text-foreground/70 leading-relaxed">
                  <span className="text-primary mt-[2px]">·</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <PillarsGrid />
    <EcosystemFlow />
    <ContactFooter />
  </div>
);

export default Ecosystem;
