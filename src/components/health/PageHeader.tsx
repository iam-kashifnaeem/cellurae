import BackNav, { type Crumb } from "@/components/BackNav";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  intro?: string;
  /** Fallback destination when there is no previous internal page. */
  backTo?: string;
  crumbs?: Crumb[];
  /** Optional photographic hero image shown beneath a plum gradient. */
  image?: string;
  imageAlt?: string;
}

const PageHeader = ({ eyebrow, title, intro, backTo, crumbs, image, imageAlt = "" }: PageHeaderProps) => (
  <header className={`${image ? "photo-hero" : "bg-section-plum"} pt-32 pb-16 md:pt-44 md:pb-28 px-5 sm:px-6 md:px-12`}>
    {image && <img src={image} alt={imageAlt} className="photo-hero-img" fetchPriority="high" />}
    <div className="max-w-6xl mx-auto">
      {backTo && <BackNav fallback={backTo} crumbs={crumbs} tone="light" className="mb-8" />}
      <div className="max-w-2xl">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-gold-light mb-4">{eyebrow}</p>
        <div className="gold-rule mb-6" />
        <h1 className="font-display text-3xl sm:text-5xl font-light text-plum-foreground leading-tight">{title}</h1>
        {intro && <p className="font-body text-base md:text-lg text-plum-foreground/85 leading-relaxed mt-6">{intro}</p>}
      </div>
    </div>
  </header>
);

export default PageHeader;
