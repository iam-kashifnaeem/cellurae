import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { toast } from "sonner";
import { Loader2, Lock, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import { z } from "zod";

const credSchema = z.object({
  email: z.string().trim().email("Invalid email").max(255),
  password: z.string().min(8, "Password must be at least 8 characters").max(72),
});

const emailOnlySchema = z.object({
  email: z.string().trim().email("Invalid email").max(255),
});

type Mode = "signin" | "forgot";

const Auth = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) navigate("/admin", { replace: true });
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) navigate("/admin", { replace: true });
    });
    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = credSchema.safeParse({ email, password });
    if (!parsed.success) {
      toast.error(parsed.error.errors[0].message);
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });
      if (error) throw error;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Authentication failed";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = emailOnlySchema.safeParse({ email });
    if (!parsed.success) {
      toast.error(parsed.error.errors[0].message);
      return;
    }
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      toast.success("Password reset link sent. Check your email inbox.");
      setMode("signin");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not send reset email";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: `${window.location.origin}/admin`,
    });
    if (result.error) {
      toast.error(result.error.message);
      setLoading(false);
    }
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
              {mode === "forgot" ? (
                <>Reset <span className="text-gradient-gold italic">Password</span></>
              ) : (
                <>Admin <span className="text-gradient-gold italic">Access</span></>
              )}
            </h1>
            <p className="text-foreground/50 font-body text-sm">
              {mode === "forgot"
                ? "We'll email you a secure link to reset your password."
                : "Sign in to manage CelluRae"}
            </p>
          </div>

          {mode === "signin" ? (
            <>
              <form onSubmit={handleSignIn} className="space-y-4 mb-5">
                <div>
                  <label className="block text-foreground/60 font-body text-xs tracking-widest uppercase mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-card/50 border border-border/50 rounded-md px-4 py-3 text-base text-foreground placeholder:text-foreground/30 focus:border-primary outline-none transition"
                    placeholder="you@cellurae.com"
                    required
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-foreground/60 font-body text-xs tracking-widest uppercase">Password</label>
                    <button
                      type="button"
                      onClick={() => setMode("forgot")}
                      className="text-primary hover:underline text-xs font-body"
                    >
                      Forgot?
                    </button>
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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
                  {loading ? <Loader2 className="animate-spin" size={16} /> : "Sign In"}
                </button>
              </form>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border/30" /></div>
                <div className="relative flex justify-center"><span className="bg-background px-3 text-foreground/40 text-xs tracking-widest uppercase">or</span></div>
              </div>

              <button
                onClick={handleGoogle}
                disabled={loading}
                className="w-full border border-border/50 bg-card/30 text-foreground py-3 text-sm font-body rounded-sm hover:bg-card/60 transition disabled:opacity-50"
              >
                Continue with Google
              </button>

              <p className="text-center text-foreground/40 font-body text-xs mt-8">
                Access is by invitation only. Contact your admin for access.
              </p>
            </>
          ) : (
            <form onSubmit={handleForgot} className="space-y-4">
              <div>
                <label className="block text-foreground/60 font-body text-xs tracking-widest uppercase mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-card/50 border border-border/50 rounded-md px-4 py-3 text-base text-foreground placeholder:text-foreground/30 focus:border-primary outline-none transition"
                  placeholder="you@cellurae.com"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-gold text-primary-foreground py-4 text-sm font-body font-bold tracking-widest uppercase rounded-sm hover:opacity-90 transition disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={16} /> : "Send Reset Link"}
              </button>
              <button
                type="button"
                onClick={() => setMode("signin")}
                className="w-full inline-flex items-center justify-center gap-2 text-foreground/60 hover:text-foreground py-2 text-sm font-body"
              >
                <ArrowLeft size={14} /> Back to sign in
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default Auth;
