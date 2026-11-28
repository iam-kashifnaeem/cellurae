import { useParams, Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ClipboardList, Users } from "lucide-react";
import SiteLayout from "@/components/collection/SiteLayout";
import { referencesFor } from "@/data/regulatoryReferences";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { collectionContent } from "@/data/collectionContent";
import { prepChecklistFor } from "@/data/prepChecklists";
import { useCollectionServices } from "@/hooks/useCollectionServices";
import { isBookable } from "@/lib/collectionRules";
import InquiryForm from "@/components/collection/InquiryForm";
import NotFound from "@/pages/NotFound";

export default function CollectionService({ slug: explicitSlug }: { slug?: string }) {
  const params = useParams();
  const slug = explicitSlug ?? params.slug;
  const content = collectionContent.find(c => c.slug === slug);
  const { data, isLoading, isError } = useCollectionServices();
  const service = data?.find(s => s.slug === slug);
  if (!content || (!isLoading && !isError && !service)) return <NotFound />;
  const bookable = service ? isBookable(service.status) : false;
  const checklist = prepChecklistFor(content.slug);

  return (
    <SiteLayout title={content.headline} intro={content.intro} eyebrow={content.name} path={`/services/${content.slug}`} backTo="/services" image={content.image} imageAlt={content.alt}>
      {/* What the service is + who it's for */}
      <section className="py-14 px-5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="text-muted-foreground leading-relaxed mb-8">{content.intro}</p>
            <div className="flex gap-4 items-start mb-8">
              <Users className="text-primary shrink-0 mt-1" />
              <div>
                <h2 className="font-display text-2xl mb-2">Who this service is for</h2>
                <p className="text-muted-foreground leading-relaxed">{content.whoFor}</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-3 font-medium text-foreground">Services include:</p>
            <ul className="space-y-3 mb-8">
              {content.offerings.map(o => <li key={o} className="flex gap-3"><CheckCircle2 className="text-primary shrink-0 mt-0.5" size={20} />{o}</li>)}
            </ul>
            <p className="text-sm text-muted-foreground leading-relaxed border-l-2 border-gold/50 pl-4">{content.boundary}</p>
          </div>
          <figure><img src={content.image} alt={content.alt} className="w-full h-auto object-contain rounded-2xl shadow-card" loading="lazy" /></figure>
        </div>
      </section>

      {/* How the appointment works */}
      <section className="bg-section-lavender-soft py-14 px-5">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-3xl mb-8">How your appointment works</h2>
          <ol className="grid sm:grid-cols-3 gap-5">
            {content.howItWorks.map((step, i) => (
              <li key={step} className="bg-card rounded-2xl p-6 shadow-card">
                <span className="font-display text-3xl text-purple">{i + 1}</span>
                <p className="mt-3 text-muted-foreground leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-4">
            {bookable ? (
              <Button asChild size="lg" variant="gold" className="rounded-full px-7"><Link to={`/book?service=${service!.slug}`}>Book an Appointment<ArrowRight /></Link></Button>
            ) : (
              <Button asChild size="lg" variant="gold" className="rounded-full px-7"><a href="#service-inquiry">Request This Service<ArrowRight /></a></Button>
            )}
            <Button asChild size="lg" variant="outline" className="rounded-full px-7"><Link to="/employers">Employer Accounts</Link></Button>
          </div>
          {service?.service_location && <p className="mt-5 text-muted-foreground">Location: {service.service_location}</p>}
        </div>
      </section>

      {/* What to bring + how to prepare */}
      <section className="py-14 px-5">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <div className="flex gap-3 items-center mb-5"><ClipboardList className="text-primary" /><h2 className="font-display text-3xl">What to bring</h2></div>
            <ul className="space-y-3">
              {checklist.bring.map(item => <li key={item} className="flex gap-3 text-muted-foreground leading-relaxed"><CheckCircle2 className="text-primary shrink-0 mt-0.5" size={20} />{item}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl mb-5">How to prepare</h2>
            <ul className="space-y-3">
              {checklist.prepare.map(item => <li key={item} className="flex gap-3 text-muted-foreground leading-relaxed"><span className="text-primary shrink-0">—</span>{item}</li>)}
            </ul>
            {checklist.notes && checklist.notes.length > 0 && (
              <div className="mt-6 bg-section-ivory rounded-xl p-5 space-y-2">
                {checklist.notes.map(n => <p key={n} className="text-sm text-muted-foreground leading-relaxed">{n}</p>)}
              </div>
            )}
            {service?.preparation_instructions && <p className="mt-5 text-muted-foreground">{service.preparation_instructions}</p>}
            {referencesFor(content.slug).length > 0 && (
              <div className="mt-6">
                <h3 className="font-display text-lg text-plum mb-2">Official references</h3>
                <ul className="space-y-1">{referencesFor(content.slug).map(r => <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer" className="text-sm text-primary underline">{r.label}</a></li>)}</ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-section-sage py-14 px-5">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl mb-6">Common questions</h2>
          <Accordion type="single" collapsible>
            {content.faq.map(([q, a], i) => (
              <AccordionItem value={String(i)} key={q}>
                <AccordionTrigger className="text-left text-base">{q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="mt-6 text-muted-foreground">Another question? <Link to="/contact" className="underline text-primary">Contact our team</Link>.</p>
        </div>
      </section>

      {!bookable && (
        <section className="bg-card py-14 px-5" id="service-inquiry">
          <div className="max-w-3xl mx-auto">
            <InquiryForm key={content.slug} kind="individual" serviceSlug={content.slug} title={`Request ${content.name}`} cta="Send Request" additionalFields={[{ key: "preferred_date", label: "Preferred appointment date", type: "date" }]} />
          </div>
        </section>
      )}
      <section className="bg-card py-14 px-5" id="business-inquiry">
        <div className="max-w-3xl mx-auto">
          <InquiryForm key={`${content.slug}-employer`} kind="employer" title={content.slug === "dot-drug-testing" ? "Discuss your DOT workforce needs" : "Discuss an employer program"} cta="Request Employer Information" />
        </div>
      </section>
    </SiteLayout>
  );
}
