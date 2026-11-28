import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Search, Download, FileSpreadsheet, FileText } from "lucide-react";
import * as XLSX from "xlsx";

type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  goal: string;
  source: string | null;
  interest_type:
    | "Community"
    | "Consultation"
    | "Products"
    | "Coaching"
    | "Laboratory"
    | "Advanced Wellness"
    | "Integrative Wellness"
    | "Nutrition"
    | "Hormonal Education"
    | "General"
    | "Wellness & Longevity"
    | "Weight Management"
    | "Digital Products";
  follow_up_status: "new" | "contacted" | "converted" | "closed";
  notes: string | null;
  created_at: string;
};

const LeadsTab = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterInterest, setFilterInterest] = useState<string>("all");
  const [filterSource, setFilterSource] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");
  const [editing, setEditing] = useState<Lead | null>(null);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("consultation_leads")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    else setLeads((data ?? []) as Lead[]);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const update = async (id: string, patch: Partial<Lead>) => {
    const { error } = await supabase.from("consultation_leads").update(patch).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Lead updated");
    setEditing(null);
    load();
  };

  const sources = useMemo(() => {
    const s = new Set<string>();
    leads.forEach((l) => l.source && s.add(l.source));
    return Array.from(s).sort();
  }, [leads]);

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      if (filterStatus !== "all" && l.follow_up_status !== filterStatus) return false;
      if (filterInterest !== "all" && l.interest_type !== filterInterest) return false;
      if (filterSource !== "all" && (l.source ?? "") !== filterSource) return false;
      if (dateFrom && new Date(l.created_at) < new Date(dateFrom)) return false;
      if (dateTo) {
        const end = new Date(dateTo);
        end.setHours(23, 59, 59, 999);
        if (new Date(l.created_at) > end) return false;
      }
      if (search) {
        const q = search.toLowerCase();
        return (
          l.name.toLowerCase().includes(q) ||
          l.email.toLowerCase().includes(q) ||
          (l.source ?? "").toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [leads, filterStatus, filterInterest, filterSource, dateFrom, dateTo, search]);

  const exportRows = () =>
    filtered.map((l) => ({
      Name: l.name,
      Email: l.email,
      Phone: l.phone,
      Interest: l.interest_type,
      "Source / Campaign": l.source ?? "",
      Goal: l.goal,
      "Follow-up Status": l.follow_up_status,
      Notes: l.notes ?? "",
      "Date Submitted": new Date(l.created_at).toISOString(),
    }));

  const downloadCSV = () => {
    if (filtered.length === 0) return toast.error("No leads to export");
    const rows = exportRows();
    const ws = XLSX.utils.json_to_sheet(rows);
    const csv = XLSX.utils.sheet_to_csv(ws);
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    triggerDownload(blob, `cellurae-leads-${new Date().toISOString().slice(0, 10)}.csv`);
    toast.success(`${filtered.length} leads exported as CSV`);
  };

  const downloadXLSX = () => {
    if (filtered.length === 0) return toast.error("No leads to export");
    const rows = exportRows();
    const ws = XLSX.utils.json_to_sheet(rows);
    ws["!cols"] = [
      { wch: 22 }, { wch: 28 }, { wch: 16 }, { wch: 14 }, { wch: 22 },
      { wch: 36 }, { wch: 16 }, { wch: 36 }, { wch: 22 },
    ];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Leads");
    const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    triggerDownload(new Blob([wbout], { type: "application/octet-stream" }),
      `cellurae-leads-${new Date().toISOString().slice(0, 10)}.xlsx`);
    toast.success(`${filtered.length} leads exported as Excel`);
  };

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearFilters = () => {
    setSearch(""); setFilterStatus("all"); setFilterInterest("all");
    setFilterSource("all"); setDateFrom(""); setDateTo("");
  };

  return (
    <div>
      <div className="border border-border/30 rounded-md bg-card/30 p-4 mb-5">
        <div className="flex flex-wrap gap-3 mb-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" size={16} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, source"
              className="w-full bg-background border border-border/50 rounded-md pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-foreground/40 focus:border-primary outline-none"
            />
          </div>
          <select value={filterInterest} onChange={(e) => setFilterInterest(e.target.value)} className="bg-background border border-border/50 rounded-md px-3 py-2 text-sm text-foreground">
            <option value="all">All interests</option>
            <option value="Wellness & Longevity">Wellness & Longevity</option>
            <option value="Laboratory">Laboratory Services</option>
            <option value="Integrative Wellness">Integrative Wellness</option>
            <option value="Hormonal Education">Hormonal Wellness</option>
            <option value="Weight Management">Weight Management</option>
            <option value="Community">Community</option>
            <option value="Digital Products">Digital Products</option>
            <option value="Advanced Wellness">Advanced Wellness</option>
            <option value="Consultation">Consultation</option>
            <option value="Coaching">Coaching</option>
            <option value="Nutrition">Nutrition</option>
            <option value="Products">Products</option>
            <option value="General">General Inquiry</option>
          </select>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="bg-background border border-border/50 rounded-md px-3 py-2 text-sm text-foreground">
            <option value="all">All statuses</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="converted">Converted</option>
            <option value="closed">Closed</option>
          </select>
          <select value={filterSource} onChange={(e) => setFilterSource(e.target.value)} className="bg-background border border-border/50 rounded-md px-3 py-2 text-sm text-foreground">
            <option value="all">All sources</option>
            {sources.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="flex flex-wrap gap-3 items-end">
          <div>
            <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">From</label>
            <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="bg-background border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">To</label>
            <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="bg-background border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
          </div>
          <button onClick={clearFilters} className="px-3 py-2 text-xs text-foreground/60 hover:text-foreground border border-border/40 rounded">
            Clear filters
          </button>
          <div className="ml-auto flex gap-2">
            <span className="text-xs text-foreground/50 self-center">{filtered.length} of {leads.length}</span>
            <button onClick={downloadCSV} className="inline-flex items-center gap-2 px-3 py-2 text-xs border border-border/40 rounded text-foreground hover:bg-card/50">
              <Download size={12} /> CSV
            </button>
            <button onClick={downloadXLSX} className="inline-flex items-center gap-2 px-3 py-2 text-xs bg-gradient-gold text-primary-foreground rounded font-bold uppercase tracking-wider hover:opacity-90">
              <FileSpreadsheet size={12} /> Excel
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="animate-spin text-primary" /></div>
      ) : filtered.length === 0 ? (
        <p className="text-center py-12 text-foreground/40 font-body text-sm">No leads found.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border/30">
          <table className="w-full text-sm">
            <thead className="bg-card/50 text-foreground/60 text-xs uppercase tracking-wider">
              <tr>
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Contact</th>
                <th className="text-left p-3">Interest</th>
                <th className="text-left p-3">Source</th>
                <th className="text-left p-3">Status</th>
                <th className="text-left p-3">Date</th>
                <th className="text-left p-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((l) => (
                <tr key={l.id} className="border-t border-border/20 text-foreground/80">
                  <td className="p-3 font-medium">{l.name}</td>
                  <td className="p-3 text-xs">
                    <div>{l.email}</div>
                    <div className="text-foreground/40">{l.phone}</div>
                  </td>
                  <td className="p-3"><span className="px-2 py-1 rounded bg-primary/10 text-primary text-xs">{l.interest_type}</span></td>
                  <td className="p-3 text-xs text-foreground/60">{l.source ?? "—"}</td>
                  <td className="p-3"><span className={`px-2 py-1 rounded text-xs ${l.follow_up_status === "new" ? "bg-blue-500/10 text-blue-400" : l.follow_up_status === "contacted" ? "bg-yellow-500/10 text-yellow-400" : l.follow_up_status === "converted" ? "bg-green-500/10 text-green-400" : "bg-foreground/10 text-foreground/50"}`}>{l.follow_up_status}</span></td>
                  <td className="p-3 text-xs text-foreground/50">{new Date(l.created_at).toLocaleDateString()}</td>
                  <td className="p-3"><button onClick={() => setEditing(l)} className="text-primary hover:underline text-xs">Edit</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setEditing(null)}>
          <div className="bg-background border border-border/50 rounded-lg max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl text-foreground mb-1">{editing.name}</h3>
            <p className="text-foreground/50 text-sm mb-5">{editing.email} · {editing.phone}</p>
            <p className="text-foreground/60 text-sm mb-5"><strong>Goal:</strong> {editing.goal}</p>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Interest</label>
                <select defaultValue={editing.interest_type} onChange={(e) => setEditing({ ...editing, interest_type: e.target.value as Lead["interest_type"] })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground">
                  <option value="Wellness & Longevity">Wellness & Longevity</option>
                  <option value="Laboratory">Laboratory Services</option>
                  <option value="Integrative Wellness">Integrative Wellness</option>
                  <option value="Hormonal Education">Hormonal Wellness</option>
                  <option value="Weight Management">Weight Management</option>
                  <option value="Community">Community</option>
                  <option value="Digital Products">Digital Products</option>
                  <option value="Advanced Wellness">Advanced Wellness</option>
                  <option value="Consultation">Consultation</option>
                  <option value="Coaching">Coaching</option>
                  <option value="Nutrition">Nutrition</option>
                  <option value="Products">Products</option>
                  <option value="General">General Inquiry</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Status</label>
                <select defaultValue={editing.follow_up_status} onChange={(e) => setEditing({ ...editing, follow_up_status: e.target.value as Lead["follow_up_status"] })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground">
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="converted">Converted</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>

            <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Notes</label>
            <textarea defaultValue={editing.notes ?? ""} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} rows={4} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground mb-5" />

            <div className="flex justify-end gap-3">
              <button onClick={() => setEditing(null)} className="px-4 py-2 text-sm text-foreground/60 hover:text-foreground">Cancel</button>
              <button onClick={() => update(editing.id, { interest_type: editing.interest_type, follow_up_status: editing.follow_up_status, notes: editing.notes })} className="px-5 py-2 text-sm bg-primary text-primary-foreground rounded font-medium hover:opacity-90">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadsTab;
