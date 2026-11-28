import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Copy, Check, Download, ExternalLink, FileText, Search } from "lucide-react";

type Agreement = {
  id: string;
  client_name: string;
  client_email: string;
  client_phone: string | null;
  wellness_goal: string | null;
  program_start_date: string | null;
  program_duration: string | null;
  status: "draft" | "sent" | "signed" | "void";
  sign_token: string;
  signed_at: string | null;
  signed_name: string | null;
  signed_pdf_path: string | null;
  created_at: string;
  sent_at: string | null;
  member_id: string | null;
};

const STATUS_STYLES: Record<Agreement["status"], string> = {
  draft: "bg-foreground/10 text-foreground/60",
  sent: "bg-blue-500/15 text-blue-400",
  signed: "bg-green-500/15 text-green-400",
  void: "bg-red-500/15 text-red-400",
};

const AgreementsTab = () => {
  const [agreements, setAgreements] = useState<Agreement[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | Agreement["status"]>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  useEffect(() => { load(); }, []);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("agreements")
      .select("*")
      .order("created_at", { ascending: false });
    setLoading(false);
    if (error) return toast.error(error.message);
    setAgreements((data as Agreement[]) ?? []);
  };

  const copyLink = async (a: Agreement) => {
    const url = `${window.location.origin}/sign-agreement/${a.sign_token}`;
    await navigator.clipboard.writeText(url);
    setCopiedId(a.id);
    toast.success("Signing link copied");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const openLink = (a: Agreement) => {
    window.open(`${window.location.origin}/sign-agreement/${a.sign_token}`, "_blank");
  };

  const downloadPdf = async (a: Agreement) => {
    if (!a.signed_pdf_path) return toast.error("No signed PDF available yet");
    setDownloadingId(a.id);
    const { data, error } = await supabase.storage
      .from("agreements")
      .download(a.signed_pdf_path);
    setDownloadingId(null);
    if (error || !data) return toast.error(error?.message ?? "Download failed");

    const url = URL.createObjectURL(data);
    const link = document.createElement("a");
    link.href = url;
    const safeName = a.client_name.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
    link.download = `agreement-${safeName}-${a.id.slice(0, 8)}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Downloaded");
  };

  const filtered = agreements.filter((a) => {
    if (filter !== "all" && a.status !== filter) return false;
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      a.client_name.toLowerCase().includes(q) ||
      a.client_email.toLowerCase().includes(q) ||
      (a.wellness_goal ?? "").toLowerCase().includes(q)
    );
  });

  const counts = {
    all: agreements.length,
    draft: agreements.filter((a) => a.status === "draft").length,
    sent: agreements.filter((a) => a.status === "sent").length,
    signed: agreements.filter((a) => a.status === "signed").length,
    void: agreements.filter((a) => a.status === "void").length,
  };

  if (loading) {
    return <div className="flex justify-center py-16"><Loader2 className="animate-spin text-primary" /></div>;
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <h2 className="font-display text-2xl text-foreground">Agreements</h2>
          <p className="text-xs text-foreground/50 mt-1">All wellness agreements. Copy signing links to send manually, or download signed PDFs.</p>
        </div>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, goal..."
            className="bg-card/50 border border-border/50 rounded-md pl-9 pr-3 py-2 text-sm text-foreground w-full sm:w-72"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {(["all", "draft", "sent", "signed", "void"] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 text-xs rounded-full border transition capitalize ${
              filter === s
                ? "border-primary bg-primary/15 text-primary"
                : "border-border/50 text-foreground/60 hover:text-foreground"
            }`}
          >
            {s} <span className="opacity-60 ml-1">({counts[s]})</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-foreground/40 text-sm border border-dashed border-border/30 rounded-lg">
          <FileText size={32} className="mx-auto mb-3 opacity-50" />
          No agreements yet. Generate one from the Members tab.
        </div>
      ) : (
        <div className="overflow-x-auto border border-border/30 rounded-lg">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-card/40 text-left text-xs uppercase tracking-wider text-foreground/50">
                <th className="px-4 py-3 font-normal">Client</th>
                <th className="px-4 py-3 font-normal">Goal</th>
                <th className="px-4 py-3 font-normal">Status</th>
                <th className="px-4 py-3 font-normal">Created</th>
                <th className="px-4 py-3 font-normal">Signed</th>
                <th className="px-4 py-3 font-normal text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((a) => (
                <tr key={a.id} className="border-t border-border/20 hover:bg-card/20">
                  <td className="px-4 py-3">
                    <div className="text-foreground font-medium">{a.client_name}</div>
                    <div className="text-xs text-foreground/50">{a.client_email}</div>
                  </td>
                  <td className="px-4 py-3 text-foreground/70 max-w-xs truncate">{a.wellness_goal ?? "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] uppercase tracking-wider ${STATUS_STYLES[a.status]}`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-foreground/60 whitespace-nowrap">
                    {new Date(a.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3 text-xs text-foreground/60 whitespace-nowrap">
                    {a.signed_at ? new Date(a.signed_at).toLocaleDateString() : "—"}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1.5">
                      <button
                        onClick={() => copyLink(a)}
                        title="Copy signing link"
                        className="p-1.5 rounded hover:bg-card/70 text-foreground/60 hover:text-foreground"
                      >
                        {copiedId === a.id ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                      </button>
                      <button
                        onClick={() => openLink(a)}
                        title="Open signing page"
                        className="p-1.5 rounded hover:bg-card/70 text-foreground/60 hover:text-foreground"
                      >
                        <ExternalLink size={14} />
                      </button>
                      {a.status === "signed" && a.signed_pdf_path && (
                        <button
                          onClick={() => downloadPdf(a)}
                          disabled={downloadingId === a.id}
                          title="Download signed PDF"
                          className="p-1.5 rounded hover:bg-primary/20 text-primary disabled:opacity-50"
                        >
                          {downloadingId === a.id ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AgreementsTab;
