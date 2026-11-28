import { useState } from "react";
import { entities, statusLabel } from "@/data/ecosystem";

const EcosystemDiagram = () => {
  const [active, setActive] = useState(entities[0].slug);
  const current = entities.find((e) => e.slug === active) ?? entities[0];

  return (
    <section className="bg-section-plum py-20 md:py-28 px-5 sm:px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <p className="font-body text-[10px] sm:text-xs tracking-[0.3em] uppercase text-gold-light mb-4">
            The CelluRae Health Ecosystem
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-light text-plum-foreground leading-tight">
            One Ecosystem. Multiple Pathways to Better Health.
          </h2>
        </div>

        <div className="mt-14 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-start">
          {/* Diagram */}
          <div>
            <div className="border border-gold/40 rounded-2xl px-6 py-7 text-center bg-plum-foreground/5">
              <p className="font-display text-2xl md:text-3xl tracking-wide text-plum-foreground">
                CELLURAE HEALTH
              </p>
              <p className="font-body text-[10px] tracking-[0.24em] uppercase text-gold-light mt-2">
                Healthcare Ecosystem &amp; Strategic Platform
              </p>
            </div>

            <div className="h-8 w-px bg-gold/40 mx-auto" />

            <div className="grid sm:grid-cols-2 gap-3">
              {entities.map((e) => {
                const isActive = e.slug === active;
                return (
                  <button
                    key={e.slug}
                    onClick={() => setActive(e.slug)}
                    className={`text-left rounded-xl border px-5 py-4 transition-colors ${
                      isActive
                        ? "border-gold bg-plum-foreground/10"
                        : "border-plum-foreground/15 hover:border-gold/50"
                    }`}
                  >
                    <span className="block font-body text-[9px] tracking-[0.22em] uppercase text-gold-light">
                      {e.pillar}
                    </span>
                    <span className="block font-display text-lg text-plum-foreground mt-1 leading-snug">
                      {e.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail */}
          <div className="lg:sticky lg:top-32 border border-gold/30 rounded-2xl p-7 md:p-9 bg-plum-foreground/[0.04]">
            <span className="inline-block border border-gold-light/50 text-gold-light rounded-full px-3 py-1 font-body text-[10px] tracking-[0.18em] uppercase">
              {statusLabel[current.status]}
            </span>
            <h3 className="font-display text-2xl md:text-3xl text-plum-foreground mt-4 leading-snug">
              {current.name}
            </h3>
            <p className="font-body text-[11px] tracking-[0.2em] uppercase text-gold-light mt-2">
              {current.category}
            </p>
            <p className="font-body text-sm md:text-base text-plum-foreground/75 leading-relaxed mt-5">
              {current.summary}
            </p>
            <ul className="mt-5 space-y-3">
              {current.detail.map((d) => (
                <li
                  key={d}
                  className="flex gap-3 font-body text-sm text-plum-foreground/65 leading-relaxed"
                >
                  <span className="text-gold-light mt-[2px]">·</span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 text-center">
          <p className="font-display text-xl md:text-2xl text-plum-foreground">
            One ecosystem. Shared infrastructure. Greater impact.
          </p>
          <p className="font-body text-sm text-plum-foreground/65 max-w-2xl mx-auto mt-4 leading-relaxed">
            Each part of the CelluRae ecosystem addresses a different component of health and
            healthcare capacity. Together, they create opportunities to strengthen care delivery,
            workforce development, wellness, diagnostics, education and community support.
          </p>
        </div>
      </div>
    </section>
  );
};

export default EcosystemDiagram;
