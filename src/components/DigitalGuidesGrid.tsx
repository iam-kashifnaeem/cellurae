import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, Sparkles } from "lucide-react";
import { resolveOriginalPriceCents } from "@/lib/pricing";

export interface PublicProduct {
  id: string;
  slug: string;
  title: string;
  short_description: string | null;
  whats_included: string | null;
  category: string | null;
  price_cents: number;
  compare_at_price_cents: number | null;
  cover_image_url: string | null;
}

export const useDigitalProducts = () => {
  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase
      .from("digital_products")
      .select("id, slug, title, short_description, whats_included, category, price_cents, compare_at_price_cents, sort_order, cover_image_url")
      .eq("status", "published")
      .order("sort_order")
      .then(({ data }) => {
        setProducts((data ?? []) as PublicProduct[]);
        setLoading(false);
      });
  }, []);
  return { products, loading };
};

interface Props {
  variant?: "section" | "page";
  limit?: number;
}

const DigitalGuidesGrid = ({ variant = "section", limit }: Props) => {
  const { products, loading } = useDigitalProducts();
  const list = limit ? products.slice(0, limit) : products;

  if (loading) return null;
  if (list.length === 0 && variant === "section") return null;

  return (
    <div className={variant === "section" ? "" : "max-w-7xl mx-auto"}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {list.map((p, i) => {
          const bullets = (p.whats_included ?? "").replace(/\\n/g, "\n").split(/\n+/).map((s) => s.replace(/^[•\-\*]\s*/, "").trim()).filter(Boolean).slice(0, 4);
          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-card/40 backdrop-blur-sm border border-primary/15 rounded-lg overflow-hidden hover:border-primary/40 transition-all flex flex-col"
            >
              {p.cover_image_url && (
                <Link to={`/guides/${p.slug}`} className="block relative aspect-[4/3] overflow-hidden bg-card/60">
                  <img
                    src={p.cover_image_url}
                    alt={p.title}
                    loading="lazy"
                    onError={(e) => { const c = e.currentTarget.closest("a"); if (c instanceof HTMLElement) c.style.display = "none"; }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                </Link>
              )}
              <div className="p-7 flex flex-col flex-1">
                <div className="absolute -top-px left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
                {p.category && <div className="text-[10px] uppercase tracking-[0.25em] text-primary/70 mb-3">{p.category}</div>}
              <h3 className="font-display text-xl text-foreground mb-3 group-hover:text-primary transition-colors">{p.title}</h3>
              <p className="text-foreground/60 text-sm leading-relaxed mb-5 font-body">{p.short_description}</p>
              {bullets.length > 0 && (
                <ul className="space-y-1.5 mb-6 text-xs text-foreground/55 font-body">
                  {bullets.map((b, idx) => (
                    <li key={idx} className="flex gap-2"><Sparkles size={10} className="text-primary mt-1 shrink-0"/>{b}</li>
                  ))}
                </ul>
              )}
              <div className="mt-auto flex items-center justify-between pt-4 border-t border-primary/10">
                <div className="flex flex-col">
                  {(() => {
                    const orig = resolveOriginalPriceCents(p.price_cents, p.compare_at_price_cents);
                    return (
                      <>
                        <span className="font-display text-lg text-primary inline-flex items-baseline gap-2">
                          {p.price_cents > 0 ? `$${(p.price_cents / 100).toFixed(2)}` : "Free"}
                          {orig && <span className="text-foreground/40 line-through text-xs font-body">${(orig / 100).toFixed(2)}</span>}
                        </span>
                        {orig && <span className="text-[9px] uppercase tracking-[0.25em] text-primary/70 mt-0.5">Launch discount</span>}
                      </>
                    );
                  })()}
                </div>
                <Link to={`/guides/${p.slug}`} className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-foreground/70 hover:text-primary transition-colors">
                  Get Started <ArrowRight size={12}/>
                </Link>
              </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default DigitalGuidesGrid;
