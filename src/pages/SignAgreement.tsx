import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, Check, Shield } from "lucide-react";
import { toast } from "sonner";
import jsPDF from "jspdf";
import { getTemplateForDuration } from "@/data/agreementTemplates";
import logoAsset from "@/assets/cellurae-logo.png.asset.json";

// Cache the logo as a data URL so jsPDF can embed it.
let logoDataUrlPromise: Promise<string | null> | null = null;
const getLogoDataUrl = (): Promise<string | null> => {
  if (logoDataUrlPromise) return logoDataUrlPromise;
  logoDataUrlPromise = (async () => {
    try {
      const res = await fetch(logoAsset.url);
      const blob = await res.blob();
      return await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      console.error("Failed to load logo for PDF", e);
      return null;
    }
  })();
  return logoDataUrlPromise;
};

type Agreement = {
  id: string;
  sign_token: string;
  client_name: string;
  client_email: string;
  client_phone: string | null;
  client_age: number | null;
  starting_weight_kg: number | null;
  wellness_goal: string | null;
  program_start_date: string | null;
  program_duration: string | null;
  notes: string | null;
  status: "draft" | "sent" | "signed" | "void";
  signed_at: string | null;
  signed_name: string | null;
};

const SignAgreement = () => {
  const { token } = useParams<{ token: string }>();
  const [agreement, setAgreement] = useState<Agreement | null>(null);
  const [loading, setLoading] = useState(true);
  const [signedName, setSignedName] = useState("");
  const [consent, setConsent] = useState(false);
  const [signing, setSigning] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!token) { setLoading(false); return; }
      const { data, error } = await supabase.rpc("get_agreement_by_token", { _token: token });
      if (error) toast.error(error.message);
      setAgreement((data as unknown as Agreement) ?? null);
      setLoading(false);
    };
    load();
  }, [token]);

  const generatePdf = async (a: Agreement, signerName: string, signedAt: string): Promise<Blob> => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const pageW = doc.internal.pageSize.getWidth();
    const margin = 56;
    let y = 56;

    // Centered logo header
    const logoData = await getLogoDataUrl();
    if (logoData) {
      const logoW = 120;
      const logoH = 80;
      const x = (pageW - logoW) / 2;
      try {
        doc.addImage(logoData, "PNG", x, y, logoW, logoH, undefined, "FAST");
        y += logoH + 6;
      } catch (e) {
        console.error("Failed to embed logo in PDF", e);
      }
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("CELLURAE", pageW / 2, y, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Precision Health. Elevated Living.", pageW / 2, y + 13, { align: "center" });
    y += 36;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("Wellness Coaching Agreement", margin, y);
    y += 24;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    const lines = (txt: string) => doc.splitTextToSize(txt, pageW - margin * 2);

    const rows: [string, string][] = [
      ["Client name", a.client_name],
      ["Email", a.client_email],
      ["Phone", a.client_phone ?? "—"],
      ["Age", a.client_age ? String(a.client_age) : "—"],
      ["Starting weight", a.starting_weight_kg ? `${a.starting_weight_kg} kg` : "—"],
      ["Wellness goal", a.wellness_goal ?? "—"],
      ["Program start", a.program_start_date ?? "—"],
      ["Program duration", a.program_duration ?? "—"],
    ];
    rows.forEach(([k, v]) => {
      doc.setFont("helvetica", "bold"); doc.text(`${k}:`, margin, y);
      doc.setFont("helvetica", "normal");
      const wrapped = doc.splitTextToSize(v, pageW - margin * 2 - 110);
      doc.text(wrapped, margin + 110, y);
      y += 14 * (Array.isArray(wrapped) ? wrapped.length : 1);
    });
    y += 8;

    const section = (title: string, body: string | string[]) => {
      doc.setFont("helvetica", "bold"); doc.setFontSize(11);
      doc.text(title, margin, y); y += 14;
      doc.setFont("helvetica", "normal"); doc.setFontSize(10);
      if (Array.isArray(body)) {
        body.forEach((b) => {
          const w = lines(`•  ${b}`);
          doc.text(w, margin, y); y += 13 * w.length;
        });
      } else {
        const w = lines(body);
        doc.text(w, margin, y); y += 13 * w.length;
      }
      y += 10;
    };

    const tpl = getTemplateForDuration(a.program_duration);
    section("Scope of Support", tpl.scope);
    section("Wellness Education Disclaimer", tpl.compliance);
    section("Client Commitment", tpl.commitments);
    if (a.notes) section("Additional Notes", a.notes);

    y += 10;
    doc.setDrawColor(180); doc.line(margin, y, pageW - margin, y); y += 18;
    doc.setFont("helvetica", "bold"); doc.setFontSize(10);
    doc.text("Client signature", margin, y); y += 14;
    doc.setFont("helvetica", "normal");
    doc.text(`Signed by: ${signerName}`, margin, y); y += 13;
    doc.text(`Date: ${new Date(signedAt).toLocaleString()}`, margin, y); y += 13;
    doc.text(`Email on file: ${a.client_email}`, margin, y); y += 24;

    doc.setFont("helvetica", "bold");
    doc.text("CelluRae Wellness Team", margin, y); y += 13;
    doc.setFont("helvetica", "normal");
    doc.text("Precision Health. Elevated Living.", margin, y);

    return doc.output("blob");
  };

  const sign = async () => {
    if (!agreement) return;
    if (!signedName.trim()) return toast.error("Please type your full legal name");
    if (signedName.trim().toLowerCase() !== agreement.client_name.trim().toLowerCase()) {
      return toast.error("Name must match the client name on the agreement");
    }
    if (!consent) return toast.error("Please confirm consent");

    setSigning(true);
    const signedAt = new Date().toISOString();
    const pdf = await generatePdf(agreement, signedName.trim(), signedAt);
    const path = `${agreement.sign_token}/${agreement.id}.pdf`;

    const { error: upErr } = await supabase.storage.from("agreements").upload(path, pdf, {
      contentType: "application/pdf",
      upsert: true,
    });
    if (upErr) { setSigning(false); return toast.error(upErr.message); }

    const { error: updErr } = await supabase.rpc("sign_agreement_by_token", {
      _token: agreement.sign_token,
      _signed_name: signedName.trim(),
      _signed_pdf_path: path,
      _signed_ip: null,
    });

    setSigning(false);
    if (updErr) return toast.error(updErr.message);

    setAgreement({ ...agreement, status: "signed", signed_at: signedAt, signed_name: signedName.trim() });
    toast.success("Agreement signed");

    // Generate a short-lived signed URL via edge function (bucket is private)
    let pdfUrl: string | undefined;
    try {
      const { data: urlData } = await supabase.functions.invoke("get-agreement-signed-url", {
        body: { token: agreement.sign_token },
      });
      pdfUrl = (urlData as { url?: string } | null)?.url;
    } catch (e) {
      console.error("Failed to get signed PDF URL", e);
    }
    const signedAtDisplay = new Date(signedAt).toLocaleString();

    // Email client a copy
    supabase.functions.invoke("send-transactional-email", {
      body: {
        templateName: "agreement-signed-client",
        recipientEmail: agreement.client_email,
        idempotencyKey: `agreement-signed-client-${agreement.id}`,
        templateData: {
          clientName: agreement.client_name,
          pdfUrl,
        },
      },
    }).catch((e) => console.error("Client confirmation email failed", e));

    // Notify admin
    supabase.functions.invoke("send-transactional-email", {
      body: {
        templateName: "agreement-signed-admin",
        idempotencyKey: `agreement-signed-admin-${agreement.id}`,
        templateData: {
          clientName: agreement.client_name,
          clientEmail: agreement.client_email,
          pdfUrl,
          programDuration: agreement.program_duration ?? undefined,
          signedAt: signedAtDisplay,
        },
      },
    }).catch((e) => console.error("Admin notification email failed", e));
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><Loader2 className="animate-spin text-primary" /></div>;
  }

  if (!agreement) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-6">
        <div className="text-center">
          <h1 className="font-display text-2xl text-foreground mb-2">Agreement not found</h1>
          <p className="text-foreground/60 text-sm">This link is invalid or has expired.</p>
        </div>
      </div>
    );
  }

  const isSigned = agreement.status === "signed";

  const tpl = getTemplateForDuration(agreement?.program_duration);

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl text-primary tracking-wider">CELLURAE</h1>
          <p className="text-xs text-foreground/50 mt-1 italic">Precision Health. Elevated Living.</p>
        </div>

        <div className="bg-card/30 border border-border/40 rounded-lg p-6 md:p-8 mb-6">
          <h2 className="font-display text-2xl text-foreground mb-1">Wellness Coaching Agreement</h2>
          <p className="text-foreground/50 text-sm mb-6">Please review the details below carefully before signing.</p>

          <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm mb-6 pb-6 border-b border-border/30">
            <Detail label="Client name" value={agreement.client_name} />
            <Detail label="Email" value={agreement.client_email} />
            {agreement.client_phone && <Detail label="Phone" value={agreement.client_phone} />}
            {agreement.client_age && <Detail label="Age" value={String(agreement.client_age)} />}
            {agreement.starting_weight_kg && <Detail label="Starting weight" value={`${agreement.starting_weight_kg} kg`} />}
            {agreement.program_start_date && <Detail label="Program start" value={agreement.program_start_date} />}
            {agreement.program_duration && <Detail label="Program duration" value={agreement.program_duration} />}
            {agreement.wellness_goal && <Detail label="Wellness goal" value={agreement.wellness_goal} className="col-span-2" />}
          </div>

          <Section title="Scope of Support">
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-foreground/80">
              {tpl.scope.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </Section>

          <Section title="Wellness Education Disclaimer">
            <div className="flex gap-3 bg-primary/5 border border-primary/20 rounded-md p-3">
              <Shield className="text-primary shrink-0 mt-0.5" size={16} />
              <p className="text-sm text-foreground/80">{tpl.compliance}</p>
            </div>
          </Section>

          <Section title="Client Commitment">
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-foreground/80">
              {tpl.commitments.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </Section>

          {agreement.notes && (
            <Section title="Additional Notes">
              <p className="text-sm text-foreground/80 whitespace-pre-wrap">{agreement.notes}</p>
            </Section>
          )}

          <div className="border-t border-border/30 pt-5 mt-2">
            <p className="text-xs uppercase tracking-wider text-foreground/50 mb-1">Provided by</p>
            <p className="font-medium text-foreground">CelluRae Wellness Team</p>
            <p className="text-xs text-foreground/60 italic">Precision Health. Elevated Living.</p>
          </div>
        </div>

        {isSigned ? (
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-500/20 mb-3">
              <Check className="text-green-400" size={22} />
            </div>
            <h3 className="font-display text-xl text-foreground mb-1">Agreement signed</h3>
            <p className="text-sm text-foreground/60">Signed by <span className="text-foreground">{agreement.signed_name}</span></p>
            <p className="text-xs text-foreground/50 mt-1">{agreement.signed_at && new Date(agreement.signed_at).toLocaleString()}</p>
          </div>
        ) : (
          <div className="bg-card/30 border border-border/40 rounded-lg p-6 md:p-8">
            <h3 className="font-display text-xl text-foreground mb-4">Sign agreement</h3>

            <label className="text-xs uppercase tracking-wider text-foreground/50 mb-1 block">Type your full legal name</label>
            <input
              value={signedName}
              onChange={(e) => setSignedName(e.target.value)}
              placeholder={agreement.client_name}
              className="w-full bg-background border border-border/50 rounded-md px-3 py-3 text-base text-foreground mb-4 font-serif italic"
              style={{ fontSize: "16px" }}
            />

            <label className="flex gap-3 items-start mb-5 cursor-pointer">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-primary" />
              <span className="text-sm text-foreground/80">
                I confirm I have read and understood this Wellness Coaching Agreement, including the wellness education disclaimer, and I agree to its terms.
              </span>
            </label>

            <button
              onClick={sign}
              disabled={signing}
              className="w-full bg-primary text-primary-foreground py-3 rounded-md font-medium hover:opacity-90 inline-flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {signing && <Loader2 size={16} className="animate-spin" />}
              I Agree & Sign
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const Detail = ({ label, value, className = "" }: { label: string; value: string; className?: string }) => (
  <div className={className}>
    <p className="text-[10px] uppercase tracking-wider text-foreground/50">{label}</p>
    <p className="text-foreground">{value}</p>
  </div>
);

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-5">
    <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground/70 mb-2">{title}</h3>
    {children}
  </div>
);

export default SignAgreement;
