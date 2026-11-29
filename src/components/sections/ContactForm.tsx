"use client";
/**
 * Enquiry form with client-side validation.
 * Works on any host with no backend: sends the enquiry to WhatsApp (or email as a fallback).
 * To deliver by email instead, replace `submit` with a fetch() to Formspree / Web3Forms / an API route.
 */
import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { SERVICES } from "@/data/services";
import { SITE, whatsappLink } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

type Errors = Partial<Record<"name" | "phone" | "email", string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function buildMessage(d: FormData) {
    return [
      "New enquiry from website",
      `Name: ${d.get("name")}`,
      `Phone: ${d.get("phone")}`,
      d.get("email") ? `Email: ${d.get("email")}` : "",
      d.get("website") ? `Website: ${d.get("website")}` : "",
      `Service: ${d.get("service")}`,
      d.get("message") ? `Message: ${d.get("message")}` : "",
    ].filter(Boolean).join("\n");
  }

  function validate(d: FormData): Errors {
    const e: Errors = {};
    if (!String(d.get("name") || "").trim()) e.name = "Please enter your name";
    const phone = String(d.get("phone") || "").replace(/[\s-]/g, "");
    if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) e.phone = "Enter a valid 10-digit mobile number";
    const email = String(d.get("email") || "");
    if (email && !/^\S+@\S+\.\S+$/.test(email)) e.email = "Enter a valid email address";
    return e;
  }

  function submit(e: FormEvent<HTMLFormElement>, via: "whatsapp" | "email") {
    e.preventDefault();
    const form = (e.currentTarget as HTMLElement).closest("form") as HTMLFormElement;
    const d = new FormData(form);
    const errs = validate(d);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const msg = buildMessage(d);
    if (via === "whatsapp") window.open(whatsappLink(msg), "_blank", "noopener");
    else window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(msg)}`;
    setSent(true);
  }

  return (
    <form className="contact-form" noValidate onSubmit={(e) => submit(e, "whatsapp")}>
      <h2>Request a free consultation</h2>
      <p className="muted">Tell us a little about your business – we usually reply within one working day.</p>
      <div className="form-row">
        <Field label="Name *" name="name" autoComplete="name" error={errors.name} />
        <Field label="Mobile number *" name="phone" type="tel" autoComplete="tel" error={errors.phone} />
      </div>
      <div className="form-row">
        <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
        <Field label="Website (if any)" name="website" type="url" placeholder="https://" />
      </div>
      <label className="field">
        <span>Service you need</span>
        <select name="service" defaultValue={SERVICES[0].name}>
          {SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}
          <option>Not sure yet</option>
        </select>
      </label>
      <label className="field">
        <span>Tell us about your project</span>
        <textarea name="message" rows={4} placeholder="Your goals, current website, timeline…" />
      </label>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">Send on WhatsApp <Icon name="arrow" size={18} /></button>
        <button type="button" className="btn btn-outline" onClick={(e) => submit(e as unknown as FormEvent<HTMLFormElement>, "email")}>Send by email</button>
      </div>
      {sent && <p className="form-success" role="status"><Icon name="check" size={18} /> Thanks! Your message is ready to send – we'll get back to you shortly.</p>}
    </form>
  );
}

function Field({ label, error, ...input }: { label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`field ${error ? "has-error" : ""}`}>
      <span>{label}</span>
      <input {...input} aria-invalid={!!error} />
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}
