import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Copy, Check, X } from "lucide-react";

type Member = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  date_of_birth: string | null;
  starting_weight_kg: number | null;
  wellness_goal: string | null;
};

type Props = {
  member: Member;
  onClose: () => void;
};

const calcAge = (dob: string | null): number | null => {
  if (!dob) return null;
  const d = new Date(dob);
  if (isNaN(d.getTime())) return null;
  const diff = Date.now() - d.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
};

const GenerateAgreementModal = ({ member, onClose }: Props) => {
  const [form, setForm] = useState({
    client_name: member.name,
    client_email: member.email,
    client_phone: member.phone ?? "",
    client_age: calcAge(member.date_of_birth)?.toString() ?? "",
    starting_weight_kg: member.starting_weight_kg?.toString() ?? "",
    wellness_goal: member.wellness_goal ?? "",
    program_start_date: new Date().toISOString().slice(0, 10),
    program_duration: "12 weeks",
    notes: "",
  });
  const [saving, setSaving] = useState(false);
  const [signLink, setSignLink] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const generate = async () => {
    if (!form.client_name || !form.client_email) {
      return toast.error("Name and email required");
    }
    setSaving(true);
    const payload = {
      member_id: member.id,
      client_name: form.client_name,
      client_email: form.client_email,
      client_phone: form.client_phone || null,
      client_age: form.client_age ? Number(form.client_age) : null,
      starting_weight_kg: form.starting_weight_kg ? Number(form.starting_weight_kg) : null,
      wellness_goal: form.wellness_goal || null,
      program_start_date: form.program_start_date || null,
      program_duration: form.program_duration || null,
      notes: form.notes || null,
      status: "sent" as const,
      sent_at: new Date().toISOString(),
    };

    const { data, error } = await supabase
      .from("agreements")
      .insert(payload as never)
      .select("id, sign_token")
      .single();

    setSaving(false);
    if (error || !data) return toast.error(error?.message ?? "Failed");

    const url = `${window.location.origin}/sign-agreement/${(data as { sign_token: string }).sign_token}`;
    setSignLink(url);
    toast.success("Agreement created");

    // Auto-email the signing link to the client (fire-and-forget)
    supabase.functions
      .invoke("send-transactional-email", {
        body: {
          templateName: "agreement-ready",
          recipientEmail: form.client_email,
          idempotencyKey: `agreement-ready-${(data as { id: string }).id}`,
          templateData: {
            clientName: form.client_name,
            signUrl: url,
            programDuration: form.program_duration || undefined,
            programStartDate: form.program_start_date || undefined,
          },
        },
      })
      .then(({ error: emailError }) => {
        if (emailError) {
          console.error("Email send failed", emailError);
          toast.message("Agreement created — email send failed, share the link manually");
        } else {
          toast.success("Email sent to client");
        }
      });
  };

  const copyLink = async () => {
    if (!signLink) return;
    await navigator.clipboard.writeText(signLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto" onClick={onClose}>
      <div className="bg-background border border-border/50 rounded-lg max-w-2xl w-full p-6 my-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-5">
          <div>
            <h3 className="font-display text-xl text-foreground">Generate wellness agreement</h3>
            <p className="text-xs text-foreground/50 mt-1">For {member.name}</p>
          </div>
          <button onClick={onClose} className="text-foreground/50 hover:text-foreground"><X size={18} /></button>
        </div>

        {!signLink ? (
          <>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Client name *</label>
                <input value={form.client_name} onChange={(e) => setForm({ ...form, client_name: e.target.value })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Client email *</label>
                <input value={form.client_email} onChange={(e) => setForm({ ...form, client_email: e.target.value })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Phone</label>
                <input value={form.client_phone} onChange={(e) => setForm({ ...form, client_phone: e.target.value })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Age</label>
                <input type="number" value={form.client_age} onChange={(e) => setForm({ ...form, client_age: e.target.value })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Starting weight (kg)</label>
                <input type="number" step="0.1" value={form.starting_weight_kg} onChange={(e) => setForm({ ...form, starting_weight_kg: e.target.value })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Program start</label>
                <input type="date" value={form.program_start_date} onChange={(e) => setForm({ ...form, program_start_date: e.target.value })} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              </div>
              <div className="col-span-2">
                <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Program template</label>
                <select
                  value={form.program_duration}
                  onChange={(e) => setForm({ ...form, program_duration: e.target.value })}
                  className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground"
                >
                  <option value="4 weeks">Discovery — 4 weeks</option>
                  <option value="8 weeks">Metabolic Reset — 8 weeks</option>
                  <option value="12 weeks">Signature Program — 12 weeks</option>
                  <option value="24 weeks">Longevity Journey — 24 weeks</option>
                </select>
                <p className="text-[10px] text-foreground/40 mt-1">Scope and commitments adjust automatically based on the template.</p>
              </div>
            </div>

            <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Wellness goal</label>
            <input value={form.wellness_goal} onChange={(e) => setForm({ ...form, wellness_goal: e.target.value })} placeholder="e.g. Lose 10kg, restore energy" className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground mb-3" />

            <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Notes</label>
            <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} className="w-full bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground mb-5" />

            <div className="flex justify-end gap-3">
              <button onClick={onClose} className="px-4 py-2 text-sm text-foreground/60 hover:text-foreground">Cancel</button>
              <button onClick={generate} disabled={saving} className="px-5 py-2 text-sm bg-primary text-primary-foreground rounded font-medium hover:opacity-90 inline-flex items-center gap-2 disabled:opacity-50">
                {saving && <Loader2 size={14} className="animate-spin" />}
                Generate agreement
              </button>
            </div>
          </>
        ) : (
          <div>
            <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
              <p className="text-sm text-green-400 font-medium mb-1">✓ Agreement created</p>
              <p className="text-xs text-foreground/60">Send this link to {form.client_name} to review and sign. Email sending will be enabled once the cellurae.com domain is verified.</p>
            </div>

            <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Signing link</label>
            <div className="flex gap-2 mb-5">
              <input readOnly value={signLink} className="flex-1 bg-card/50 border border-border/50 rounded-md px-3 py-2 text-sm text-foreground" />
              <button onClick={copyLink} className="px-3 py-2 bg-primary text-primary-foreground rounded text-sm inline-flex items-center gap-1.5">
                {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy</>}
              </button>
            </div>

            <div className="flex justify-end">
              <button onClick={onClose} className="px-5 py-2 text-sm bg-primary text-primary-foreground rounded font-medium hover:opacity-90">Done</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GenerateAgreementModal;
