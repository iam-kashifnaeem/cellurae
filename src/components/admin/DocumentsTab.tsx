import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Upload, Download, Trash2 } from "lucide-react";

type Doc = {
  id: string;
  member_id: string | null;
  title: string;
  document_type: string | null;
  storage_path: string;
  signed: boolean;
  signed_at: string | null;
  notes: string | null;
  created_at: string;
};

type Member = { id: string; name: string; email: string };

const DocumentsTab = () => {
  const [docs, setDocs] = useState<Doc[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [memberId, setMemberId] = useState("");
  const [title, setTitle] = useState("");
  const [docType, setDocType] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const load = async () => {
    setLoading(true);
    const [{ data: d }, { data: m }] = await Promise.all([
      supabase.from("member_documents").select("*").order("created_at", { ascending: false }),
      supabase.from("community_members").select("id,name,email").order("name"),
    ]);
    setDocs((d ?? []) as Doc[]);
    setMembers((m ?? []) as Member[]);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const upload = async () => {
    if (!file || !title) return toast.error("File and title required");
    setUploading(true);
    try {
      const ext = file.name.split(".").pop();
      const path = `${memberId || "general"}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error: upErr } = await supabase.storage.from("member-documents").upload(path, file);
      if (upErr) throw upErr;
      const { data: { user } } = await supabase.auth.getUser();
      const { error: dbErr } = await supabase.from("member_documents").insert({
        member_id: memberId || null,
        title,
        document_type: docType || null,
        storage_path: path,
        uploaded_by: user?.id,
      });
      if (dbErr) throw dbErr;
      toast.success("Document uploaded");
      setTitle(""); setDocType(""); setFile(null); setMemberId("");
      load();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const download = async (path: string) => {
    const { data, error } = await supabase.storage.from("member-documents").createSignedUrl(path, 60);
    if (error) return toast.error(error.message);
    window.open(data.signedUrl, "_blank");
  };

  const remove = async (d: Doc) => {
    if (!confirm("Delete this document?")) return;
    await supabase.storage.from("member-documents").remove([d.storage_path]);
    await supabase.from("member_documents").delete().eq("id", d.id);
    toast.success("Deleted");
    load();
  };

  const toggleSigned = async (d: Doc) => {
    await supabase.from("member_documents").update({ signed: !d.signed, signed_at: !d.signed ? new Date().toISOString() : null }).eq("id", d.id);
    load();
  };

  const memberName = (id: string | null) => id ? (members.find((m) => m.id === id)?.name ?? "—") : "—";

  return (
    <div>
      <div className="rounded-lg border border-border/30 p-5 mb-6 bg-card/30">
        <h3 className="font-display text-lg text-foreground mb-4">Upload document</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">
          <input placeholder="Title *" value={title} onChange={(e) => setTitle(e.target.value)} className="bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
          <input placeholder="Type (e.g. waiver)" value={docType} onChange={(e) => setDocType(e.target.value)} className="bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
          <select value={memberId} onChange={(e) => setMemberId(e.target.value)} className="bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground">
            <option value="">No member (general)</option>
            {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
          <input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="text-sm text-foreground/70" />
        </div>
        <button onClick={upload} disabled={uploading || !file || !title} className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm rounded font-medium hover:opacity-90 disabled:opacity-50">
          {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />} Upload
        </button>
      </div>

      {loading ? <div className="flex justify-center py-12"><Loader2 className="animate-spin text-primary" /></div>
      : docs.length === 0 ? <p className="text-center py-12 text-foreground/40 font-body text-sm">No documents yet.</p>
      : (
        <div className="overflow-x-auto rounded-lg border border-border/30">
          <table className="w-full text-sm">
            <thead className="bg-card/50 text-foreground/60 text-xs uppercase tracking-wider">
              <tr><th className="text-left p-3">Title</th><th className="text-left p-3">Member</th><th className="text-left p-3">Type</th><th className="text-left p-3">Signed</th><th className="text-left p-3">Uploaded</th><th className="text-left p-3"></th></tr>
            </thead>
            <tbody>
              {docs.map((d) => (
                <tr key={d.id} className="border-t border-border/20 text-foreground/80">
                  <td className="p-3 font-medium">{d.title}</td>
                  <td className="p-3 text-xs">{memberName(d.member_id)}</td>
                  <td className="p-3 text-xs text-foreground/50">{d.document_type ?? "—"}</td>
                  <td className="p-3"><button onClick={() => toggleSigned(d)} className={`px-2 py-1 rounded text-xs ${d.signed ? "bg-green-500/10 text-green-400" : "bg-foreground/10 text-foreground/50"}`}>{d.signed ? "Signed" : "Pending"}</button></td>
                  <td className="p-3 text-xs text-foreground/50">{new Date(d.created_at).toLocaleDateString()}</td>
                  <td className="p-3 flex gap-3">
                    <button onClick={() => download(d.storage_path)} className="text-primary hover:underline text-xs inline-flex items-center gap-1"><Download size={12} /></button>
                    <button onClick={() => remove(d)} className="text-red-400 hover:underline text-xs"><Trash2 size={12} /></button>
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

export default DocumentsTab;
