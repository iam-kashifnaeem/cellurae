import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, Lock } from "lucide-react";
import Navbar from "@/components/Navbar";
import { z } from "zod";

const schema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters").max(72),
});

const ResetPassword = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasSession, setHasSession] = useState(false);

  useEffect(() => {
    // Recovery link establishes a session via the URL hash
    supabase.auth.getSession().then(({ data: { session } }) => {
      setHasSession(!!session);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setHasSession(!!session);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      toast.error("Passwords do not match");
      return;
    }
    const parsed = schema.safeParse({ password });
    if (!parsed.success) {
      toast.error(parsed.error.errors[0].message);
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Password updated. Redirecting…");
    setTimeout(() => navigate("/admin", { replace: true }), 800);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-20 px-5 sm:px-6">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex w-14 h-14 rounded-full bg-primary/15 items-center justify-center mb-5">
              <Lock size={22} className="text-primary" />
            </div>
            <h1 className="font-display text-3xl text-foreground mb-2">
              Set New <span className="text-gradient-gold italic">Password</span>
            </h1>
            <p className="text-foreground/50 font-body text-sm">
              {hasSession ? "Choose a strong password (at least 8 characters)." : "Open this page from the link in your email."}
            </p>
          </div>

          {hasSession && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-foreground/60 font-body text-xs tracking-widest uppercase mb-2">New password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-card/50 border border-border/50 rounded-md px-4 py-3 text-base text-foreground placeholder:text-foreground/30 focus:border-primary outline-none transition"
                  placeholder="••••••••"
                  required
                />
              </div>
              <div>
                <label className="block text-foreground/60 font-body text-xs tracking-widest uppercase mb-2">Confirm password</label>
                <input
                  type="password"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  className="w-full bg-card/50 border border-border/50 rounded-md px-4 py-3 text-base text-foreground placeholder:text-foreground/30 focus:border-primary outline-none transition"
                  placeholder="••••••••"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-gold text-primary-foreground py-4 text-sm font-body font-bold tracking-widest uppercase rounded-sm hover:opacity-90 transition disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={16} /> : "Update Password"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default ResetPassword;
