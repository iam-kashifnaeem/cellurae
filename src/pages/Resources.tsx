import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import BackNav from "@/components/BackNav";
import ContactFooter from "@/components/ContactFooter";
import SEO from "@/components/SEO";
import { useDigitalProducts } from "@/components/DigitalGuidesGrid";
import ResourceCard from "@/components/resources/ResourceCard";
import { RESOURCE_GROUPS, groupForResource } from "@/lib/resourceTaxonomy";

const Resources = () => {
  const { products, loading } = useDigitalProducts();

  const grouped = RESOURCE_GROUPS.map((group) => ({
    group,
    items: products.filter((p) => groupForResource(p.category, p.title) === group.key),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="CelluRae Resources — Knowledge. Tools. Opportunity."
        description="Educational wellness resources, professional development and learning tools from across the CelluRae Health ecosystem."
        path="/resources"
      />
      <Navbar />
      <main>
        <section className="bg-section-light px-5 pb-14 pt-32 sm:px-6 md:px-12 md:pt-40">
          <div className="mx-auto max-w-4xl">
            <BackNav fallback="/" crumbs={[{ label: "Home", to: "/" }, { label: "Resources" }]} className="mb-8" />
            <p className="mb-4 font-body text-[10px] uppercase tracking-[0.3em] text-primary sm:text-xs">
              Resources for Health, Growth & Professional Development
            </p>
            <h1 className="font-display text-4xl font-light leading-tight text-foreground md:text-5xl">
              CelluRae Resources
            </h1>
            <p className="mt-4 font-display text-xl font-light italic text-primary">
              Knowledge. Tools. Opportunity.
            </p>
            <p className="mt-6 max-w-3xl font-body text-base leading-relaxed text-foreground/70">
              The CelluRae Health ecosystem extends beyond services. Our growing resource library brings
              together practical education, wellness information, professional development and tools
              designed to help individuals, families and professionals make informed decisions and
              continue growing.
            </p>
          </div>
        </section>

        <section className="px-5 py-8 bg-card"><div className="max-w-6xl mx-auto flex gap-4 flex-wrap"><Button variant="outline" asChild><Link to="/resources/faq">Screening FAQs</Link></Button><Button variant="outline" asChild><Link to="/resources/preparation">Preparation Instructions</Link></Button><Button variant="outline" asChild><Link to="/blog">Blog & Insights</Link></Button></div></section>
        {/* Division framing */}
        <section className="bg-section-champagne px-5 py-14 sm:px-6 md:px-12 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
            <div className="rounded-lg border border-primary/15 bg-card/40 p-7 md:p-9">
              <p className="mb-3 font-body text-[10px] uppercase tracking-[0.28em] text-primary">
                Synthbridge Academy — Education & Workforce Development
              </p>
              <h2 className="font-display text-2xl font-light text-foreground">
                Learn. Grow. Build What's Next.
              </h2>
              <p className="mt-4 font-body text-sm leading-relaxed text-foreground/70">
                Synthbridge Academy learning resources strengthen skills, careers and opportunity
                across the healthcare workforce.
              </p>
            </div>
            <div className="rounded-lg border border-primary/15 bg-card/40 p-7 md:p-9">
              <p className="mb-3 font-body text-[10px] uppercase tracking-[0.28em] text-primary">
                CELLURAE Wellness — Educational Resources
              </p>
              <h2 className="font-display text-2xl font-light text-foreground">
                Knowledge for a Healthier Life.
              </h2>
              <p className="mt-4 font-body text-sm leading-relaxed text-foreground/70">
                Explore educational wellness resources designed to support informed choices, healthier
                habits and whole-person well-being.
              </p>
            </div>
          </div>
        </section>

        {/* Resource categories */}
        <section className="px-5 py-16 sm:px-6 md:px-12 md:py-24">
          <div className="mx-auto max-w-6xl">
            {loading && (
              <p className="font-body text-sm text-foreground/50">Loading resources…</p>
            )}
            {!loading && grouped.length === 0 && (
              <p className="font-body text-sm text-foreground/60">
                New resources are added here regularly.
              </p>
            )}
            {grouped.map(({ group, items }) => (
              <div key={group.key} className="mb-16 last:mb-0">
                <div className="mb-8 max-w-3xl border-l-2 border-primary/40 pl-5">
                  <h2 className="font-display text-2xl font-light uppercase tracking-[0.08em] text-foreground md:text-3xl">
                    {group.title}
                  </h2>
                  <p className="mt-3 font-body text-sm leading-relaxed text-foreground/65">{group.blurb}</p>
                  <p className="mt-2 font-body text-[10px] uppercase tracking-[0.22em] text-primary/80">
                    {group.division}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {items.map((p) => (
                    <ResourceCard key={p.id} product={p} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
          <p className="text-center font-body text-xs italic leading-relaxed text-foreground/45">
            Educational resources are informational only and are not a substitute for individualized
            medical diagnosis, treatment or professional advice.
          </p>
        </section>
      </main>
      <ContactFooter />
    </div>
  );
};

export default Resources;
