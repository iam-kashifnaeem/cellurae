import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, UserPlus, Shield, Eye, Trash2, RotateCw } from "lucide-react";

type Invite = {
  id: string;
  email: string;
  role: "admin" | "staff";
  accepted_at: string | null;
  revoked_at: string | null;
  created_at: string;
};

const TeamTab = () => {
  const [invites, setInvites] = useState<Invite[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"admin" | "staff">("staff");
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("team_invites")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    setInvites((data as Invite[]) ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const invite = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed.includes("@")) {
      toast.error("Enter a valid email");
      return;
    }
    setSubmitting(true);
    const { data, error } = await supabase.functions.invoke("invite-team-member", {
      body: { email: trimmed, role, redirectTo: `${window.location.origin}/admin` },
    });
    setSubmitting(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    if ((data as any)?.error) {
      toast.error((data as any).error);
      return;
    }
    toast.success(`Magic link sent to ${trimmed}`);
    setEmail("");
    load();
  };

  const resend = async (inv: Invite) => {
    const { error } = await supabase.functions.invoke("invite-team-member", {
      body: { email: inv.email, role: inv.role, redirectTo: `${window.location.origin}/admin` },
    });
    if (error) toast.error(error.message);
    else toast.success(`Magic link resent to ${inv.email}`);
  };

  const revoke = async (inv: Invite) => {
    if (!confirm(`Revoke access for ${inv.email}? They will be signed out and lose all access.`)) return;
    const { error } = await supabase.functions.invoke("revoke-team-member", {
      body: { email: inv.email },
    });
    if (error) toast.error(error.message);
    else {
      toast.success("Access revoked");
      load();
    }
  };

  const statusLabel = (inv: Invite) => {
    if (inv.revoked_at) return { text: "Revoked", className: "bg-destructive/15 text-destructive" };
    if (inv.accepted_at) return { text: "Active", className: "bg-emerald-500/15 text-emerald-400" };
    return { text: "Pending", className: "bg-primary/15 text-primary" };
  };

  return (
    <div>
      <div className="mb-8 p-5 border border-border/30 rounded-md bg-card/30">
        <h2 className="font-display text-lg text-foreground mb-1">Invite a team member</h2>
        <p className="text-foreground/50 text-xs font-body mb-4">
          They'll receive a one-click magic link to sign in. No password required. You can revoke access at any time.
        </p>
        <form onSubmit={invite} className="grid sm:grid-cols-[1fr_160px_auto] gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="teammate@example.com"
            required
            className="bg-background border border-border/50 rounded-md px-4 py-3 text-base text-foreground placeholder:text-foreground/30 focus:border-primary outline-none"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as "admin" | "staff")}
            className="bg-background border border-border/50 rounded-md px-4 py-3 text-sm text-foreground focus:border-primary outline-none"
          >
            <option value="staff">Staff (view only)</option>
            <option value="admin">Admin (full access)</option>
          </select>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 bg-gradient-gold text-primary-foreground px-5 py-3 text-sm font-body font-bold tracking-widest uppercase rounded-sm hover:opacity-90 transition disabled:opacity-50"
          >
            {submitting ? <Loader2 size={14} className="animate-spin" /> : <UserPlus size={14} />}
            Invite
          </button>
        </form>
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-lg text-foreground">Team ({invites.length})</h2>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="animate-spin text-primary" /></div>
      ) : invites.length === 0 ? (
        <p className="text-foreground/40 text-sm py-12 text-center">No team members yet. Invite someone above.</p>
      ) : (
        <div className="border border-border/30 rounded-md overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-card/50 text-foreground/60 text-xs uppercase tracking-wider">
              <tr>
                <th className="text-left px-4 py-3">Email</th>
                <th className="text-left px-4 py-3">Role</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Invited</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invites.map((inv) => {
                const status = statusLabel(inv);
                return (
                  <tr key={inv.id} className="border-t border-border/20">
                    <td className="px-4 py-3 text-foreground">{inv.email}</td>
                    <td className="px-4 py-3 text-foreground/70">
                      <span className="inline-flex items-center gap-1.5">
                        {inv.role === "admin" ? <Shield size={12} /> : <Eye size={12} />}
                        {inv.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs ${status.className}`}>{status.text}</span>
                    </td>
                    <td className="px-4 py-3 text-foreground/50 text-xs">
                      {new Date(inv.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        {!inv.revoked_at && (
                          <button
                            onClick={() => resend(inv)}
                            className="inline-flex items-center gap-1 text-xs text-foreground/70 hover:text-foreground border border-border/40 rounded px-2 py-1"
                            title="Resend magic link"
                          >
                            <RotateCw size={12} /> Resend
                          </button>
                        )}
                        {!inv.revoked_at && (
                          <button
                            onClick={() => revoke(inv)}
                            className="inline-flex items-center gap-1 text-xs text-destructive hover:opacity-80 border border-destructive/40 rounded px-2 py-1"
                            title="Revoke access"
                          >
                            <Trash2 size={12} /> Revoke
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TeamTab;
