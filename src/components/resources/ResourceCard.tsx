import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { PublicProduct } from "@/components/DigitalGuidesGrid";
import { divisionFor, groupForResource } from "@/lib/resourceTaxonomy";

interface Props {
  product: PublicProduct;
  type?: string;
}

const ResourceCard = ({ product, type = "Digital Guide" }: Props) => {
  const group = groupForResource(product.category, product.title);
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-primary/15 bg-card/40 transition-colors hover:border-primary/40">
      {product.cover_image_url && (
        <Link to={`/guides/${product.slug}`} className="block aspect-[4/3] overflow-hidden bg-card/60">
          <img
            src={product.cover_image_url}
            alt={product.title}
            loading="lazy"
            onError={(e) => { const c = e.currentTarget.closest("a"); if (c instanceof HTMLElement) c.style.display = "none"; }}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
      )}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="mb-3 font-body text-[10px] uppercase tracking-[0.25em] text-primary/70">{type}</div>
        <h3 className="mb-3 font-display text-xl font-light text-foreground transition-colors group-hover:text-primary">
          {product.title}
        </h3>
        <p className="mb-6 font-body text-sm leading-relaxed text-foreground/65">{product.short_description}</p>
        <div className="mt-auto flex items-center justify-between border-t border-primary/10 pt-4">
          <span className="font-body text-[10px] uppercase tracking-[0.18em] text-foreground/50">
            {divisionFor(group)}
          </span>
          <Link
            to={`/guides/${product.slug}`}
            className="inline-flex items-center gap-1.5 font-body text-[11px] uppercase tracking-[0.18em] text-primary"
          >
            Explore Resource <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ResourceCard;
