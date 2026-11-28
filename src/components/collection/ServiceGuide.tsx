import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Loader2, Sparkles } from "lucide-react";
import { FunctionsHttpError } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0; let m: RegExpExecArray | null; let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      parts.push(href.startsWith("/")
        ? <Link key={i++} to={href} className="text-primary underline font-medium">{m[1]}</Link>
        : <span key={i++} className="font-medium">{m[1]}</span>);
    } else parts.push(<strong key={i++} className="text-plum">{inline(m[3])}</strong>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function ServiceGuide() {
  const [need, setNeed] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function ask() {
    if (busy || need.trim().length < 5) return;
    setBusy(true); setError(""); setAnswer("");
    const { data, error: err } = await supabase.functions.invoke("service-guide", { body: { need } });
    if (err) {
      let msg = "The service guide is unavailable right now. Please contact our team.";
      if (err instanceof FunctionsHttpError) { try { msg = (await err.context.json()).error ?? msg; } catch { /* keep default */ } }
      setError(msg);
    } else setAnswer(data?.answer ?? "");
    setBusy(false);
  }

  const lines = answer.split("\n").map(l => l.trim()).filter(Boolean);

  return (
    <div className="rounded-2xl border border-gold/30 bg-card shadow-card p-6 md:p-8">
      <p className="flex items-center gap-2 text-purple text-xs tracking-[0.2em] uppercase mb-3"><Sparkles size={16} /> AI-powered service guide</p>
      <h2 className="font-display text-3xl text-plum mb-3">Not sure which service you need?</h2>
      <p className="text-muted-foreground mb-5">Describe your situation in a sentence or two and we'll point you to the right service and how to book. Please don't include medical details, results or ID numbers.</p>
      <Textarea value={need} onChange={e => setNeed(e.target.value)} maxLength={1500} rows={3} className="text-base bg-background" placeholder="e.g. My new employer needs a pre-employment DOT drug test" aria-label="Describe what you need" />
      <Button className="mt-4 rounded-full px-7" disabled={busy || need.trim().length < 5} onClick={ask}>
        {busy ? <Loader2 className="animate-spin" /> : <Sparkles />}{busy ? "Finding services…" : "Find My Service"}
      </Button>
      {error && <p role="alert" className="text-destructive mt-4">{error}</p>}
      {lines.length > 0 && (
        <div className="mt-6 border-t border-border pt-5 space-y-2 text-foreground leading-relaxed" aria-live="polite">
          {lines.map((l, i) => /^[-*] /.test(l)
            ? <p key={i} className="flex gap-2"><span className="text-gold">•</span><span>{inline(l.slice(2))}</span></p>
            : <p key={i}>{inline(l)}</p>)}
          <p className="text-xs text-muted-foreground pt-3">Guidance only — our team confirms every service and appointment.</p>
        </div>
      )}
    </div>
  );
}
