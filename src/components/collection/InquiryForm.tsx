import { useState } from "react";
import { useLocation } from "react-router-dom";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { contactSchema, saveInquiry } from "@/lib/inquirySubmission";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { InquiryKind } from "@/lib/collectionRules";
type Field = { key: string; label: string; type?: string; required?: boolean };
export default function InquiryForm({ kind, title, serviceSlug, additionalFields = [], cta = "Send Inquiry" }: { kind: InquiryKind; title: string; serviceSlug?: string; additionalFields?: Field[]; cta?: string }) {
  const location = useLocation();
  const [values, setValues] = useState<Record<string,string>>({});
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [submissionKey] = useState(() => crypto.randomUUID());
  const base: Field[] = [{ key: "name", label: kind === "government" ? "Procurement contact" : "Contact name", required: true }, { key: "email", label: kind === "individual" ? "Email" : "Work email", type: "email", required: true }, { key: "phone", label: "Phone", type: "tel", required: true }];
  if (kind !== "individual") base.unshift({ key: "organization", label: kind === "government" ? "Agency / organization name" : "Company / organization name", required: true });
  const details: Field[] = kind === "employer" ? [{ key: "industry", label: "Industry" }, { key: "service_requested", label: "Service requested", required: true }, { key: "employees", label: "Estimated employees", type: "number" }, { key: "frequency", label: "Testing frequency" }, { key: "location", label: "Preferred location" }, { key: "start_date", label: "Desired start date", type: "date" }, { key: "dot_agency", label: "DOT agency, if applicable" }, { key: "volume", label: "Anticipated collection volume" }] : kind === "government" ? [{ key: "purpose", label: "Inquiry type", required: true }, { key: "reference", label: "Solicitation / reference number" }, { key: "service_requested", label: "Screening service requested", required: true }, { key: "volume", label: "Anticipated contract volume" }, { key: "coverage", label: "Geographic coverage" }, { key: "contract_period", label: "Contract period" }, { key: "deadline", label: "Response deadline", type: "date" }] : kind === "partner" ? [{ key: "service_requested", label: "Partnership / specimen types of interest", required: true }, { key: "coverage", label: "Location / coverage" }, { key: "volume", label: "Anticipated volume" }] : [];
  const fields = [...base, ...details, ...additionalFields];
  async function submit(event: React.FormEvent) {
    event.preventDefault(); if (busy) return;
    const missing = fields.filter(f => f.required && !(values[f.key] ?? "").trim()).map(f => f.label);
    if (missing.length) { setError(`Please complete: ${missing.join(", ")}.`); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((values.email ?? "").trim())) { setError("Please enter a valid email address."); return; }
    if ((values.phone ?? "").replace(/\D/g, "").length < 7) { setError("Please enter a valid phone number."); return; }
    if (!consent) { setError("Please check the consent box to send your inquiry."); return; }
    setBusy(true); setError("");
    try {
      const parsed = contactSchema.safeParse(values); if (!parsed.success) throw new Error("Please check your name, email and phone, then try again."); const contact = parsed.data;
      const detailValues: Record<string,string> = {};
      [...details, ...additionalFields].forEach(f => { if(values[f.key]) detailValues[f.key] = values[f.key]; });
      detailValues.notes = values.notes ?? "";
      if(kind === "employer") detailValues.mobile = values.mobile ?? "No";
      await saveInquiry({ kind, ...contact, organization: values.organization ?? "", service_slug: serviceSlug ?? "", website: values.website ?? "", details: detailValues }, submissionKey);
      window.dispatchEvent(new CustomEvent("cellurae:conversion", { detail: { event: "inquiry_submitted", kind, path: location.pathname } }));
      setSent(true);
    } catch (e) { setError((e instanceof Error && e.message ? e.message : "Your inquiry could not be sent.") + " Your information is still here — please try again, or email support@cellurae.com."); } finally { setBusy(false); }
  }
  if (sent) return <div role="status" className="py-12 border-t border-border"><CheckCircle2 className="text-primary mb-4" /><h3 className="font-display text-3xl mb-3">{kind === "employer" ? "Thank You! Your Business Account Inquiry Has Been Received." : "Thank You! Your Inquiry Has Been Received."}</h3><p className="text-muted-foreground">{kind === "employer" ? "Thank you for your interest in partnering with CELLURAE HEALTH. Our team will review your request and contact you regarding the next steps." : "Our team will review your request and contact you regarding the next steps."} This is not an appointment confirmation.</p></div>;
  return <form noValidate onSubmit={submit} className="space-y-5" aria-label={title}><h2 className="font-display text-3xl">{title}</h2><p className="text-muted-foreground text-base">Share contact and scheduling information only. Do not include medical histories, test results, Social Security numbers or identification documents.</p><div className="grid sm:grid-cols-2 gap-4">{fields.map(f => <label key={f.key} className="block text-sm font-medium"><span className="block mb-2">{f.label}{f.required ? " *" : ""}</span><Input type={f.type ?? "text"} min={f.type === "number" ? 0 : undefined} required={f.required} maxLength={f.type === "email" ? 200 : 300} value={values[f.key] ?? ""} onChange={e => setValues(v => ({ ...v, [f.key]: e.target.value }))} className="text-base bg-card h-12" /></label>)}</div>{kind === "employer" && <label className="flex items-center gap-3 text-base"><input type="checkbox" className="h-5 w-5 shrink-0 accent-primary" checked={values.mobile === "Yes"} onChange={e => setValues(v => ({...v, mobile: e.target.checked ? "Yes" : "No"}))} />Mobile service requested</label>}<label className="block text-sm font-medium"><span className="block mb-2">Additional notes</span><Textarea maxLength={3000} rows={4} className="text-base bg-card" value={values.notes ?? ""} onChange={e => setValues(v => ({...v, notes:e.target.value}))}/></label><label className="hidden" aria-hidden="true">Website<Input tabIndex={-1} autoComplete="off" value={values.website ?? ""} onChange={e => setValues(v => ({...v, website:e.target.value}))}/></label><div className="flex gap-3 items-start"><input id={`consent-${kind}`} type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-primary"/><div className="min-w-0 text-base leading-relaxed"><label htmlFor={`consent-${kind}`}>I agree to be contacted about this inquiry and have reviewed the </label><a href="/privacy" className="underline text-primary">Privacy Policy</a>.<p className="mt-2 text-sm text-muted-foreground">Please do not send sensitive documents through this form.</p></div></div>{error && <p role="alert" aria-live="assertive" className="text-destructive text-base">{error}</p>}<Button disabled={busy} size="lg" type="submit" className="h-auto min-h-12 py-3 whitespace-normal w-full sm:w-auto">{busy ? <Loader2 className="animate-spin"/> : <Send/>}{busy ? "Sending…" : cta}</Button></form>;
}