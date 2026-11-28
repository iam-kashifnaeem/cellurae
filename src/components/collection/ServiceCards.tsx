import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { serviceCategories } from "@/data/serviceCatalog";

/** The six customer-facing service categories, each linking to its one authoritative landing page. */
export default function ServiceCards({ exclude = [] }: { exclude?: string[] }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {serviceCategories.filter(c => !exclude.includes(c.id)).map(c => (
        <article key={c.id} className="group card-lift bg-card border border-gold/25 rounded-2xl overflow-hidden flex flex-col shadow-card">
          <img src={c.image} alt={c.alt} width={1024} height={768} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
          <div className="p-6 flex flex-col items-start flex-1">
            <div className="gold-rule mb-4" />
            <h3 className="font-display text-2xl text-plum mb-3">{c.name}</h3>
            <p className="text-base text-muted-foreground leading-relaxed mb-6 flex-1">{c.services.slice(0, 4).map(s => s.name).join(" · ")}</p>
            <Button asChild size="sm" className="rounded-full px-5 min-h-11"><Link to={c.path} id={`cta-explore-${c.id}`} aria-label={`Explore ${c.name}`}>Explore {c.name}<ArrowUpRight /></Link></Button>
          </div>
        </article>
      ))}
    </div>
  );
}
