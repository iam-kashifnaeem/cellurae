import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Plus } from "lucide-react";

type Consultation = {
  id: string;
  contact_name: string;
  contact_email: string;
  scheduled_at: string | null;
  status: "scheduled" | "completed" | "no_show" | "cancelled";
  goals_discussed: string | null;
  recommended_next_step: string | null;
  follow_up_needed: boolean;
  notes: string | null;
  member_id: string | null;
  lead_id: string | null;
  created_at: string;
};

const empty = (): Partial<Consultation> => ({
  contact_name: "", contact_email: "", status: "scheduled", follow_up_needed: false,
});

const ConsultationsTab = () => {
  const [items, setItems] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Consultation> | null>(null);
  const [isNew, setIsNew] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("consultations").select("*").order("scheduled_at", { ascending: false, nullsFirst: false });
    if (error) toast.error(error.message);
    else setItems((data ?? []) as Consultation[]);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing?.contact_name || !editing?.contact_email) return toast.error("Name and email required");
    const payload = {
      contact_name: editing.contact_name,
      contact_email: editing.contact_email,
      status: editing.status ?? "scheduled",
      scheduled_at: editing.scheduled_at || null,
      goals_discussed: editing.goals_discussed || null,
      recommended_next_step: editing.recommended_next_step || null,
      follow_up_needed: editing.follow_up_needed ?? false,
      notes: editing.notes || null,
    };
    const { error } = isNew
      ? await supabase.from("consultations").insert(payload as never)
      : await supabase.from("consultations").update(payload as never).eq("id", editing.id!);
    if (error) return toast.error(error.message);
    toast.success(isNew ? "Consultation added" : "Consultation updated");
    setEditing(null); setIsNew(false); load();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <p className="text-foreground/50 text-sm">{items.length} consultations</p>
        <button onClick={() => { setEditing(empty()); setIsNew(true); }} className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm rounded font-medium hover:opacity-90">
          <Plus size={14} /> Add consultation
        </button>
      </div>

      {loading ? <div className="flex justify-center py-12"><Loader2 className="animate-spin text-primary" /></div>
      : items.length === 0 ? <p className="text-center py-12 text-foreground/40 font-body text-sm">No consultations yet.</p>
      : (
        <div className="overflow-x-auto rounded-lg border border-border/30">
          <table className="w-full text-sm">
            <thead className="bg-card/50 text-foreground/60 text-xs uppercase tracking-wider">
              <tr><th className="text-left p-3">Contact</th><th className="text-left p-3">Scheduled</th><th className="text-left p-3">Status</th><th className="text-left p-3">Follow-up</th><th className="text-left p-3"></th></tr>
            </thead>
            <tbody>
              {items.map((c) => (
                <tr key={c.id} className="border-t border-border/20 text-foreground/80">
                  <td className="p-3"><div className="font-medium">{c.contact_name}</div><div className="text-xs text-foreground/40">{c.contact_email}</div></td>
                  <td className="p-3 text-xs">{c.scheduled_at ? new Date(c.scheduled_at).toLocaleString() : "—"}</td>
                  <td className="p-3"><span className={`px-2 py-1 rounded text-xs ${c.status === "completed" ? "bg-green-500/10 text-green-400" : c.status === "scheduled" ? "bg-blue-500/10 text-blue-400" : "bg-foreground/10 text-foreground/50"}`}>{c.status}</span></td>
                  <td className="p-3 text-xs">{c.follow_up_needed ? <span className="text-yellow-400">Needed</span> : <span className="text-foreground/40">—</span>}</td>
                  <td className="p-3"><button onClick={() => { setEditing(c); setIsNew(false); }} className="text-primary hover:underline text-xs">Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" onClick={() => { setEditing(null); setIsNew(false); }}>
          <div className="bg-background border border-border/50 rounded-lg max-w-2xl w-full p-6 my-8" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl text-foreground mb-5">{isNew ? "Add consultation" : "Edit consultation"}</h3>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input placeholder="Name *" value={editing.contact_name ?? ""} onChange={(e) => setEditing({ ...editing, contact_name: e.target.value })} className="bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              <input placeholder="Email *" value={editing.contact_email ?? ""} onChange={(e) => setEditing({ ...editing, contact_email: e.target.value })} className="bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              <input type="datetime-local" value={editing.scheduled_at ? editing.scheduled_at.slice(0, 16) : ""} onChange={(e) => setEditing({ ...editing, scheduled_at: e.target.value ? new Date(e.target.value).toISOString() : null })} className="bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              <select value={editing.status ?? "scheduled"} onChange={(e) => setEditing({ ...editing, status: e.target.value as Consultation["status"] })} className="bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground">
                <option value="scheduled">Scheduled</option><option value="completed">Completed</option><option value="no_show">No-show</option><option value="cancelled">Cancelled</option>
              </select>
            </div>
            <textarea placeholder="Goals discussed" value={editing.goals_discussed ?? ""} onChange={(e) => setEditing({ ...editing, goals_discussed: e.target.value })} rows={2} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground mb-3" />
            <textarea placeholder="Recommended next step" value={editing.recommended_next_step ?? ""} onChange={(e) => setEditing({ ...editing, recommended_next_step: e.target.value })} rows={2} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground mb-3" />
            <textarea placeholder="Notes" value={editing.notes ?? ""} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} rows={3} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground mb-3" />
            <label className="flex items-center gap-2 text-sm text-foreground/70 mb-5">
              <input type="checkbox" checked={editing.follow_up_needed ?? false} onChange={(e) => setEditing({ ...editing, follow_up_needed: e.target.checked })} />
              Follow-up needed
            </label>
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

export default ConsultationsTab;
