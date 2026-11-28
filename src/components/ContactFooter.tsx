import { HOURS_LINES, SERVICE_AREA } from "@/lib/businessHours";
import { Mail, Phone } from "lucide-react";
import logoAsset from "@/assets/cellurae-logo.png.asset.json";
import { Link } from "react-router-dom";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Services", to: "/services" },
      { label: "Book an Appointment", to: "/book" },
      { label: "Employers", to: "/employers" },
      { label: "Government", to: "/government" },
      { label: "Wellness", to: "/wellness" },
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Resources", to: "/resources" },
      { label: "Our Ecosystem", to: "/ecosystem" },
    ],
  },
  {
    title: "Our Ecosystem",
    links: [
      { label: "Sweet Home Private Care", href: "https://www.sweetprivatecare.org" },
      { label: "Quaint Management & Staffing", href: "https://www.quaintmanagement.com" },
      { label: "Pathways of Hope Foundation", href: "https://www.pathwaysofhope.life" },
      { label: "Synthbridge Academy", to: "/ecosystem" },
      { label: "CelluRae Wellness Clinic", to: "/integrative-wellness" },
      { label: "CelluRae Lab Services", to: "/laboratory-services" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Partnership Opportunities", to: "/partnerships" },
      { label: "Funding & Collaboration", to: "/partnerships" },
      { label: "Careers", to: "/contact" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

const ContactFooter = () => {
  return (
    <footer className="border-t border-gold/25 bg-header">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12">
          <div className="md:col-span-1">
            <img
              src={logoAsset.url}
              alt="CELLURAE HEALTH"
              className="w-64 max-w-full h-auto object-contain mb-4"
            />
            <p className="font-display text-lg tracking-[0.14em] text-header-foreground">
              CELLURAE HEALTH
            </p>
            <p className="font-body text-sm text-header-foreground/60 mt-2 mb-6">
              Screening. Diagnostics. Wellness.
            </p>
            <a
              href="tel:+14043483658"
              className="flex items-center gap-3 text-primary hover:text-gold font-body text-sm font-semibold transition-colors mb-3"
            >
              <Phone size={16} />
              (404) 348-3658
            </a>
            <a
              href="mailto:support@cellurae.com"
              className="flex items-center gap-3 text-header-foreground/65 hover:text-header-foreground font-body text-sm transition-colors"
            >
              <Mail size={16} className="text-primary shrink-0" />
              support@cellurae.com
            </a>
            <div className="mt-5 font-body text-sm text-header-foreground/65 space-y-1">
              {HOURS_LINES.map((l) => <p key={l}>{l}</p>)}
              <p className="pt-1">{SERVICE_AREA}</p>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <p className="text-primary font-body text-xs tracking-[0.2em] uppercase mb-2">
                {col.title}
              </p>
              {col.links.map((l) =>
                "href" in l && l.href ? (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-header-foreground/60 hover:text-header-foreground font-body text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                ) : (
                  <Link
                    key={l.label}
                    to={l.to ?? "/contact"}
                    className="text-header-foreground/60 hover:text-header-foreground font-body text-sm transition-colors"
                  >
                    {l.label}
                  </Link>
                ),
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-16 pt-8 border-t border-header-foreground/10 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <p className="font-body text-xs tracking-[0.14em] uppercase text-header-foreground/55">
            CELLURAE HEALTH | Bellevue, WA
          </p>
          <p className="font-body text-sm text-header-foreground/70">
            <Link to="/privacy" className="hover:underline">Privacy Policy</Link> · <Link to="/terms" className="hover:underline">Terms & Accessibility</Link>
          </p>
        </div>
        <p className="font-body text-[11px] text-header-foreground/40 leading-relaxed mt-6 max-w-3xl">
          Each service is offered subject to operational verification. CelluRae
          Health does not represent licenses, accreditations, certifications or grant awards that
          are not in place. © {new Date().getFullYear()} CelluRae Health. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default ContactFooter;
