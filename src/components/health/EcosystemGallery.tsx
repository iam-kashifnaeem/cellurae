import sweetHome from "@/assets/sweet-home-care.png.asset.json";
import quant from "@/assets/quant-staffing.png.asset.json";
import specimen from "@/assets/lab-specimen-collection.jpg";
import labReview from "@/assets/lab-results-review.jpg";

const items = [
  {
    src: sweetHome.url,
    alt: "Sweet Home Private Care caregivers supporting clients at home",
    title: "Home Care",
    caption: "Compassionate in-home care delivered by trained caregivers.",
    contain: true,
  },
  {
    src: quant.url,
    alt: "Quaint Management & Staffing healthcare professionals",
    title: "Staffing Solutions",
    caption: "Healthcare talent placed across hospitals, clinics and home care.",
    contain: true,
  },
  {
    src: specimen,
    alt: "Coordinated specimen collection station with labelled tubes and DNA collection kit",
    title: "Specimen Collection",
    caption: "Organized, clearly labelled collection through licensed partners.",
  },
  {
    src: labReview,
    alt: "Laboratory professionals reviewing biomarker results",
    title: "Laboratory & Diagnostics",
    caption: "Results reviewed and translated into a plan you can act on.",
  },
];

const EcosystemGallery = () => (
  <section className="bg-section-light py-20 md:py-28 px-5 sm:px-6 md:px-12">
    <div className="max-w-6xl mx-auto">
      <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-primary mb-4">
        Inside the Ecosystem
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-light text-foreground max-w-2xl leading-tight">
        A closer look at the work across our pillars.
      </h2>

      <div className="mt-12 grid sm:grid-cols-2 gap-6">
        {items.map((i) => (
          <figure
            key={i.title}
            className="rounded-2xl overflow-hidden border border-border bg-card shadow-soft"
          >
            <img
              src={i.src}
              alt={i.alt}
              loading="lazy"
              className={`w-full aspect-[4/3] ${
                "contain" in i && i.contain
                  ? "object-contain bg-section-light p-2"
                  : "object-cover object-top"
              }`}
            />
            <figcaption className="p-6">
              <p className="font-body text-[11px] tracking-[0.18em] uppercase text-primary">
                {i.title}
              </p>
              <p className="font-body text-sm text-foreground/65 leading-relaxed mt-2">
                {i.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default EcosystemGallery;
