import { Link } from "react-router-dom";
import { useDigitalProducts } from "@/components/DigitalGuidesGrid";
import ResourceCard from "@/components/resources/ResourceCard";

const ResourcesPreview = () => {
  const { products } = useDigitalProducts();
  if (products.length === 0) return null;

  return (
    <section className="bg-section-ivory px-5 py-16 sm:px-6 md:px-12 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="mb-4 font-body text-[10px] uppercase tracking-[0.3em] text-primary sm:text-xs">Resources</p>
          <h2 className="font-display text-3xl font-light leading-tight text-foreground md:text-4xl">
            Knowledge That Extends Beyond Our Doors
          </h2>
          <p className="mt-5 font-body text-base leading-relaxed text-foreground/70">
            From wellness education to professional development, the CelluRae ecosystem provides resources
            designed to help people continue learning, growing and making informed decisions.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {products.slice(0, 3).map((p) => (
            <ResourceCard key={p.id} product={p} />
          ))}
        </div>

        <Link
          to="/resources"
          className="mt-10 inline-block border-b border-primary/40 pb-1 font-body text-xs uppercase tracking-[0.18em] text-primary hover:border-primary"
        >
          Explore Resources →
        </Link>
      </div>
    </section>
  );
};

export default ResourcesPreview;
