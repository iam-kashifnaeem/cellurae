import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Plus, FileText, FileSpreadsheet, Download } from "lucide-react";
import * as XLSX from "xlsx";
import GenerateAgreementModal from "./GenerateAgreementModal";

type Member = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  payment_status: "unpaid" | "paid" | "refunded" | "comped";
  access_status: "active" | "suspended" | "revoked" | "pending";
  category: "community_only" | "community_plus_nutrition" | "community_plus_products" | "community_plus_advanced" | "community_plus_multiple";
  source: string | null;
  joined_at: string | null;
  paid_at: string | null;
  amount_paid_cents: number | null;
  notes: string | null;
  created_at: string;
  journey_status: "active" | "paused" | "completed";
  follow_up_status: "none" | "waiting" | "done";
  doctor_referral: boolean;
  date_of_birth: string | null;
  starting_weight_kg: number | null;
  wellness_goal: string | null;
};

const CATEGORY_LABEL: Record<Member["category"], string> = {
  community_only: "Community only",
  community_plus_nutrition: "Community + nutrition",
  community_plus_products: "Community + products",
  community_plus_advanced: "Community + advanced",
  community_plus_multiple: "Community + multiple",
};

const empty = (): Partial<Member> => ({
  name: "", email: "", phone: "", payment_status: "unpaid", access_status: "pending",
  category: "community_only", source: "", notes: "",
  journey_status: "active", follow_up_status: "none", doctor_referral: false,
  wellness_goal: "",
});

const MembersTab = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Member> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [agreementMember, setAgreementMember] = useState<Member | null>(null);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase.from("community_members").select("*").order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    else setMembers((data ?? []) as Member[]);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing?.name || !editing?.email) return toast.error("Name and email required");
    const payload = {
      name: editing.name,
      email: editing.email,
      phone: editing.phone || null,
      payment_status: editing.payment_status ?? "unpaid",
      access_status: editing.access_status ?? "pending",
      category: editing.category ?? "community_only",
      source: editing.source || null,
      notes: editing.notes || null,
      joined_at: editing.joined_at,
      paid_at: editing.paid_at,
      amount_paid_cents: editing.amount_paid_cents ?? null,
      journey_status: editing.journey_status ?? "active",
      follow_up_status: editing.follow_up_status ?? "none",
      doctor_referral: !!editing.doctor_referral,
      date_of_birth: editing.date_of_birth || null,
      starting_weight_kg: editing.starting_weight_kg ?? null,
      wellness_goal: editing.wellness_goal || null,
    };

    const { error } = isNew
      ? await supabase.from("community_members").insert(payload as never)
      : await supabase.from("community_members").update(payload as never).eq("id", editing.id!);

    if (error) return toast.error(error.message);
    toast.success(isNew ? "Member added" : "Member updated");
    setEditing(null);
    setIsNew(false);
    load();
  };

  const exportRows = () =>
    members.map((m) => ({
      Name: m.name,
      Email: m.email,
      Phone: m.phone ?? "",
      Category: CATEGORY_LABEL[m.category],
      Journey: m.journey_status,
      Payment: m.payment_status,
      Access: m.access_status,
      "Follow-up": m.follow_up_status,
      "Doctor referral": m.doctor_referral ? "Yes" : "No",
      "Wellness goal": m.wellness_goal ?? "",
      "Starting weight (kg)": m.starting_weight_kg ?? "",
      "Date of birth": m.date_of_birth ?? "",
      Source: m.source ?? "",
      "Amount paid (cents)": m.amount_paid_cents ?? "",
      "Paid at": m.paid_at ?? "",
      "Joined at": m.joined_at ?? "",
      Notes: m.notes ?? "",
    }));

  const triggerDownload = (blob: Blob, name: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportCsv = () => {
    if (!members.length) return toast.error("No members to export");
    const ws = XLSX.utils.json_to_sheet(exportRows());
    const csv = XLSX.utils.sheet_to_csv(ws);
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    triggerDownload(blob, `cellurae-members-${new Date().toISOString().slice(0, 10)}.csv`);
    toast.success("CSV downloaded");
  };

  const exportXlsx = () => {
    if (!members.length) return toast.error("No members to export");
    const ws = XLSX.utils.json_to_sheet(exportRows());
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Members");
    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    triggerDownload(
      new Blob([wbout], { type: "application/octet-stream" }),
      `cellurae-members-${new Date().toISOString().slice(0, 10)}.xlsx`
    );
    toast.success("Excel downloaded");
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-5 gap-3 flex-wrap">
        <p className="text-foreground/50 text-sm">{members.length} members</p>
        <div className="flex items-center gap-2">
          <button onClick={exportCsv} className="inline-flex items-center gap-1.5 px-3 py-2 border border-border/40 text-xs rounded hover:bg-card/50">
            <Download size={12} /> CSV
          </button>
          <button onClick={exportXlsx} className="inline-flex items-center gap-1.5 px-3 py-2 border border-border/40 text-xs rounded hover:bg-card/50">
            <FileSpreadsheet size={12} /> Excel
          </button>
          <button onClick={() => { setEditing(empty()); setIsNew(true); }} className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm rounded font-medium hover:opacity-90">
            <Plus size={14} /> Add member
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="animate-spin text-primary" /></div>
      ) : members.length === 0 ? (
        <p className="text-center py-12 text-foreground/40 font-body text-sm">No members yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border/30">
          <table className="w-full text-sm">
            <thead className="bg-card/50 text-foreground/60 text-xs uppercase tracking-wider">
              <tr>
                <th className="text-left p-3">Member</th>
                <th className="text-left p-3">Category</th>
                <th className="text-left p-3">Journey</th>
                <th className="text-left p-3">Payment</th>
                <th className="text-left p-3">Access</th>
                <th className="text-left p-3">Follow-up</th>
                <th className="text-left p-3">Joined</th>
                <th className="text-left p-3"></th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.id} className="border-t border-border/20 text-foreground/80">
                  <td className="p-3">
                    <div className="font-medium flex items-center gap-2">
                      {m.name}
                      {m.doctor_referral && <span className="text-[9px] uppercase tracking-wider bg-primary/20 text-primary px-1.5 py-0.5 rounded">Dr. ref</span>}
                    </div>
                    <div className="text-xs text-foreground/40">{m.email}</div>
                  </td>
                  <td className="p-3 text-xs">{CATEGORY_LABEL[m.category]}</td>
                  <td className="p-3"><span className={`px-2 py-1 rounded text-xs ${m.journey_status === "active" ? "bg-green-500/10 text-green-400" : m.journey_status === "paused" ? "bg-yellow-500/10 text-yellow-400" : "bg-foreground/10 text-foreground/50"}`}>{m.journey_status}</span></td>
                  <td className="p-3"><span className={`px-2 py-1 rounded text-xs ${m.payment_status === "paid" ? "bg-green-500/10 text-green-400" : m.payment_status === "comped" ? "bg-blue-500/10 text-blue-400" : m.payment_status === "refunded" ? "bg-red-500/10 text-red-400" : "bg-foreground/10 text-foreground/50"}`}>{m.payment_status}</span></td>
                  <td className="p-3"><span className={`px-2 py-1 rounded text-xs ${m.access_status === "active" ? "bg-green-500/10 text-green-400" : m.access_status === "pending" ? "bg-yellow-500/10 text-yellow-400" : "bg-red-500/10 text-red-400"}`}>{m.access_status}</span></td>
                  <td className="p-3 text-xs"><span className={m.follow_up_status === "waiting" ? "text-yellow-400" : m.follow_up_status === "done" ? "text-foreground/40" : "text-foreground/40"}>{m.follow_up_status}</span></td>
                  <td className="p-3 text-xs text-foreground/50">{m.joined_at ? new Date(m.joined_at).toLocaleDateString() : "—"}</td>
                  <td className="p-3 whitespace-nowrap">
                    <button onClick={() => { setEditing(m); setIsNew(false); }} className="text-primary hover:underline text-xs mr-3">Edit</button>
                    <button onClick={() => setAgreementMember(m)} className="text-primary hover:underline text-xs inline-flex items-center gap-1"><FileText size={11} /> Agreement</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" onClick={() => { setEditing(null); setIsNew(false); }}>
          <div className="bg-background border border-border/50 rounded-lg max-w-2xl w-full p-6 my-8" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl text-foreground mb-5">{isNew ? "Add member" : "Edit member"}</h3>

            <div className="grid grid-cols-2 gap-3 mb-3">
              <input placeholder="Name *" value={editing.name ?? ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              <input placeholder="Email *" value={editing.email ?? ""} onChange={(e) => setEditing({ ...editing, email: e.target.value })} className="bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              <input placeholder="Phone" value={editing.phone ?? ""} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} className="bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              <input placeholder="Source / campaign" value={editing.source ?? ""} onChange={(e) => setEditing({ ...editing, source: e.target.value })} className="bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
            </div>

            <div className="grid grid-cols-3 gap-3 mb-3">
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Category (internal)</label>
                <select value={editing.category ?? "community_only"} onChange={(e) => setEditing({ ...editing, category: e.target.value as Member["category"] })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground">
                  {Object.entries(CATEGORY_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Payment</label>
                <select value={editing.payment_status ?? "unpaid"} onChange={(e) => setEditing({ ...editing, payment_status: e.target.value as Member["payment_status"] })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground">
                  <option value="unpaid">Unpaid</option><option value="paid">Paid</option><option value="comped">Comped</option><option value="refunded">Refunded</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Access</label>
                <select value={editing.access_status ?? "pending"} onChange={(e) => setEditing({ ...editing, access_status: e.target.value as Member["access_status"] })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground">
                  <option value="pending">Pending</option><option value="active">Active</option><option value="suspended">Suspended</option><option value="revoked">Revoked</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-3">
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Journey</label>
                <select value={editing.journey_status ?? "active"} onChange={(e) => setEditing({ ...editing, journey_status: e.target.value as Member["journey_status"] })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground">
                  <option value="active">Active</option><option value="paused">Paused</option><option value="completed">Completed</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Follow-up</label>
                <select value={editing.follow_up_status ?? "none"} onChange={(e) => setEditing({ ...editing, follow_up_status: e.target.value as Member["follow_up_status"] })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground">
                  <option value="none">None</option><option value="waiting">Waiting</option><option value="done">Done</option>
                </select>
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2 text-sm text-foreground/80 cursor-pointer">
                  <input type="checkbox" checked={!!editing.doctor_referral} onChange={(e) => setEditing({ ...editing, doctor_referral: e.target.checked })} className="accent-primary" />
                  Doctor referral
                </label>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-3">
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Date of birth</label>
                <input type="date" value={editing.date_of_birth ?? ""} onChange={(e) => setEditing({ ...editing, date_of_birth: e.target.value })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Starting weight (kg)</label>
                <input type="number" step="0.1" value={editing.starting_weight_kg ?? ""} onChange={(e) => setEditing({ ...editing, starting_weight_kg: e.target.value ? Number(e.target.value) : null })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Joined date</label>
                <input type="date" value={editing.joined_at ? String(editing.joined_at).slice(0, 10) : ""} onChange={(e) => setEditing({ ...editing, joined_at: e.target.value || null })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              </div>
            </div>

            <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Wellness goal</label>
            <input placeholder="e.g. Lose 10kg, restore energy, improve sleep" value={editing.wellness_goal ?? ""} onChange={(e) => setEditing({ ...editing, wellness_goal: e.target.value })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground mb-3" />

            <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Internal notes</label>
            <textarea placeholder="Internal notes" value={editing.notes ?? ""} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} rows={3} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground mb-5" />

            <div className="flex justify-end gap-3">
              <button onClick={() => { setEditing(null); setIsNew(false); }} className="px-4 py-2 text-sm text-foreground/60 hover:text-foreground">Cancel</button>
              <button onClick={save} className="px-5 py-2 text-sm bg-primary text-primary-foreground rounded font-medium hover:opacity-90">Save</button>
            </div>
          </div>
        </div>
      )}

      {agreementMember && (
        <GenerateAgreementModal
          member={agreementMember}
          onClose={() => setAgreementMember(null)}
        />
      )}
    </div>
  );
};

export default MembersTab;
