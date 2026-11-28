import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Plus, Upload, Edit2, Trash2, Eye, EyeOff, Send, Download, X, Zap } from "lucide-react";
import { resolveOriginalPriceCents } from "@/lib/pricing";

type Status = "draft" | "published" | "hidden";
type DeliveryStatus = "pending" | "sent" | "failed";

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
  status: Status;
  stripe_payment_link: string | null;
  stripe_price_id: string | null;
  bundle_includes: string[];
  pdf_storage_path: string | null;
  pdf_storage_paths: string[];
  email_delivery_enabled: boolean;
  notes: string | null;
  sort_order: number;
}

const MAX_FILES = 4;

interface Purchase {
  id: string;
  product_id: string | null;
  client_name: string | null;
  client_email: string;
  amount_cents: number | null;
  purchased_at: string;
  delivery_status: DeliveryStatus;
  delivered_at: string | null;
  notes: string | null;
}

const empty = (): Partial<Product> => ({
  slug: "", title: "", short_description: "", full_details: "", whats_included: "",
  who_its_for: "", how_to_use: "", expected_focus: "", category: "", price_cents: 0,
  compare_at_price_cents: null,
  status: "draft", stripe_payment_link: "", stripe_price_id: "", bundle_includes: [],
  pdf_storage_paths: [],
  email_delivery_enabled: true, notes: "", sort_order: 0,
});

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const DigitalProductsTab = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<"products" | "purchases">("products");
  const [editing, setEditing] = useState<Partial<Product> | null>(null);
  const [pdfFiles, setPdfFiles] = useState<File[]>([]);
  const [saving, setSaving] = useState(false);
  const [showPurchaseForm, setShowPurchaseForm] = useState(false);
  const [newPurchase, setNewPurchase] = useState({ product_id: "", client_name: "", client_email: "", amount_cents: 0 });

  const load = async () => {
    setLoading(true);
    const [p, q] = await Promise.all([
      supabase.from("digital_products").select("*").order("sort_order").order("created_at"),
      supabase.from("digital_product_purchases").select("*").order("purchased_at", { ascending: false }),
    ]);
    if (p.error) toast.error(p.error.message); else setProducts((p.data ?? []) as Product[]);
    if (q.error) toast.error(q.error.message); else setPurchases((q.data ?? []) as Purchase[]);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing) return;
    if (!editing.title?.trim()) return toast.error("Title required");
    setSaving(true);
    try {
      const slug = (editing.slug || slugify(editing.title)).trim();

      // Existing paths kept as-is, plus any newly uploaded files
      let pdf_storage_paths = [...(editing.pdf_storage_paths ?? [])];
      if (pdfFiles.length > 0) {
        if (pdf_storage_paths.length + pdfFiles.length > MAX_FILES) {
          throw new Error(`A product can have at most ${MAX_FILES} files`);
        }
        for (const file of pdfFiles) {
          const path = `${slug}/${Date.now()}-${file.name}`;
          const up = await supabase.storage.from("digital-products").upload(path, file, { upsert: true });
          if (up.error) throw up.error;
          pdf_storage_paths.push(path);
        }
      }

      // Keep the legacy single-file column in sync (first file) for backward compat
      const pdf_storage_path = pdf_storage_paths[0] ?? null;

      const payload = {
        slug,
        title: editing.title!,
        short_description: editing.short_description || null,
        full_details: editing.full_details || null,
        whats_included: editing.whats_included || null,
        who_its_for: editing.who_its_for || null,
        how_to_use: editing.how_to_use || null,
        expected_focus: editing.expected_focus || null,
        category: editing.category || null,
        price_cents: Number(editing.price_cents) || 0,
        compare_at_price_cents:
          editing.compare_at_price_cents != null && Number(editing.compare_at_price_cents) > 0
            ? Number(editing.compare_at_price_cents)
            : null,
        status: (editing.status ?? "draft") as Status,
        stripe_payment_link: editing.stripe_payment_link || null,
        stripe_price_id: editing.stripe_price_id || null,
        bundle_includes: editing.bundle_includes ?? [],
        email_delivery_enabled: editing.email_delivery_enabled ?? true,
        notes: editing.notes || null,
        sort_order: Number(editing.sort_order) || 0,
        pdf_storage_path,
        pdf_storage_paths,
      };
      const res = editing.id
        ? await supabase.from("digital_products").update(payload).eq("id", editing.id)
        : await supabase.from("digital_products").insert(payload).select("id").single();
      if (res.error) throw res.error;

      const productId = editing.id ?? (res as any).data?.id;
      const isBundle = (payload.bundle_includes ?? []).length > 0;
      // Auto-sync to Stripe so checkout never errors. Skip free items and bundles
      // (bundles are delivered as PDFs only, no separate Stripe price needed
      // unless explicitly priced — which we still try). Always try if priced.
      let syncMessage = "";
      if (productId && payload.price_cents >= 50) {
        try {
          const { data: sync, error: syncErr } = await supabase.functions.invoke("sync-stripe-product", {
            body: { productId },
          });
          if (syncErr) throw syncErr;
          if (!sync?.ok) throw new Error(sync?.errors?.sandbox || sync?.errors?.live || "Sync failed");
          syncMessage = " · Stripe synced";
        } catch (e: any) {
          syncMessage = ` · Stripe sync failed: ${e.message ?? e}`;
        }
      }

      toast.success((editing.id ? "Product updated" : "Product created") + syncMessage);
      setEditing(null); setPdfFiles([]);
      await load();
    } catch (e: any) {
      toast.error(e.message);
    } finally { setSaving(false); }
  };

  const syncStripe = async (p: Product) => {
    if (p.price_cents < 50) return toast.error("Set a price of at least $0.50 first");
    const t = toast.loading("Syncing to Stripe…");
    try {
      const { data, error } = await supabase.functions.invoke("sync-stripe-product", {
        body: { productId: p.id },
      });
      if (error) throw error;
      if (!data?.ok) throw new Error(data?.errors?.sandbox || data?.errors?.live || "Sync failed");
      toast.success(`Synced (${Object.keys(data.results || {}).join(" + ")})`, { id: t });
      load();
    } catch (e: any) {
      toast.error(e.message ?? "Sync failed", { id: t });
    }
  };

  const removeExistingFile = async (path: string) => {
    if (!editing) return;
    if (!confirm(`Remove ${path.split("/").pop()}?`)) return;
    await supabase.storage.from("digital-products").remove([path]);
    const next = (editing.pdf_storage_paths ?? []).filter((p) => p !== path);
    setEditing({ ...editing, pdf_storage_paths: next, pdf_storage_path: next[0] ?? null });
  };

  const remove = async (p: Product) => {
    if (!confirm(`Delete "${p.title}"?`)) return;
    const allPaths = [
      ...(p.pdf_storage_paths ?? []),
      ...(p.pdf_storage_path && !(p.pdf_storage_paths ?? []).includes(p.pdf_storage_path) ? [p.pdf_storage_path] : []),
    ];
    if (allPaths.length > 0) await supabase.storage.from("digital-products").remove(allPaths);
    const { error } = await supabase.from("digital_products").delete().eq("id", p.id);
    if (error) toast.error(error.message); else { toast.success("Deleted"); load(); }
  };

  const toggleStatus = async (p: Product) => {
    const next: Status = p.status === "published" ? "hidden" : "published";
    const { error } = await supabase.from("digital_products").update({ status: next }).eq("id", p.id);
    if (error) toast.error(error.message); else { toast.success(`Now ${next}`); load(); }
  };

  const downloadPdf = async (p: Product) => {
    if (!p.pdf_storage_path) return toast.error("No PDF uploaded");
    const t = toast.loading("Preparing download...");
    try {
      const { data, error } = await supabase.storage.from("digital-products").download(p.pdf_storage_path);
      if (error) throw error;
      const url = URL.createObjectURL(data);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${p.slug || "guide"}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.success("Downloaded", { id: t });
    } catch (e: any) {
      toast.error(e.message ?? "Download failed", { id: t });
    }
  };

  const previewPdf = async (p: Product) => {
    if (!p.pdf_storage_path) return toast.error("No PDF uploaded");
    const { data, error } = await supabase.storage.from("digital-products").createSignedUrl(p.pdf_storage_path, 300);
    if (error) return toast.error(error.message);
    window.open(data.signedUrl, "_blank");
  };

  const sendPdf = async (purchase: Purchase) => {
    const product = products.find((p) => p.id === purchase.product_id);
    if (!product) return toast.error("Product not found");
    const paths = (product.pdf_storage_paths?.length ? product.pdf_storage_paths : product.pdf_storage_path ? [product.pdf_storage_path] : []);
    if (paths.length === 0) return toast.error("Product has no PDF uploaded");
    const t = toast.loading("Generating download link(s) & sending email...");
    try {
      const downloads: Array<{ title: string; url: string }> = [];
      for (let i = 0; i < paths.length; i++) {
        const { data: signed, error: se } = await supabase.storage
          .from("digital-products")
          .createSignedUrl(paths[i], 72 * 3600);
        if (se) throw se;
        const label = paths.length > 1 ? `${product.title} (${i + 1}/${paths.length})` : product.title;
        downloads.push({ title: label, url: signed.signedUrl });
      }
      const { error: ee } = await supabase.functions.invoke("send-transactional-email", {
        body: {
          templateName: "digital-product-delivery",
          recipientEmail: purchase.client_email,
          idempotencyKey: `digital-delivery-${purchase.id}-${Date.now()}`,
          templateData: {
            clientName: purchase.client_name ?? undefined,
            productTitle: product.title,
            downloadUrl: downloads[0].url,
            expiresInHours: 72,
            downloads,
            isBundle: downloads.length > 1,
          },
        },
      });
      if (ee) throw ee;
      await supabase.from("digital_product_purchases").update({
        delivery_status: "sent" as DeliveryStatus,
        delivered_at: new Date().toISOString(),
      }).eq("id", purchase.id);
      toast.success("PDF sent", { id: t });
      load();
    } catch (e: any) {
      await supabase.from("digital_product_purchases").update({ delivery_status: "failed" as DeliveryStatus }).eq("id", purchase.id);
      toast.error(e.message ?? "Failed to send", { id: t });
      load();
    }
  };

  const recordPurchase = async () => {
    if (!newPurchase.client_email || !newPurchase.product_id) return toast.error("Email & product required");
    const { error } = await supabase.from("digital_product_purchases").insert({
      product_id: newPurchase.product_id,
      client_name: newPurchase.client_name || null,
      client_email: newPurchase.client_email,
      amount_cents: Number(newPurchase.amount_cents) || null,
      delivery_status: "pending" as DeliveryStatus,
    });
    if (error) return toast.error(error.message);
    toast.success("Purchase recorded");
    setShowPurchaseForm(false);
    setNewPurchase({ product_id: "", client_name: "", client_email: "", amount_cents: 0 });
    load();
  };

  const deletePurchase = async (id: string) => {
    if (!confirm("Delete this purchase record?")) return;
    const { error } = await supabase.from("digital_product_purchases").delete().eq("id", id);
    if (error) toast.error(error.message); else { toast.success("Deleted"); load(); }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button onClick={() => setView("products")} className={`px-3 py-1.5 text-sm rounded ${view === "products" ? "bg-primary/20 text-primary" : "text-foreground/60 hover:text-foreground"}`}>Products ({products.length})</button>
          <button onClick={() => setView("purchases")} className={`px-3 py-1.5 text-sm rounded ${view === "purchases" ? "bg-primary/20 text-primary" : "text-foreground/60 hover:text-foreground"}`}>Purchases ({purchases.length})</button>
        </div>
        {view === "products" ? (
          <button onClick={() => setEditing(empty())} className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-sm rounded hover:bg-primary/90"><Plus size={14} /> New product</button>
        ) : (
          <button onClick={() => setShowPurchaseForm(true)} className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-sm rounded hover:bg-primary/90"><Plus size={14} /> Record purchase</button>
        )}
      </div>

      {view === "products" && (
        <div className="bg-card/30 border border-border/30 rounded overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-foreground/50 text-xs uppercase tracking-wider">
              <tr className="border-b border-border/30">
                <th className="text-left px-4 py-3">Title</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Price</th>
                <th className="text-left px-4 py-3">PDF</th>
                <th className="text-left px-4 py-3">Stripe</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-border/20">
                  <td className="px-4 py-3">
                    <div className="font-medium text-foreground">{p.title}</div>
                    <div className="text-foreground/40 text-xs">/{p.slug}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded ${p.status === "published" ? "bg-green-500/15 text-green-400" : p.status === "hidden" ? "bg-yellow-500/15 text-yellow-400" : "bg-foreground/10 text-foreground/60"}`}>{p.status}</span>
                  </td>
                  <td className="px-4 py-3 text-foreground/80">
                    {(() => {
                      const orig = resolveOriginalPriceCents(p.price_cents, p.compare_at_price_cents);
                      return (
                        <span className="inline-flex items-baseline gap-1.5">
                          <span>${(p.price_cents / 100).toFixed(2)}</span>
                          {orig && <span className="text-foreground/40 line-through text-xs">${(orig / 100).toFixed(2)}</span>}
                        </span>
                      );
                    })()}
                  </td>
                  <td className="px-4 py-3">{(p.pdf_storage_paths?.length ?? 0) > 0 || p.pdf_storage_path ? (
                    <div className="inline-flex items-center gap-2">
                      <span className="text-xs text-foreground/60">{p.pdf_storage_paths?.length || (p.pdf_storage_path ? 1 : 0)} file{(p.pdf_storage_paths?.length ?? (p.pdf_storage_path ? 1 : 0)) === 1 ? "" : "s"}</span>
                      <button onClick={() => downloadPdf(p)} title="Download first PDF" className="text-primary hover:underline inline-flex items-center gap-1"><Download size={12}/></button>
                      <button onClick={() => previewPdf(p)} title="Preview first PDF" className="text-foreground/50 hover:text-foreground inline-flex items-center gap-1"><Eye size={12}/></button>
                    </div>
                  ) : <span className="text-foreground/30">—</span>}</td>
                  <td className="px-4 py-3">{p.stripe_price_id ? <span className="text-green-400 text-xs">✓ {p.stripe_price_id.slice(0, 14)}…</span> : p.stripe_payment_link ? <span className="text-yellow-400 text-xs">link only</span> : <span className="text-red-400 text-xs">missing</span>}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1">
                      <button onClick={() => syncStripe(p)} title="Sync to Stripe" className="p-1.5 text-foreground/60 hover:text-primary"><Zap size={14}/></button>
                      <button onClick={() => toggleStatus(p)} title={p.status === "published" ? "Hide" : "Publish"} className="p-1.5 text-foreground/60 hover:text-primary">{p.status === "published" ? <EyeOff size={14}/> : <Eye size={14}/>}</button>
                      <button onClick={() => setEditing(p)} className="p-1.5 text-foreground/60 hover:text-primary"><Edit2 size={14}/></button>
                      <button onClick={() => remove(p)} className="p-1.5 text-foreground/60 hover:text-red-400"><Trash2 size={14}/></button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && <tr><td colSpan={6} className="px-4 py-12 text-center text-foreground/40">No products yet</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {view === "purchases" && (
        <div className="bg-card/30 border border-border/30 rounded overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-foreground/50 text-xs uppercase tracking-wider">
              <tr className="border-b border-border/30">
                <th className="text-left px-4 py-3">Client</th>
                <th className="text-left px-4 py-3">Product</th>
                <th className="text-left px-4 py-3">Date</th>
                <th className="text-left px-4 py-3">Delivery</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {purchases.map((q) => {
                const product = products.find((p) => p.id === q.product_id);
                return (
                  <tr key={q.id} className="border-b border-border/20">
                    <td className="px-4 py-3">
                      <div className="text-foreground">{q.client_name ?? "—"}</div>
                      <div className="text-foreground/50 text-xs">{q.client_email}</div>
                    </td>
                    <td className="px-4 py-3 text-foreground/80">{product?.title ?? "—"}</td>
                    <td className="px-4 py-3 text-foreground/60 text-xs">{new Date(q.purchased_at).toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded ${q.delivery_status === "sent" ? "bg-green-500/15 text-green-400" : q.delivery_status === "failed" ? "bg-red-500/15 text-red-400" : "bg-yellow-500/15 text-yellow-400"}`}>{q.delivery_status}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex gap-1">
                        <button onClick={() => sendPdf(q)} title="Send PDF" className="p-1.5 text-foreground/60 hover:text-primary"><Send size={14}/></button>
                        <button onClick={() => deletePurchase(q.id)} className="p-1.5 text-foreground/60 hover:text-red-400"><Trash2 size={14}/></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {purchases.length === 0 && <tr><td colSpan={5} className="px-4 py-12 text-center text-foreground/40">No purchases yet</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit modal */}
      {editing && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-card border border-border/40 rounded-lg max-w-3xl w-full my-8 p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-display text-xl text-foreground">{editing.id ? "Edit product" : "New product"}</h3>
              <button onClick={() => { setEditing(null); setPdfFiles([]); }} className="text-foreground/60 hover:text-foreground"><X size={18}/></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <Field label="Title *"><input value={editing.title ?? ""} onChange={(e) => setEditing({ ...editing, title: e.target.value, slug: editing.slug || slugify(e.target.value) })} className={inputCls}/></Field>
              <Field label="Slug"><input value={editing.slug ?? ""} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className={inputCls}/></Field>
              <Field label="Category"><input value={editing.category ?? ""} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className={inputCls}/></Field>
              <Field label="Price (USD)"><input type="number" step="0.01" value={(editing.price_cents ?? 0) / 100} onChange={(e) => setEditing({ ...editing, price_cents: Math.round(Number(e.target.value) * 100) })} className={inputCls}/></Field>
              <Field label="Original price (USD) — optional, shown as strikethrough">
                <input
                  type="number"
                  step="0.01"
                  placeholder="Auto-mapped if blank ($49→$79.99, $99→$149.99, $129→$199, $199→$299)"
                  value={editing.compare_at_price_cents != null ? (editing.compare_at_price_cents / 100).toString() : ""}
                  onChange={(e) => {
                    const v = e.target.value.trim();
                    setEditing({
                      ...editing,
                      compare_at_price_cents: v === "" ? null : Math.round(Number(v) * 100),
                    });
                  }}
                  className={inputCls}
                />
              </Field>
              <Field label="Status">
                <select value={editing.status ?? "draft"} onChange={(e) => setEditing({ ...editing, status: e.target.value as Status })} className={inputCls}>
                  <option value="draft">Draft</option><option value="published">Published</option><option value="hidden">Hidden</option>
                </select>
              </Field>
              <Field label="Sort order"><input type="number" value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} className={inputCls}/></Field>
              <Field label="Stripe price ID (lookup_key)" className="sm:col-span-2"><input value={editing.stripe_price_id ?? ""} onChange={(e) => setEditing({ ...editing, stripe_price_id: e.target.value })} placeholder="e.g. guide_metabolic_reset_onetime" className={inputCls}/></Field>
              <Field label="Stripe payment link (legacy fallback)" className="sm:col-span-2"><input value={editing.stripe_payment_link ?? ""} onChange={(e) => setEditing({ ...editing, stripe_payment_link: e.target.value })} placeholder="https://buy.stripe.com/..." className={inputCls}/></Field>
              <Field label="Bundle includes (for bundle products only — sends multiple PDFs)" className="sm:col-span-2">
                <div className="space-y-1.5 max-h-40 overflow-y-auto bg-background/40 border border-border/40 rounded p-3">
                  {products.filter((p) => p.id !== editing.id && (!p.bundle_includes || p.bundle_includes.length === 0)).map((p) => {
                    const checked = (editing.bundle_includes ?? []).includes(p.id);
                    return (
                      <label key={p.id} className="flex items-center gap-2 text-xs text-foreground/70 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            const cur = editing.bundle_includes ?? [];
                            setEditing({
                              ...editing,
                              bundle_includes: e.target.checked ? [...cur, p.id] : cur.filter((id) => id !== p.id),
                            });
                          }}
                        />
                        {p.title}
                      </label>
                    );
                  })}
                  {products.filter((p) => p.id !== editing.id && (!p.bundle_includes || p.bundle_includes.length === 0)).length === 0 && (
                    <div className="text-xs text-foreground/40">No individual guides available to include.</div>
                  )}
                </div>
              </Field>
              <Field label="Short description" className="sm:col-span-2"><textarea rows={2} value={editing.short_description ?? ""} onChange={(e) => setEditing({ ...editing, short_description: e.target.value })} className={inputCls}/></Field>
              <Field label="Full details" className="sm:col-span-2"><textarea rows={3} value={editing.full_details ?? ""} onChange={(e) => setEditing({ ...editing, full_details: e.target.value })} className={inputCls}/></Field>
              <Field label="What's included" className="sm:col-span-2"><textarea rows={4} value={editing.whats_included ?? ""} onChange={(e) => setEditing({ ...editing, whats_included: e.target.value })} placeholder="One bullet per line" className={inputCls}/></Field>
              <Field label="Who it's for"><textarea rows={2} value={editing.who_its_for ?? ""} onChange={(e) => setEditing({ ...editing, who_its_for: e.target.value })} className={inputCls}/></Field>
              <Field label="How to use"><textarea rows={2} value={editing.how_to_use ?? ""} onChange={(e) => setEditing({ ...editing, how_to_use: e.target.value })} className={inputCls}/></Field>
              <Field label="Expected wellness focus" className="sm:col-span-2"><textarea rows={2} value={editing.expected_focus ?? ""} onChange={(e) => setEditing({ ...editing, expected_focus: e.target.value })} className={inputCls}/></Field>
              <Field label="Internal notes" className="sm:col-span-2"><textarea rows={2} value={editing.notes ?? ""} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} className={inputCls}/></Field>
              <Field label={`PDF files (up to ${MAX_FILES})`} className="sm:col-span-2">
                <div className="space-y-2">
                  {(editing.pdf_storage_paths ?? []).length > 0 && (
                    <ul className="space-y-1.5">
                      {(editing.pdf_storage_paths ?? []).map((path, i) => (
                        <li key={path} className="flex items-center gap-2 text-xs bg-background/40 border border-border/30 rounded px-2.5 py-1.5">
                          <span className="text-foreground/40">{i + 1}.</span>
                          <span className="text-foreground/70 truncate flex-1">{path.split("/").pop()}</span>
                          <button type="button" onClick={() => removeExistingFile(path)} className="text-red-400 hover:text-red-300" title="Remove file"><X size={12}/></button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {pdfFiles.length > 0 && (
                    <ul className="space-y-1.5">
                      {pdfFiles.map((f, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs bg-primary/5 border border-primary/20 rounded px-2.5 py-1.5">
                          <span className="text-primary/60">+ new</span>
                          <span className="text-foreground/80 truncate flex-1">{f.name}</span>
                          <button type="button" onClick={() => setPdfFiles(pdfFiles.filter((_, idx) => idx !== i))} className="text-red-400 hover:text-red-300"><X size={12}/></button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {((editing.pdf_storage_paths ?? []).length + pdfFiles.length) < MAX_FILES && (
                    <label className="inline-flex items-center gap-2 px-3 py-2 border border-border/40 rounded text-foreground/70 hover:text-foreground cursor-pointer text-xs">
                      <Upload size={14}/> Add PDF
                      <input
                        type="file"
                        accept="application/pdf"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                          const incoming = Array.from(e.target.files ?? []);
                          const existing = (editing.pdf_storage_paths ?? []).length;
                          const room = MAX_FILES - existing - pdfFiles.length;
                          if (incoming.length > room) {
                            toast.error(`Only ${room} more file${room === 1 ? "" : "s"} allowed (max ${MAX_FILES})`);
                          }
                          setPdfFiles([...pdfFiles, ...incoming.slice(0, room)]);
                          e.target.value = "";
                        }}
                      />
                    </label>
                  )}
                  <p className="text-[11px] text-foreground/40">Customers receive a download link for each file in the delivery email.</p>
                </div>
              </Field>
              <Field label=""><label className="flex items-center gap-2 text-foreground/70"><input type="checkbox" checked={editing.email_delivery_enabled ?? true} onChange={(e) => setEditing({ ...editing, email_delivery_enabled: e.target.checked })}/> Email delivery enabled</label></Field>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button onClick={() => { setEditing(null); setPdfFiles([]); }} className="px-4 py-2 text-sm text-foreground/60 hover:text-foreground">Cancel</button>
              <button onClick={save} disabled={saving} className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-sm rounded disabled:opacity-50">{saving && <Loader2 size={14} className="animate-spin"/>} Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Record purchase modal */}
      {showPurchaseForm && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border/40 rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-display text-xl text-foreground">Record purchase</h3>
              <button onClick={() => setShowPurchaseForm(false)} className="text-foreground/60 hover:text-foreground"><X size={18}/></button>
            </div>
            <div className="space-y-3 text-sm">
              <Field label="Product *">
                <select value={newPurchase.product_id} onChange={(e) => setNewPurchase({ ...newPurchase, product_id: e.target.value })} className={inputCls}>
                  <option value="">Select…</option>
                  {products.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}
                </select>
              </Field>
              <Field label="Client name"><input value={newPurchase.client_name} onChange={(e) => setNewPurchase({ ...newPurchase, client_name: e.target.value })} className={inputCls}/></Field>
              <Field label="Client email *"><input type="email" value={newPurchase.client_email} onChange={(e) => setNewPurchase({ ...newPurchase, client_email: e.target.value })} className={inputCls}/></Field>
              <Field label="Amount (USD)"><input type="number" step="0.01" value={newPurchase.amount_cents / 100} onChange={(e) => setNewPurchase({ ...newPurchase, amount_cents: Math.round(Number(e.target.value) * 100) })} className={inputCls}/></Field>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button onClick={() => setShowPurchaseForm(false)} className="px-4 py-2 text-sm text-foreground/60 hover:text-foreground">Cancel</button>
              <button onClick={recordPurchase} className="bg-primary text-primary-foreground px-4 py-2 text-sm rounded">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const inputCls = "w-full bg-background border border-border/40 rounded px-3 py-2 text-foreground text-sm focus:outline-none focus:border-primary/50";
const Field = ({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) => (
  <div className={className}>
    {label && <label className="block text-foreground/60 text-xs mb-1">{label}</label>}
    {children}
  </div>
);

export default DigitalProductsTab;
