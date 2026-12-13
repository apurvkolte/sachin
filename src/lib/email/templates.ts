/**
 * HTML email templates (table layout + inline styles so they render well in
 * Gmail, Outlook, Apple Mail and mobile apps). Each template also returns a plain-text version.
 *
 *  - adminEnquiryEmail → sent to Sachin when someone submits the contact form
 *  - customerThankYouEmail → auto-reply sent to the visitor (if they gave an email)
 */
import { ADDRESS_LINE, SITE } from "@/data/site";
import type { ContactPayload } from "@/lib/contact";

const BRAND = "#6d4aff";
const BRAND_DARK = "#4625c4";
const INK = "#0d1130";
const MUTED = "#5d6585";
const BORDER = "#e5e7f0";
const BG = "#f4f5fb";
const FONT = "'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

/** Escape user input before putting it into HTML. */
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const nl2br = (s: string) => esc(s).replace(/\r?\n/g, "<br>");

/** Indian mobile → digits for wa.me / tel: links */
const phoneDigits = (p: string) => {
  const d = p.replace(/\D/g, "");
  return d.length === 10 ? `91${d}` : d;
};

const formatDate = (d = new Date()) =>
  d.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });

function button(href: string, label: string, bg = BRAND, color = "#ffffff") {
  return `<a href="${esc(href)}" target="_blank" style="display:inline-block;background:${bg};color:${color};text-decoration:none;font-family:${FONT};font-size:14px;font-weight:700;line-height:1;padding:14px 22px;border-radius:10px;margin:4px 6px 4px 0;">${label}</a>`;
}

/** Shared outer layout: brand header, white card, footer. */
function layout({ preheader, title, subtitle, body }: { preheader: string; title: string; subtitle: string; body: string }) {
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:${BG};">
<span style="display:none!important;visibility:hidden;opacity:0;color:transparent;height:0;width:0;overflow:hidden;mso-hide:all;">${esc(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BG};">
<tr><td align="center" style="padding:28px 12px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">
    <!-- Header -->
    <tr><td style="background:${BRAND};background-image:linear-gradient(120deg,${BRAND_DARK} 0%,${BRAND} 50%,#c06bff 100%);border-radius:18px 18px 0 0;padding:28px 32px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
        <td style="width:46px;"><div style="width:44px;height:44px;border-radius:12px;background:rgba(255,255,255,0.2);color:#ffffff;font-family:${FONT};font-weight:800;font-size:17px;line-height:44px;text-align:center;">SL</div></td>
        <td style="padding-left:12px;font-family:${FONT};color:#ffffff;">
          <div style="font-size:17px;font-weight:800;">${esc(SITE.name)}</div>
          <div style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;opacity:0.85;">SEO Consultant · Pune</div>
        </td>
      </tr></table>
      <h1 style="margin:26px 0 6px;font-family:${FONT};font-size:24px;line-height:1.25;color:#ffffff;font-weight:800;">${title}</h1>
      <p style="margin:0;font-family:${FONT};font-size:15px;line-height:1.55;color:rgba(255,255,255,0.9);">${subtitle}</p>
    </td></tr>
    <!-- Body -->
    <tr><td style="background:#ffffff;padding:30px 32px;border:1px solid ${BORDER};border-top:0;border-radius:0 0 18px 18px;font-family:${FONT};color:${INK};">
      ${body}
    </td></tr>
    <!-- Footer -->
    <tr><td style="padding:22px 18px;text-align:center;font-family:${FONT};font-size:12px;line-height:1.7;color:${MUTED};">
      <strong style="color:${INK};">${esc(SITE.name)}</strong><br>
      ${esc(ADDRESS_LINE)}<br>
      <a href="${SITE.phoneHref}" style="color:${BRAND};text-decoration:none;">${esc(SITE.phone)}</a> &nbsp;·&nbsp;
      <a href="mailto:${SITE.email}" style="color:${BRAND};text-decoration:none;">${esc(SITE.email)}</a> &nbsp;·&nbsp;
      <a href="${SITE.url}" style="color:${BRAND};text-decoration:none;">${esc(SITE.url.replace(/^https?:\/\//, ""))}</a>
    </td></tr>
  </table>
</td></tr></table>
</body></html>`;
}

/** Two-column details table */
function detailsTable(rows: [string, string][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid ${BORDER};border-radius:12px;border-collapse:separate;overflow:hidden;">
${rows
  .map(
    ([k, v], i) => `<tr>
  <td style="width:34%;padding:12px 16px;background:#f7f7fc;font-size:13px;font-weight:700;color:${MUTED};vertical-align:top;${i ? `border-top:1px solid ${BORDER};` : ""}">${k}</td>
  <td style="padding:12px 16px;font-size:14px;color:${INK};vertical-align:top;word-break:break-word;${i ? `border-top:1px solid ${BORDER};` : ""}">${v}</td>
</tr>`
  )
  .join("")}
</table>`;
}

// ───────────────────────────────────────────── Admin notification
export function adminEnquiryEmail(d: ContactPayload) {
  const digits = phoneDigits(d.phone);
  const firstName = d.name.split(" ")[0];
  const waText = encodeURIComponent(`Hi ${firstName}, thank you for contacting ${SITE.name} about ${d.service}. `);
  const websiteHref = d.website && !/^https?:\/\//i.test(d.website) ? `https://${d.website}` : d.website;

  const rows: [string, string][] = [
    ["Name", esc(d.name)],
    ["Mobile", `<a href="tel:+${digits}" style="color:${BRAND};text-decoration:none;font-weight:700;">${esc(d.phone)}</a>`],
    ["Email", d.email ? `<a href="mailto:${esc(d.email)}" style="color:${BRAND};text-decoration:none;">${esc(d.email)}</a>` : `<span style="color:${MUTED};">Not provided</span>`],
    ["Website", d.website ? `<a href="${esc(websiteHref)}" style="color:${BRAND};text-decoration:none;" target="_blank">${esc(d.website)}</a>` : `<span style="color:${MUTED};">Not provided</span>`],
    ["Service", `<span style="display:inline-block;background:#f1edff;color:${BRAND_DARK};font-weight:700;font-size:13px;padding:4px 10px;border-radius:999px;">${esc(d.service || "Not specified")}</span>`],
    ["Received", esc(formatDate())],
  ];
  if (d.page) rows.push(["Sent from", `<a href="${esc(SITE.url + d.page)}" style="color:${BRAND};text-decoration:none;">${esc(d.page)}</a>`]);

  const body = `
    <p style="margin:0 0 18px;font-size:15px;line-height:1.6;">You have a new enquiry from your website. Reply quickly – fast responses win more clients.</p>
    ${detailsTable(rows)}
    <h2 style="margin:26px 0 10px;font-size:16px;color:${INK};">Message</h2>
    <div style="background:#f7f7fc;border-left:4px solid ${BRAND};border-radius:8px;padding:16px 18px;font-size:14px;line-height:1.65;color:${INK};">
      ${d.message ? nl2br(d.message) : `<span style="color:${MUTED};">No message added.</span>`}
    </div>
    <div style="margin-top:26px;">
      ${button(`https://wa.me/${digits}?text=${waText}`, "Reply on WhatsApp", "#25d366")}
      ${button(`tel:+${digits}`, `Call ${esc(firstName)}`)}
      ${d.email ? button(`mailto:${d.email}?subject=${encodeURIComponent(`Re: Your enquiry about ${d.service}`)}`, "Reply by email", "#ffffff", BRAND).replace("border-radius:10px;", `border-radius:10px;border:2px solid ${BRAND};`) : ""}
    </div>`;

  const text = [
    `New website enquiry – ${SITE.name}`,
    "",
    `Name: ${d.name}`,
    `Mobile: ${d.phone}`,
    `Email: ${d.email || "Not provided"}`,
    `Website: ${d.website || "Not provided"}`,
    `Service: ${d.service}`,
    `Received: ${formatDate()}`,
    d.page ? `Sent from: ${SITE.url}${d.page}` : "",
    "",
    "Message:",
    d.message || "No message added.",
  ].filter((l) => l !== undefined).join("\n");

  return {
    subject: `New enquiry: ${d.service || "Website"} – ${d.name}`.replace(/[\r\n]+/g, " "),
    html: layout({
      preheader: `${d.name} (${d.phone}) enquired about ${d.service}`,
      title: "New website enquiry 🎉",
      subtitle: `${esc(d.name)} is interested in <strong>${esc(d.service || "your services")}</strong>.`,
      body,
    }),
    text,
  };
}

// ───────────────────────────────────────────── Customer auto-reply
export function customerThankYouEmail(d: ContactPayload) {
  const firstName = esc(d.name.split(" ")[0]);
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi Sachin, I just sent an enquiry on your website about ${d.service}.`)}`;
  const steps = [
    ["1", "We review your enquiry", "We'll look at your website and goals before we speak."],
    ["2", "We get in touch", "Usually within one working day, by phone, WhatsApp or email."],
    ["3", "You get a clear plan", "Honest advice and a clear proposal – no obligation."],
  ];

  const body = `
    <p style="margin:0 0 14px;font-size:15px;line-height:1.65;">Hi ${firstName},</p>
    <p style="margin:0 0 20px;font-size:15px;line-height:1.65;">Thank you for reaching out to <strong>${esc(SITE.name)}</strong>. We've received your enquiry about <strong>${esc(d.service || "our services")}</strong> and will get back to you shortly.</p>

    <h2 style="margin:0 0 12px;font-size:16px;color:${INK};">What happens next</h2>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${steps
        .map(
          ([n, t, s]) => `<tr><td style="padding:0 0 14px;">
        <table role="presentation" cellpadding="0" cellspacing="0"><tr>
          <td style="width:34px;vertical-align:top;"><div style="width:30px;height:30px;border-radius:50%;background:${BRAND};color:#ffffff;font-weight:800;font-size:13px;line-height:30px;text-align:center;">${n}</div></td>
          <td style="padding-left:12px;vertical-align:top;"><div style="font-size:14px;font-weight:700;color:${INK};">${t}</div><div style="font-size:13px;line-height:1.55;color:${MUTED};">${s}</div></td>
        </tr></table>
      </td></tr>`
        )
        .join("")}
    </table>

    <h2 style="margin:12px 0 10px;font-size:16px;color:${INK};">Your enquiry</h2>
    ${detailsTable([
      ["Service", esc(d.service || "Not specified")],
      ["Mobile", esc(d.phone)],
      ...(d.website ? ([["Website", esc(d.website)]] as [string, string][]) : []),
      ["Message", d.message ? nl2br(d.message) : `<span style="color:${MUTED};">—</span>`],
    ])}

    <div style="margin:26px 0 6px;padding:20px;border-radius:14px;background:#f1edff;text-align:center;">
      <p style="margin:0 0 12px;font-size:14px;color:${INK};font-weight:700;">Need a quicker answer?</p>
      ${button(wa, "Chat on WhatsApp", "#25d366")}
      ${button(SITE.phoneHref, `Call ${esc(SITE.phone)}`)}
    </div>

    <p style="margin:22px 0 0;font-size:14px;line-height:1.65;color:${INK};">Warm regards,<br><strong>Sachin Londhe</strong><br><span style="color:${MUTED};">SEO Consultant, ${esc(SITE.name)}</span></p>`;

  const text = [
    `Hi ${d.name.split(" ")[0]},`,
    "",
    `Thank you for reaching out to ${SITE.name}. We've received your enquiry about ${d.service || "our services"} and will get back to you shortly – usually within one working day.`,
    "",
    "Your enquiry:",
    `Service: ${d.service}`,
    `Mobile: ${d.phone}`,
    d.website ? `Website: ${d.website}` : "",
    d.message ? `Message: ${d.message}` : "",
    "",
    `Need a quicker answer? WhatsApp or call ${SITE.phone}.`,
    "",
    "Warm regards,",
    "Sachin Londhe",
    SITE.name,
    SITE.url,
  ].filter(Boolean).join("\n");

  return {
    subject: `Thanks for contacting ${SITE.name}, ${d.name.split(" ")[0]}!`.replace(/[\r\n]+/g, " "),
    html: layout({
      preheader: "We've received your enquiry and will get back to you shortly.",
      title: "Thanks – we've got your enquiry!",
      subtitle: "Here's a copy of what you sent and what happens next.",
      body,
    }),
    text,
  };
}
