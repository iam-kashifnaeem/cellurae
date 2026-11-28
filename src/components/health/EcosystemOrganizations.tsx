import { Link } from "react-router-dom";
import { entities } from "@/data/ecosystem";
import StatusBadge from "@/components/health/StatusBadge";
import sweetHome from "@/assets/sweet-home-care.png.asset.json";
import quant from "@/assets/quant-staffing.png.asset.json";
import clinicImg from "@/assets/cellurae-wellness-clinic-new.png.asset.json";
import labServicesImg from "@/assets/cellurae-lab-services.jpg.asset.json";
import academyImg from "@/assets/synthbridge-academy.jpg.asset.json";
import pathwaysImg from "@/assets/pathways-of-hope.jpg.asset.json";

const entityImages: Record<string, string> = {
  "sweet-home-private-care": sweetHome.url,
  "quaint-management-staffing": quant.url,
  "cellurae-wellness": clinicImg.url,
  "cellurae-lab-services": labServicesImg.url,
  "workforce-development": academyImg.url,
  "pathways-of-hope-foundation": pathwaysImg.url,
};

// Composite/collage artwork must be shown in full, never cropped
const collageSlugs = [
  "sweet-home-private-care",
  "quaint-management-staffing",
  "cellurae-wellness",
  "cellurae-lab-services",
  "workforce-development",
  "pathways-of-hope-foundation",
];



const EcosystemOrganizations = () => (
  <section className="bg-background py-20 md:py-28 px-5 sm:px-6 md:px-12">
    <div className="max-w-6xl mx-auto">
      <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-primary mb-4">
        Our Ecosystem
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-light text-foreground max-w-2xl leading-tight">
        Organizations, divisions and initiatives across the healthcare journey.
      </h2>
      <p className="font-body text-sm text-foreground/60 mt-4 max-w-2xl leading-relaxed">
        CelluRae Health brings together operating organizations, developing healthcare divisions
        and community initiatives that address different parts of the healthcare journey. Each is
        clearly labelled so it is always evident what is currently operating, what is
        ecosystem-organization-led and what is still in development.
      </p>

      <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {entities.map((e) => (
          <article
            key={e.slug}
            className="border border-border rounded-2xl bg-card shadow-soft flex flex-col overflow-hidden"
          >
            {entityImages[e.slug] && (
              <img
                src={entityImages[e.slug]}
                alt={e.name}
                loading="lazy"
                className={`w-full aspect-[16/10] ${
                  collageSlugs.includes(e.slug)
                    ? "object-contain bg-section-light p-2"
                    : "object-cover object-top"
                }`}
              />
            )}
            <div className="p-7 flex flex-col flex-1">
            <StatusBadge status={e.status} />
            <h3 className="font-display text-2xl text-foreground mt-4 leading-snug">{e.name}</h3>
            <p className="font-body text-[11px] tracking-[0.18em] uppercase text-primary mt-2">
              {e.category}
            </p>
            <p className="font-body text-sm text-foreground/65 leading-relaxed mt-4 flex-1">
              {e.summary}
            </p>
            {e.external && (
              <a
                href={e.external}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 font-body text-xs tracking-[0.18em] uppercase text-primary border-b border-primary/40 hover:border-primary pb-1 self-start"
              >
                {e.ctaLabel ?? "Visit Website"} →
              </a>
            )}
            {!e.external && e.internal && (
              <Link
                to={e.internal}
                className="mt-6 font-body text-xs tracking-[0.18em] uppercase text-primary border-b border-primary/40 hover:border-primary pb-1 self-start"
              >
                {e.ctaLabel ?? "Learn More"} →
              </Link>
            )}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default EcosystemOrganizations;
