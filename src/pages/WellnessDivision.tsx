import { Link } from "react-router-dom";
import SiteLayout from "@/components/collection/SiteLayout";
import { Button } from "@/components/ui/button";
import { wellnessImages } from "@/data/collectionContent";
import LeadForm from "@/components/LeadForm";
import dnaImage from "@/assets/dna-testing-real.jpg";
import { Dna, HeartPulse } from "lucide-react";

const topics = {
  "weight-management": { title: "Sustainable Weight Management & Healthy Habits.", intro: "General nutrition education, everyday movement and habit development supporting sustainable lifestyle goals — without diagnosis, prescriptions or medical treatment.", points: ["Healthy habit development", "Lifestyle goal setting and accountability", "General nutrition and movement education", "Digital planners and wellness journals"] },
  "nutrition-lifestyle": { title: "Nutrition & Lifestyle for Everyday Well-Being.", intro: "Approachable whole-food education and practical lifestyle resources to support informed choices, daily routines and personal wellness goals.", points: ["General nutrition education", "Balanced everyday eating habits", "Sleep, movement and daily routine education", "Wellness planning resources"] },
  "integrative-wellness": { title: "Whole-Person Wellness for Body, Mind & Lifestyle.", intro: "Non-clinical education bringing together healthy habits, stress-management learning, mindful routines and personal wellness goals.", points: ["Stress-management education", "Mindful routines and general breath awareness", "Wellness goal setting", "Lifestyle and healthy-aging education"] },
};

const lifestyleOffering = {
  title: "Lifestyle-Based Weight Management",
  points: [
    "Nutrition and healthy eating education",
    "Sustainable habit development",
    "Physical activity and lifestyle guidance",
    "Wellness goal setting",
    "Progress tracking and accountability",
  ],
};

const dnaOffering = {
  title: "Weight Management DNA Testing",
  points: [
    "DNA specimen collection",
    "Laboratory partner testing",
    "Genetic wellness reports, where offered by the partner",
    "Educational information about selected nutrition- and weight-related genetic traits",
  ],
};

export default function WellnessDivision({ topic, path }: { topic?: keyof typeof topics; path?: string }) {
  const content = topic ? topics[topic] : { title: "Beyond Screening. Supporting Whole-Person Wellness.", intro: "Wellness remains a supporting division of CELLURAE HEALTH: education, healthy lifestyle habits and carefully curated resources for everyday well-being.", points: ["Weight management and habit education", "Nutrition and lifestyle learning", "Integrative wellness education", "Guided resources, journals and community support"] };
  return (
    <SiteLayout title={content.title} intro={content.intro} eyebrow="Wellness & lifestyle" path={path ?? (topic ? `/wellness/${topic}` : "/wellness")} backTo="/wellness" image={topic === "nutrition-lifestyle" ? wellnessImages.nutrition : wellnessImages.coaching} imageAlt="Illustrative wellness consultation">
      <section className="py-16 px-5">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display text-3xl mb-5">A practical foundation for well-being.</h2>
            <ul className="space-y-4 mb-7">{content.points.map(p => <li key={p}>— {p}</li>)}</ul>
            <p className="text-muted-foreground leading-relaxed mb-7">These resources are educational and do not replace care from a qualified healthcare professional. Medical treatment, prescriptions, diagnosis, medical nutrition therapy and hypnotherapy are not offered here.</p>
            <Button asChild><Link to="/resources">Explore Wellness Resources</Link></Button>
          </div>
          <img src={topic === "nutrition-lifestyle" ? wellnessImages.nutrition : wellnessImages.coaching} alt={topic === "nutrition-lifestyle" ? "Whole foods and ingredients supporting general nutrition education" : "Illustrative wellness coaching discussion"} loading="lazy" className="w-full h-auto object-contain rounded-lg" />
        </div>
      </section>

      {topic === "weight-management" && (
        <section className="bg-section-lavender-soft py-14 px-5">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-primary text-xs tracking-[0.3em] uppercase mb-3">Two ways to begin</p>
              <h2 className="font-display text-3xl">Weight Management, Your Way.</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <article className="bg-card rounded-2xl p-7 shadow-card">
                <div className="w-11 h-11 rounded-full bg-primary/15 flex items-center justify-center mb-4"><HeartPulse size={20} className="text-primary" /></div>
                <h3 className="font-display text-2xl mb-4">{lifestyleOffering.title}</h3>
                <ul className="space-y-3 mb-6">{lifestyleOffering.points.map(p => <li key={p} className="text-muted-foreground leading-relaxed">— {p}</li>)}</ul>
                <Button asChild variant="outline" className="rounded-full px-5"><Link to="/resources">Explore Wellness Resources</Link></Button>
              </article>
              <article className="bg-card rounded-2xl p-7 shadow-card">
                <div className="w-11 h-11 rounded-full bg-primary/15 flex items-center justify-center mb-4"><Dna size={20} className="text-primary" /></div>
                <h3 className="font-display text-2xl mb-4">{dnaOffering.title}</h3>
                <ul className="space-y-3 mb-5">{dnaOffering.points.map(p => <li key={p} className="text-muted-foreground leading-relaxed">— {p}</li>)}</ul>
                <p className="text-sm text-muted-foreground leading-relaxed border-l-2 border-gold/50 pl-4 mb-6">Genetic wellness testing is informational and does not diagnose medical conditions or guarantee weight-loss results.</p>
                <Button asChild className="rounded-full px-5"><Link to="/services/weight-management-dna-testing">Learn About Wellness DNA Testing</Link></Button>
              </article>
            </div>
          </div>
        </section>
      )}

      {!topic && (
        <section className="bg-section-lavender-soft py-14 px-5">
          <div className="max-w-6xl mx-auto">
            <article className="bg-card rounded-2xl overflow-hidden shadow-card grid md:grid-cols-2 mb-10">
              <div className="overflow-hidden"><img src={dnaImage} alt="Professional preparing a wellness DNA sample collection kit" loading="lazy" className="w-full h-full object-cover object-top" /></div>
              <div className="p-8 flex flex-col items-start justify-center">
                <p className="text-primary text-xs tracking-[0.3em] uppercase mb-3">Featured service</p>
                <h2 className="font-display text-3xl mb-4">Weight Management & Wellness DNA Testing</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">Explore a personalized approach to wellness with lifestyle-based weight management support and genetic wellness testing. Through qualified laboratory partners, genetic testing may provide additional insights into traits associated with nutrition, metabolism, and weight management.</p>
                <div className="flex flex-wrap gap-3">
                  <Button asChild className="rounded-full px-6"><Link to="/weight-management">Explore Weight Management</Link></Button>
                  <Button asChild variant="outline" className="rounded-full px-6"><Link to="/services/weight-management-dna-testing">Learn About Wellness DNA Testing</Link></Button>
                </div>
              </div>
            </article>
            <div className="grid md:grid-cols-3 gap-6">
              {Object.entries(topics).map(([key, t]) => (
                <article key={key}>
                  <h2 className="font-display text-2xl mb-3">{t.title}</h2>
                  <p className="text-muted-foreground mb-4">{t.intro}</p>
                  <Button asChild variant="link" className="px-0"><Link to={key === "weight-management" ? "/weight-management" : `/wellness/${key}`}>Explore topic →</Link></Button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-14 px-5">
        <div className="max-w-3xl mx-auto">
          <LeadForm compact interestType="General" source="wellness-division" title="Ask about wellness education" goalPlaceholder="Share an education or lifestyle question, without medical history or sensitive information." />
        </div>
      </section>
    </SiteLayout>
  );
}
