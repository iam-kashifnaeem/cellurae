import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Plus, Copy } from "lucide-react";

type Campaign = {
  id: string;
  slug: string;
  name: string;
  landing_url: string | null;
  description: string | null;
  is_active: boolean;
  created_at: string;
};

const empty = (): Partial<Campaign> => ({ slug: "", name: "", landing_url: "", description: "", is_active: true });

const CampaignsTab = () => {
  const [items, setItems] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Campaign> | null>(null);
  const [isNew, setIsNew] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("campaigns").select("*").order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    else setItems((data ?? []) as Campaign[]);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing?.slug || !editing?.name) return toast.error("Slug and name required");
    const slug = editing.slug.toLowerCase().replace(/[^a-z0-9-]/g, "-");
    const payload = { slug, name: editing.name, landing_url: editing.landing_url || null, description: editing.description || null, is_active: editing.is_active ?? true };
    const { error } = isNew
      ? await supabase.from("campaigns").insert(payload as never)
      : await supabase.from("campaigns").update(payload as never).eq("id", editing.id!);
    if (error) return toast.error(error.message);
    toast.success(isNew ? "Campaign added" : "Campaign updated");
    setEditing(null); setIsNew(false); load();
  };

  const copyLink = (slug: string, url: string | null) => {
    const base = url || `${window.location.origin}/booking`;
    const sep = base.includes("?") ? "&" : "?";
    navigator.clipboard.writeText(`${base}${sep}source=${slug}`);
    toast.success("Tracking link copied");
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <p className="text-foreground/50 text-sm">{items.length} campaigns / sources</p>
        <button onClick={() => { setEditing(empty()); setIsNew(true); }} className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm rounded font-medium hover:opacity-90">
          <Plus size={14} /> Add campaign
        </button>
      </div>
      <p className="text-foreground/40 text-xs mb-5">Append <code className="text-primary">?source=slug</code> to any landing page link to attribute leads.</p>

      {loading ? <div className="flex justify-center py-12"><Loader2 className="animate-spin text-primary" /></div>
      : items.length === 0 ? <p className="text-center py-12 text-foreground/40 font-body text-sm">No campaigns yet.</p>
      : (
        <div className="overflow-x-auto rounded-lg border border-border/30">
          <table className="w-full text-sm">
            <thead className="bg-card/50 text-foreground/60 text-xs uppercase tracking-wider">
              <tr><th className="text-left p-3">Name</th><th className="text-left p-3">Slug</th><th className="text-left p-3">Landing URL</th><th className="text-left p-3">Active</th><th className="text-left p-3"></th></tr>
            </thead>
            <tbody>
              {items.map((c) => (
                <tr key={c.id} className="border-t border-border/20 text-foreground/80">
                  <td className="p-3"><div className="font-medium">{c.name}</div>{c.description && <div className="text-xs text-foreground/40">{c.description}</div>}</td>
                  <td className="p-3 text-xs"><code className="text-primary">{c.slug}</code></td>
                  <td className="p-3 text-xs text-foreground/50 truncate max-w-xs">{c.landing_url ?? "—"}</td>
                  <td className="p-3"><span className={`px-2 py-1 rounded text-xs ${c.is_active ? "bg-green-500/10 text-green-400" : "bg-foreground/10 text-foreground/50"}`}>{c.is_active ? "Active" : "Inactive"}</span></td>
                  <td className="p-3 flex gap-3">
                    <button onClick={() => copyLink(c.slug, c.landing_url)} className="text-primary hover:underline text-xs inline-flex items-center gap-1"><Copy size={12} /> Link</button>
                    <button onClick={() => { setEditing(c); setIsNew(false); }} className="text-primary hover:underline text-xs">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => { setEditing(null); setIsNew(false); }}>
          <div className="bg-background border border-border/50 rounded-lg max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl text-foreground mb-5">{isNew ? "Add campaign" : "Edit campaign"}</h3>
            <div className="space-y-3 mb-5">
              <input placeholder="Name (e.g. Spring IG Campaign)" value={editing.name ?? ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              <input placeholder="Slug (e.g. spring-ig)" value={editing.slug ?? ""} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              <input placeholder="Landing URL (optional)" value={editing.landing_url ?? ""} onChange={(e) => setEditing({ ...editing, landing_url: e.target.value })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              <textarea placeholder="Description (internal)" value={editing.description ?? ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} rows={2} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              <label className="flex items-center gap-2 text-sm text-foreground/70">
                <input type="checkbox" checked={editing.is_active ?? true} onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })} />
                Active
              </label>
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => { setEditing(null); setIsNew(false); }} className="px-4 py-2 text-sm text-foreground/60 hover:text-foreground">Cancel</button>
              <button onClick={save} className="px-5 py-2 text-sm bg-primary text-primary-foreground rounded font-medium hover:opacity-90">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CampaignsTab;
