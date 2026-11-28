import corporateHero from "@/assets/corporate-workforce-screening.jpg";
import { Link, useLocation } from "react-router-dom";
import SiteLayout from "@/components/collection/SiteLayout";
import InquiryForm from "@/components/collection/InquiryForm";
import { audienceContent } from "@/data/collectionContent";
import { Button } from "@/components/ui/button";
import professionalImage from "@/assets/wellness-coaching-session.jpg";
import collectionImage from "@/assets/lab-specimen-collection.jpg";
import NotFound from "@/pages/NotFound";
export default function BusinessSolutions() {
  const {pathname} = useLocation(); const content = audienceContent.find(c => c.path === pathname);
  if (!content) return <NotFound/>;
  return <SiteLayout title={content.title} intro={content.intro} eyebrow={content.eyebrow} path={pathname} backTo="/employers" image={content.kind === "partner" ? collectionImage : corporateHero} imageAlt="Illustrative professional screening coordination"><section className="py-14 px-5"><div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12"><div className="space-y-8">{content.points.map(([t,b]) => <div key={t}><h2 className="font-display text-2xl mb-3">{t}</h2><p className="text-muted-foreground leading-relaxed">{b}</p></div>)}<Button asChild><a href="#inquiry">{content.cta}</a></Button></div><figure><img src={content.kind === "partner" ? collectionImage : professionalImage} alt={content.kind === "partner" ? "Illustrative organized specimen collection supplies" : "Illustrative professional planning discussion"} className="w-full h-auto rounded-lg" loading="lazy"/><figcaption className="text-xs text-muted-foreground mt-3">Illustrative photography, not a claim of an existing client or partnership.</figcaption></figure></div></section>{pathname === "/employers" && <section className="bg-section-sage py-14 px-5"><div className="max-w-6xl mx-auto"><h2 className="font-display text-3xl mb-8">Your industry. Your requirements.</h2><div className="grid sm:grid-cols-2 gap-5">{audienceContent.filter(c => c.path.startsWith("/industries/")).map(c => <Link key={c.path} to={c.path} className="border-b border-border py-5 text-primary font-medium">{c.eyebrow} →</Link>)}</div></div></section>}<section id="inquiry" className="bg-card py-16 px-5"><div className="max-w-3xl mx-auto"><InquiryForm key={pathname} kind={content.kind} title={content.cta} cta={content.cta}/></div></section></SiteLayout>;
}