import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import SiteLayout from "@/components/collection/SiteLayout";
import { Button } from "@/components/ui/button";
import { serviceCategories, bookingHref, isExternalHref, type CatalogService } from "@/data/serviceCatalog";
import { prepChecklistFor } from "@/data/prepChecklists";
import NotFound from "@/pages/NotFound";

function CtaLink({ href, id, label, variant = "default" }: { href: string; id: string; label: string; variant?: "default" | "outline" }) {
  const cls = "rounded-full px-6 min-h-11";
  return <Button asChild variant={variant} className={cls}>{isExternalHref(href)
    ? <a href={href} id={id} data-cta-id={id} aria-label={label} target="_blank" rel="noopener noreferrer">{label}<ArrowRight /></a>
    : <Link to={href} id={id} data-cta-id={id} aria-label={label}>{label}<ArrowRight /></Link>}</Button>;
}

function ServiceCard({ s }: { s: CatalogService }) {
  const prep = prepChecklistFor(s.activationSlug);
  const href = s.appointmentType === "Inquiry" && !s.ghlBookingUrl ? `/contact?service=${s.id}` : bookingHref(s);
  const label = s.appointmentType === "Inquiry" ? `Ask About ${s.name}` : `Book ${s.name}`;
  return (
    <article id={s.id} className="scroll-mt-40 bg-card border border-gold/25 rounded-2xl overflow-hidden shadow-card flex flex-col">
      <img src={s.image} alt={s.alt} width={1024} height={768} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
      <div className="p-6 flex flex-col flex-1">
        {s.regulated && <p className="text-xs font-semibold uppercase tracking-wider text-purple mb-2">{s.regulated}</p>}
        <h3 className="font-display text-2xl text-plum mb-2">{s.name}</h3>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">{s.summary}</p>
        {prep?.bring?.length ? <div className="mb-5"><p className="font-medium text-foreground mb-2">What to bring</p><ul className="space-y-2">{prep.bring.slice(0, 3).map(b => <li key={b} className="flex gap-2 text-sm text-muted-foreground"><CheckCircle2 className="text-primary shrink-0 mt-0.5" size={16} aria-hidden />{b}</li>)}</ul></div> : null}
        <div className="mt-auto flex flex-wrap gap-3">
          <CtaLink href={href} id={`cta-${s.id}`} label={label} />
          {!s.pageUrl.includes("#") && <Button asChild variant="outline" className="rounded-full px-5 min-h-11"><Link to={s.pageUrl} aria-label={`Details and preparation for ${s.name}`}>Details</Link></Button>}
        </div>
      </div>
    </article>
  );
}

export default function ServiceCategoryPage({ id }: { id: string }) {
  const cat = serviceCategories.find(c => c.id === id);
  if (!cat) return <NotFound />;
  const firstBookable = cat.services.find(s => s.appointmentType !== "Inquiry") ?? cat.services[0];
  return (
    <SiteLayout title={cat.headline} intro={cat.intro} eyebrow={cat.name} path={cat.path} backTo="/services" image={cat.image} imageAlt={cat.alt}>
      <section className="py-12 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-3 mb-8">
            <CtaLink href={bookingHref(firstBookable)} id={cat.primaryCta.id} label={cat.primaryCta.label} />
            {cat.secondaryCta && <CtaLink href={cat.secondaryCta.to} id={cat.secondaryCta.id} label={cat.secondaryCta.label} variant="outline" />}
          </div>
          {cat.note && <p className="flex gap-3 items-start bg-lavender-soft rounded-xl p-4 mb-10 text-base text-foreground max-w-3xl"><Info className="text-purple shrink-0 mt-0.5" aria-hidden />{cat.note}</p>}
          <h2 className="font-display text-3xl text-plum mb-6">Choose your service</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{cat.services.map(s => <ServiceCard key={s.id} s={s} />)}</div>
        </div>
      </section>
      <section className="bg-section-lavender-soft py-12 px-5">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl text-plum mb-6">How it works</h2>
          <ol className="grid sm:grid-cols-3 gap-5">
            {["Choose your service and send an appointment request.", "We confirm your date, time and preparation steps.", "Arrive with your ID and any order or forms — we handle the collection."].map((t, i) => <li key={t} className="bg-card rounded-2xl p-6 shadow-card"><span className="font-display text-3xl text-purple">{i + 1}</span><p className="mt-3 text-muted-foreground">{t}</p></li>)}
          </ol>
          <p className="mt-6 text-sm text-muted-foreground">Sending a request does not confirm an appointment. You'll receive confirmation once our team schedules your visit.</p>
          {cat.related && <div className="mt-8"><h3 className="font-display text-2xl text-plum mb-3">Related services</h3><ul className="flex flex-wrap gap-3">{cat.related.map(r => <li key={r.to}><Link className="underline text-purple min-h-11 inline-flex items-center" to={r.to}>{r.label}</Link></li>)}</ul></div>}
        </div>
      </section>
    </SiteLayout>
  );
}
