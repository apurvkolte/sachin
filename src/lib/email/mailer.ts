/**
 * Nodemailer transport (server-only).
 * SMTP settings come from environment variables – see .env.example / README:
 *
 *   SMTP_HOST=smtp.hostinger.com      (Gmail: smtp.gmail.com)
 *   SMTP_PORT=465
 *   SMTP_SECURE=true                  (true for 465, false for 587)
 *   SMTP_USER=info@sachinlondhe.com   (Gmail: sachinlondhe2747@gmail.com)
 *   SMTP_PASS=********                (Gmail: a 16-character App Password)
 *   CONTACT_TO=sachinlondhe2747@gmail.com
 *   CONTACT_FROM="Sachin Londhe Consultant <info@sachinlondhe.com>"   (optional)
 */
import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

let transporter: Transporter | null = null;

export function mailConfig() {
  const user = process.env.SMTP_USER;
  return {
    to: process.env.CONTACT_TO || "sachinlondhe2747@gmail.com",
    // Most SMTP servers (Gmail, Hostinger) only allow sending "from" the logged-in address.
    from: process.env.CONTACT_FROM || (user ? `"Sachin Londhe Consultant" <${user}>` : ""),
    configured: Boolean(process.env.SMTP_HOST && user && process.env.SMTP_PASS),
  };
}

export function getTransporter() {
  if (transporter) return transporter; // reuse one connection pool
  const port = Number(process.env.SMTP_PORT || 465);
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    pool: true,
    maxConnections: 2,
    connectionTimeout: 15_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  return transporter;
}
