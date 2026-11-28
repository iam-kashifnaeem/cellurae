import bookHero from "@/assets/home-hero-premium.jpg";
import { useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import SiteLayout from "@/components/collection/SiteLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCollectionServices } from "@/hooks/useCollectionServices";
import { acceptsRequests } from "@/lib/collectionRules";
import { collectionContent } from "@/data/collectionContent";
import { prepChecklistFor } from "@/data/prepChecklists";
import InquiryForm from "@/components/collection/InquiryForm";
import { contactSchema, saveInquiry } from "@/lib/inquirySubmission";
import { HOURS_LINES, formatTime, isOpenDay, isWithinHours, timeSlots } from "@/lib/businessHours";

const STEPS = ["Service", "Location", "Date & Time", "Your Details", "Preparation", "Review", "Confirmation"] as const;

export default function CollectionBooking() {
  const [params] = useSearchParams();
  const { data, isLoading, isError } = useCollectionServices();
  const requestable = useMemo(() => (data ?? []).filter(s => acceptsRequests(s.status)), [data]);

  const [step, setStep] = useState(0);
  const [serviceSlug, setServiceSlug] = useState(params.get("service") ?? "");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [submissionKey] = useState(() => crypto.randomUUID());

  const service = requestable.find(s => s.slug === serviceSlug);
  const content = collectionContent.find(c => c.slug === serviceSlug);
  const checklist = prepChecklistFor(serviceSlug);
  const slots = timeSlots(service?.duration_minutes ?? 30, (service as { buffer_minutes?: number } | undefined)?.buffer_minutes ?? 10);

  const canNext =
    step === 0 ? !!serviceSlug :
    step === 1 ? location.trim().length > 1 :
    step === 2 ? !!date && !!time && isWithinHours(date, time, service?.duration_minutes ?? 30) :
    step === 3 ? name.trim().length > 1 && /.+@.+\..+/.test(email) && phone.trim().length > 5 && consent :
    true;

  async function confirm() {
    if (busy) return;
    setBusy(true); setError("");
    try {
      const contact = contactSchema.parse({ name, email, phone });
      await saveInquiry({
          kind: "individual",
          ...contact,
          organization: "",
          service_slug: serviceSlug,
          website: "",
          details: {
            service_requested: service?.name ?? serviceSlug,
            location,
            preferred_date: date,
            preferred_time: time,
            notes,
          },
      }, submissionKey);
      window.dispatchEvent(new CustomEvent("cellurae:conversion", { detail: { event: "appointment_requested", path: "/book" } }));
      setDone(true);
      setStep(6);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Your request could not be sent. Please try again.");
    } finally { setBusy(false); }
  }

  const back = () => setStep(s => Math.max(0, s - 1));

  return (
    <SiteLayout title="Book an Appointment." intro="Choose your service, location and preferred time — our team confirms every appointment directly with you." eyebrow="Appointments" path="/book" backTo="/services" image={bookHero} imageAlt="Collection professional welcoming a client">
      <section className="py-14 px-5">
        <div className="max-w-3xl mx-auto">
          {isLoading ? <p className="text-muted-foreground">Loading services…</p> : isError ? (
            <p role="alert">Booking could not be loaded. Please try again later or <Link to="/contact" className="underline text-primary">contact our team</Link>.</p>
          ) : requestable.length === 0 ? (
            <div className="border-t border-border py-8">
              <h2 className="font-display text-3xl mb-4">Request an appointment.</h2>
              <p className="text-muted-foreground mb-6">Tell us which service you need and your preferred date. Our team will confirm availability, location and scheduling directly with you.</p>
              <InquiryForm kind="individual" title="Appointment Request" additionalFields={[{ key: "service_requested", label: "Service needed", required: true }, { key: "location", label: "Preferred location" }, { key: "preferred_date", label: "Preferred appointment date", type: "date" }]} cta="Request Appointment" />
            </div>
          ) : (
            <>
              {/* Step indicator */}
              <ol className="flex flex-wrap gap-2 mb-10" aria-label="Booking progress">
                {STEPS.map((label, i) => (
                  <li key={label} className={`text-sm rounded-full px-3 py-1 ${i === step ? "bg-primary text-primary-foreground" : i < step ? "bg-section-lavender-soft text-plum" : "bg-muted text-muted-foreground"}`}>{i + 1}. {label}</li>
                ))}
              </ol>

              {step > 0 && step < 6 && (
                <button type="button" onClick={back} className="flex items-center gap-2 text-primary mb-6 text-base"><ArrowLeft size={18} /> Back</button>
              )}

              {step === 0 && (
                <div>
                  <h2 className="font-display text-3xl mb-6">Select your service</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {requestable.map(s => (
                      <button key={s.slug} type="button" onClick={() => setServiceSlug(s.slug)} className={`text-left rounded-2xl border p-5 transition-colors ${serviceSlug === s.slug ? "border-primary bg-section-lavender-soft" : "border-border bg-card"}`}>
                        <span className="font-display text-xl text-plum block mb-1">{s.name}</span>
                        <span className="text-sm text-muted-foreground">{collectionContent.find(c => c.slug === s.slug)?.offerings[0] ?? ""}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h2 className="font-display text-3xl mb-6">Choose your location</h2>
                  {service?.service_location && <p className="text-muted-foreground mb-4">Confirmed collection location: {service.service_location}</p>}
                  <label className="block text-sm font-medium"><span className="block mb-2">Preferred location *</span><Input value={location} onChange={e => setLocation(e.target.value)} maxLength={300} placeholder="City or collection site" className="text-base bg-card h-12" /></label>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="font-display text-3xl mb-6">Pick a date and time</h2>
                  <p className="text-muted-foreground mb-5">Open {HOURS_LINES[0]}; closed Sunday. Your time is reserved once our team confirms it on the calendar.</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <label className="block text-sm font-medium"><span className="block mb-2">Preferred date *</span><Input type="date" value={date} onChange={e => { setDate(e.target.value); setTime(""); }} min={new Date().toISOString().slice(0, 10)} className="text-base bg-card h-12" /></label>
                    <label className="block text-sm font-medium"><span className="block mb-2">Preferred time *</span>
                      <select value={time} onChange={e => setTime(e.target.value)} disabled={!date || !isOpenDay(date)} className="w-full rounded-md border border-input bg-card h-12 px-3 text-base">
                        <option value="">Select a time</option>
                        {slots.map(t => <option key={t} value={t}>{formatTime(t)}</option>)}
                      </select>
                    </label>
                  </div>
                  {date && !isOpenDay(date) && <p role="alert" className="text-destructive mt-4">We are closed on Sundays. Please choose Monday to Saturday.</p>}
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="font-display text-3xl mb-6">Your contact details</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <label className="block text-sm font-medium"><span className="block mb-2">Full name *</span><Input value={name} onChange={e => setName(e.target.value)} maxLength={200} className="text-base bg-card h-12" /></label>
                    <label className="block text-sm font-medium"><span className="block mb-2">Email *</span><Input type="email" value={email} onChange={e => setEmail(e.target.value)} maxLength={200} className="text-base bg-card h-12" /></label>
                    <label className="block text-sm font-medium"><span className="block mb-2">Phone *</span><Input type="tel" value={phone} onChange={e => setPhone(e.target.value)} maxLength={40} className="text-base bg-card h-12" /></label>
                  </div>
                  <label className="block text-sm font-medium mt-4"><span className="block mb-2">Notes for our team</span><Textarea value={notes} onChange={e => setNotes(e.target.value)} maxLength={2000} rows={3} className="text-base bg-card" placeholder="Authorization details, employer instructions, or anything we should know. Do not include medical histories, test results or Social Security numbers." /></label>
                  <label className="flex gap-3 items-start text-sm leading-relaxed mt-4"><input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="mt-1" />I agree to be contacted about this appointment and have reviewed the <a href="/privacy" className="underline">Privacy Policy</a>.</label>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h2 className="font-display text-3xl mb-6">Prepare for your appointment</h2>
                  <div className="grid sm:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-display text-xl mb-3 text-plum">What to bring</h3>
                      <ul className="space-y-2">{checklist.bring.map(i => <li key={i} className="flex gap-2 text-muted-foreground"><CheckCircle2 className="text-primary shrink-0 mt-0.5" size={18} />{i}</li>)}</ul>
                    </div>
                    <div>
                      <h3 className="font-display text-xl mb-3 text-plum">How to prepare</h3>
                      <ul className="space-y-2">{checklist.prepare.map(i => <li key={i} className="flex gap-2 text-muted-foreground"><span className="text-primary">—</span>{i}</li>)}</ul>
                    </div>
                  </div>
                  {checklist.notes?.map(n => <p key={n} className="mt-5 text-sm text-muted-foreground border-l-2 border-gold/50 pl-4">{n}</p>)}
                </div>
              )}

              {step === 5 && (
                <div>
                  <h2 className="font-display text-3xl mb-6">Review and confirm</h2>
                  <dl className="bg-card rounded-2xl border border-border p-6 space-y-3 mb-6">
                    <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Service</dt><dd className="font-medium text-right">{service?.name ?? serviceSlug}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Location</dt><dd className="font-medium text-right">{location}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Preferred date</dt><dd className="font-medium text-right">{date}{time ? ` at ${time}` : ""}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Name</dt><dd className="font-medium text-right">{name}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Contact</dt><dd className="font-medium text-right">{email} · {phone}</dd></div>
                  </dl>
                  {error && <p role="alert" className="text-destructive mb-4">{error}</p>}
                  <Button size="lg" variant="gold" className="rounded-full px-7" disabled={busy} onClick={confirm}>{busy ? <Loader2 className="animate-spin" /> : <CheckCircle2 />}{busy ? "Confirming…" : "Confirm Appointment Request"}</Button>
                </div>
              )}

              {step === 6 && done && (
                <div role="status">
                  <CheckCircle2 className="text-primary mb-4" size={40} />
                  <h2 className="font-display text-3xl mb-4">Your appointment request is in.</h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">Our team is confirming your appointment and will contact you at {email} or {phone} with the final schedule. Your appointment is confirmed once you hear from us.</p>
                  <div className="bg-card rounded-2xl border border-border p-6 space-y-3 mb-8">
                    <p><span className="text-muted-foreground">Service:</span> {service?.name ?? serviceSlug}</p>
                    <p><span className="text-muted-foreground">Preferred time:</span> {date}{time ? ` at ${time}` : ""}</p>
                    <p><span className="text-muted-foreground">Location:</span> {location}</p>
                  </div>
                  <h3 className="font-display text-2xl mb-3 text-plum">What to bring</h3>
                  <ul className="space-y-2 mb-6">{checklist.bring.map(i => <li key={i} className="flex gap-2 text-muted-foreground"><CheckCircle2 className="text-primary shrink-0 mt-0.5" size={18} />{i}</li>)}</ul>
                  <h3 className="font-display text-2xl mb-3 text-plum">How to prepare</h3>
                  <ul className="space-y-2 mb-6">{checklist.prepare.map(i => <li key={i} className="flex gap-2 text-muted-foreground"><span className="text-primary">—</span>{i}</li>)}</ul>
                  <h3 className="font-display text-2xl mb-3 text-plum">Need to reschedule?</h3>
                  <p className="text-muted-foreground mb-8">To reschedule or cancel, reply to your confirmation message or <Link to="/contact" className="underline text-primary">contact our team</Link> during business hours ({HOURS_LINES[0]}).</p>
                  <Button asChild variant="outline" className="rounded-full px-6"><Link to="/services">View All Services</Link></Button>
                </div>
              )}

              {step < 5 && (
                <div className="mt-8 flex gap-3">
                  <Button size="lg" className="rounded-full px-7" disabled={!canNext} onClick={() => setStep(s => s + 1)}>Continue<ArrowRight /></Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
