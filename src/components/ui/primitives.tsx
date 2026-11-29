/**
 * Small reusable building blocks: Button, Section, SectionHead, RichText.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

/* ───────── Button ───────── */
type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light" | "outline" | "soft";
  arrow?: boolean;
  external?: boolean;
  className?: string;
};
export function Button({ href, children, variant = "primary", arrow, external, className = "" }: ButtonProps) {
  const cls = `btn btn-${variant} ${className}`.trim();
  const inner = (
    <>
      {children}
      {arrow && <Icon name="arrow" size={18} className="btn-arrow" />}
    </>
  );
  // tel:, mailto:, and external links use a plain anchor
  if (external || /^(tel:|mailto:|https?:)/.test(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return <Link href={href} className={cls}>{inner}</Link>;
}

/* ───────── Section wrapper ───────── */
export function Section({ children, alt, id, className = "" }: { children: ReactNode; alt?: boolean; id?: string; className?: string }) {
  return (
    <section id={id} className={`section ${alt ? "section-alt" : ""} ${className}`.trim()}>
      <div className="container">{children}</div>
    </section>
  );
}

export function SectionHead({ kicker, title, intro, center }: { kicker?: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={`section-head reveal ${center ? "center" : ""}`}>
      {kicker && <span className="kicker">{kicker}</span>}
      <h2>{title}</h2>
      {intro && <p><RichText text={intro} /></p>}
    </div>
  );
}

/* ───────── RichText: supports **bold** and [text](/url) ───────── */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) => {
        const bold = p.match(/^\*\*(.+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        const link = p.match(/^\[(.+)\]\((.+)\)$/);
        if (link) return <Link key={i} href={link[2]}>{link[1]}</Link>;
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}
