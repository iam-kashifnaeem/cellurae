import { Link } from "react-router-dom";

interface SpotlightProps {
  eyebrow: string;
  title: string;
  status?: string;
  body: string;
  points?: string[];
  image: string;
  alt: string;
  contain?: boolean;
  reverse?: boolean;
  tone?: "light" | "ivory" | "lavender";
  cta?: { label: string; to?: string; href?: string };
}

const tones: Record<string, string> = {
  light: "bg-section-light",
  ivory: "bg-background",
  lavender: "bg-section-lavender",
};

const EcosystemSpotlight = ({
  eyebrow,
  title,
  status,
  body,
  points,
  image,
  alt,
  contain,
  reverse,
  tone = "ivory",
  cta,
}: SpotlightProps) => (
  <section className={`${tones[tone] ?? tones.ivory} py-16 md:py-24 px-5 sm:px-6 md:px-12`}>
    <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <div
        className={`rounded-2xl overflow-hidden border border-border shadow-soft ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <img
          src={image}
          alt={alt}
          loading="lazy"
          className={`w-full ${
            contain ? "object-contain bg-section-light p-2" : "aspect-[16/11] object-cover object-top"
          }`}
        />
      </div>
      <div className={reverse ? "lg:order-1" : ""}>
        <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-primary mb-4">
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-light text-foreground leading-tight">
          {title}
        </h2>
        {status && (
          <p className="font-body text-[10px] tracking-[0.18em] uppercase text-muted-foreground mt-4">
            {status}
          </p>
        )}
        <p className="font-body text-base text-foreground/70 leading-relaxed mt-6">{body}</p>
        {points && (
          <ul className="mt-6 space-y-2.5">
            {points.map((p) => (
              <li key={p} className="flex gap-3 font-body text-sm text-foreground/65 leading-relaxed">
                <span className="text-primary mt-[2px]">—</span>
                {p}
              </li>
            ))}
          </ul>
        )}
        {cta &&
          (cta.href ? (
            <a
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 font-body text-xs tracking-[0.18em] uppercase text-primary border-b border-primary/40 hover:border-primary pb-1"
            >
              {cta.label} →
            </a>
          ) : (
            <Link
              to={cta.to!}
              className="inline-block mt-8 font-body text-xs tracking-[0.18em] uppercase text-primary border-b border-primary/40 hover:border-primary pb-1"
            >
              {cta.label} →
            </Link>
          ))}
      </div>
    </div>
  </section>
);

export default EcosystemSpotlight;
