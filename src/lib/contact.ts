/**
 * Contact form: shared types + validation.
 * Used by BOTH the browser (ContactForm.tsx) and the server (api/contact/route.ts),
 * so the rules are always identical.
 */

export type ContactPayload = {
  name: string;
  phone: string;
  email: string;
  website: string;
  service: string;
  message: string;
  /** Honeypot – hidden field real visitors never fill in. Bots usually do. */
  company?: string;
  /** Page the form was sent from */
  page?: string;
};

export type ContactErrors = Partial<Record<"name" | "phone" | "email" | "website" | "message", string>>;

const LIMITS = { name: 80, phone: 20, email: 120, website: 200, service: 80, message: 3000 };

/** Trim + length-limit every field (protects the email templates and the inbox). */
export function cleanPayload(raw: Partial<ContactPayload>): ContactPayload {
  const s = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
  return {
    name: s(raw.name, LIMITS.name),
    phone: s(raw.phone, LIMITS.phone),
    email: s(raw.email, LIMITS.email),
    website: s(raw.website, LIMITS.website),
    service: s(raw.service, LIMITS.service),
    message: s(raw.message, LIMITS.message),
    company: s(raw.company, 100),
    page: s(raw.page, 200),
  };
}

export function validateContact(d: ContactPayload): ContactErrors {
  const e: ContactErrors = {};
  if (d.name.length < 2) e.name = "Please enter your name";
  const phone = d.phone.replace(/[\s()-]/g, "");
  if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) e.phone = "Enter a valid 10-digit mobile number";
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) e.email = "Enter a valid email address";
  if (d.website && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+\S*$/i.test(d.website)) e.website = "Enter a valid website address";
  return e;
}
