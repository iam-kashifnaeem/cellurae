import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import BackNav from "@/components/BackNav";
import ContactFooter from "@/components/ContactFooter";
import { ArrowLeft, Loader2, Check } from "lucide-react";
import { StripeCheckoutModal } from "@/components/StripeCheckoutModal";
import { resolveOriginalPriceCents } from "@/lib/pricing";

interface Product {
  id: string;
  slug: string;
  title: string;
  short_description: string | null;
  full_details: string | null;
  whats_included: string | null;
  who_its_for: string | null;
  how_to_use: string | null;
  expected_focus: string | null;
  category: string | null;
  price_cents: number;
  compare_at_price_cents: number | null;
  stripe_price_id: string | null;
  stripe_payment_link: string | null;
  cover_image_url: string | null;
}

const GuideDetail = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    if (!slug) return;
    document.title = "CelluRae Wellness Guide";
    supabase
      .from("digital_products")
      .select("id, slug, title, short_description, full_details, whats_included, who_its_for, how_to_use, expected_focus, category, price_cents, compare_at_price_cents, stripe_price_id, stripe_payment_link, cover_image_url")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle()
      .then(({ data }) => {
        setProduct(data as Product | null);
        if (data?.title) document.title = `${data.title} — CelluRae`;
        setLoading(false);
      });
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen bg-background"><Navbar /><div className="flex justify-center pt-40"><Loader2 className="animate-spin text-primary" /></div></div>
  );

  if (!product) return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-2xl mx-auto pt-40 px-5 text-center">
        <h1 className="font-display text-3xl text-foreground mb-3">Guide not found</h1>
        <p className="text-foreground/60 mb-6">This guide may have been unpublished or moved.</p>
        <Link to="/guides" className="inline-flex items-center gap-2 text-primary hover:underline"><ArrowLeft size={14}/> Back to guides</Link>
      </div>
    </div>
  );

  const bullets = (product.whats_included ?? "")
    .replace(/\\n/g, "\n")
    .split(/\n+/)
    .map((s) => s.replace(/^[•\-\*]\s*/, "").trim())
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 md:pt-36 pb-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <BackNav fallback="/resources" crumbs={[{ label: "Home", to: "/" }, { label: "Resources", to: "/resources" }, { label: product.title }]} className="mb-8" />

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {product.category && <div className="text-[10px] uppercase tracking-[0.4em] text-primary/70 mb-3">{product.category}</div>}
            <h1 className="font-display text-3xl md:text-5xl text-foreground mb-4">{product.title}</h1>
            {product.short_description && <p className="text-foreground/70 text-lg font-body leading-relaxed mb-8">{product.short_description}</p>}

            {product.cover_image_url && (
              <div className="relative aspect-[16/10] rounded-lg overflow-hidden mb-10 border border-primary/15">
                <img src={product.cover_image_url} alt={product.title} loading="lazy" className="w-full h-full object-cover" onError={(e) => { const c = e.currentTarget.closest("div"); if (c instanceof HTMLElement) c.style.display = "none"; }} />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>
            )}

            <div className="bg-card/30 border border-primary/15 rounded-lg p-6 md:p-8 mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-foreground/40 mb-1">Investment</div>
                {(() => {
                  const orig = resolveOriginalPriceCents(product.price_cents, product.compare_at_price_cents);
                  return (
                    <>
                      <div className="font-display text-3xl text-primary inline-flex items-baseline gap-3">
                        {product.price_cents > 0 ? `$${(product.price_cents / 100).toFixed(2)}` : "Free"}
                        {orig && <span className="text-foreground/40 line-through text-lg font-body">${(orig / 100).toFixed(2)}</span>}
                      </div>
                      {orig && <div className="text-[10px] uppercase tracking-[0.25em] text-primary/70 mt-1.5">Launch discount</div>}
                    </>
                  );
                })()}
              </div>
              {product.stripe_price_id ? (
                <button
                  onClick={() => setCheckoutOpen(true)}
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium rounded hover:shadow-lg hover:shadow-primary/20 transition-all"
                >
                  Get Started
                </button>
              ) : product.stripe_payment_link ? (
                <a href={product.stripe_payment_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium rounded hover:shadow-lg hover:shadow-primary/20 transition-all">
                  Get Started
                </a>
              ) : (
                <span className="text-xs text-foreground/40 italic">Contact us for access</span>
              )}
            </div>

            <div className="space-y-10">
              {product.full_details && <Block title="What this guide is"><p className="whitespace-pre-line">{product.full_details}</p></Block>}
              {product.who_its_for && <Block title="Who it is for"><p className="whitespace-pre-line">{product.who_its_for}</p></Block>}
              {bullets.length > 0 && (
                <Block title="What's included">
                  <ul className="space-y-2.5">
                    {bullets.map((b, i) => (
                      <li key={i} className="flex gap-3 items-start"><Check size={14} className="text-primary mt-1 shrink-0"/><span>{b}</span></li>
                    ))}
                  </ul>
                </Block>
              )}
              {product.expected_focus && <Block title="Expected wellness focus"><p className="whitespace-pre-line">{product.expected_focus}</p></Block>}
              {product.how_to_use && <Block title="How to use"><p className="whitespace-pre-line">{product.how_to_use}</p></Block>}
            </div>

            {(product.stripe_price_id || product.stripe_payment_link) && (
              <div className="mt-12 text-center">
                {product.stripe_price_id ? (
                  <button
                    onClick={() => setCheckoutOpen(true)}
                    className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-10 py-4 text-xs uppercase tracking-[0.2em] font-medium rounded hover:shadow-lg hover:shadow-primary/20 transition-all"
                  >
                    Get Started — {product.price_cents > 0 ? `$${(product.price_cents / 100).toFixed(2)}` : "Free"}
                  </button>
                ) : (
                  <a href={product.stripe_payment_link!} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-10 py-4 text-xs uppercase tracking-[0.2em] font-medium rounded hover:shadow-lg hover:shadow-primary/20 transition-all">
                    Get Started — {product.price_cents > 0 ? `$${(product.price_cents / 100).toFixed(2)}` : "Free"}
                  </a>
                )}
              </div>
            )}

            <div className="mt-16 pt-8 border-t border-border/30">
              <p className="text-foreground/40 text-xs italic font-body leading-relaxed">
                CELLURAE provides wellness education, lifestyle guidance, and digital resources. For personalized guidance, you can{" "}
                <a
                  href="/booking"
                  className="text-primary hover:text-gold-light not-italic underline underline-offset-2 transition-colors"
                >
                  book a consultation with our team
                </a>
                .
              </p>
            </div>
          </motion.div>
        </div>
      </main>
      <ContactFooter />
      {checkoutOpen && product.stripe_price_id && (
        <StripeCheckoutModal
          priceId={product.stripe_price_id}
          productTitle={product.title}
          onClose={() => setCheckoutOpen(false)}
        />
      )}
    </div>
  );
};

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h2 className="font-display text-xl text-primary mb-3">{title}</h2>
    <div className="text-foreground/70 font-body leading-relaxed">{children}</div>
  </div>
);

export default GuideDetail;
