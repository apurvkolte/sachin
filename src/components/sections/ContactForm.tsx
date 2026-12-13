"use client";
/**
 * Enquiry form → POST /api/contact (Nodemailer).
 *  - Same validation as the server (lib/contact.ts)
 *  - Sending / success / error states
 *  - Hidden honeypot field for spam bots
 *  - WhatsApp as an instant alternative
 */
import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { usePathname } from "next/navigation";
import { Loader2, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE, whatsappLink } from "@/data/site";
import { cleanPayload, validateContact, type ContactErrors } from "@/lib/contact";
import { Icon } from "@/components/ui/Icon";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const pathname = usePathname();
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const [sentName, setSentName] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const data = cleanPayload({ ...raw, page: pathname });

    const errs = validateContact(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      // focus the first invalid field
      const first = Object.keys(errs)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("sending");
    setServerMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        throw new Error(json.error || "Something went wrong. Please try again.");
      }
      setSentName(data.name.split(" ")[0]);
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setServerMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="contact-form form-done" role="status" aria-live="polite">
        <span className="done-icon"><CheckCircle2 size={40} /></span>
        <h2>Thank you, {sentName}!</h2>
        <p className="muted">
          Your enquiry has been sent. We&apos;ll get back to you within one working day. If you added your email, a confirmation is on its way to your inbox.
        </p>
        <div className="form-actions center">
          <a className="btn btn-primary" href={whatsappLink("Hi Sachin, I just sent an enquiry on your website.")} target="_blank" rel="noopener noreferrer">
            <Icon name="chat" size={18} /> Chat on WhatsApp
          </a>
          <button type="button" className="btn btn-soft" onClick={() => setStatus("idle")}>Send another enquiry</button>
        </div>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form className="contact-form" noValidate onSubmit={onSubmit} aria-busy={sending}>
      <h2>Request a free consultation</h2>
      <p className="muted">Tell us a little about your business – we usually reply within one working day.</p>

      {/* Honeypot: hidden from people, bots fill it in */}
      <div className="hp" aria-hidden="true">
        <label>Company <input name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="form-row">
        <Field label="Name *" name="name" autoComplete="name" error={errors.name} disabled={sending} />
        <Field label="Mobile number *" name="phone" type="tel" inputMode="tel" autoComplete="tel" error={errors.phone} disabled={sending} />
      </div>
      <div className="form-row">
        <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} disabled={sending} placeholder="For your confirmation email" />
        <Field label="Website (if any)" name="website" type="text" inputMode="url" placeholder="yourbusiness.com" error={errors.website} disabled={sending} />
      </div>
      <label className="field">
        <span>Service you need</span>
        <select name="service" defaultValue={defaultService || SERVICES[0].name} disabled={sending}>
          {SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}
          <option>Not sure yet</option>
        </select>
      </label>
      <label className="field">
        <span>Tell us about your project</span>
        <textarea name="message" rows={4} maxLength={3000} placeholder="Your goals, current website, timeline…" disabled={sending} />
      </label>

      {status === "error" && (
        <p className="form-error" role="alert"><AlertCircle size={18} /> {serverMsg}</p>
      )}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={sending}>
          {sending ? <><Loader2 size={18} className="spin" /> Sending…</> : <><Send size={18} /> Send enquiry</>}
        </button>
        <a className="btn btn-soft" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
          <Icon name="chat" size={18} /> WhatsApp instead
        </a>
      </div>
      <small className="form-note">
        Prefer to talk? Call <a href={SITE.phoneHref}>{SITE.phone}</a>. Your details are only used to reply to your enquiry.
      </small>
    </form>
  );
}

function Field({ label, error, ...input }: { label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = `f-${input.name}`;
  return (
    <label className={`field ${error ? "has-error" : ""}`} htmlFor={id}>
      <span>{label}</span>
      <input id={id} {...input} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} />
      {error && <small className="field-error" id={`${id}-err`}>{error}</small>}
    </label>
  );
}
