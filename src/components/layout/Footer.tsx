import Link from "next/link";
import { SERVICES } from "@/data/services";
import { SITE, ADDRESS_LINE } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";

export function Footer() {
  const seo = SERVICES.filter((s) => s.group === "seo");
  const web = SERVICES.filter((s) => s.group === "web");
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>A full-service SEO consultancy in Balewadi, Pune helping businesses get found online with ethical SEO, fast websites and content that brings in real enquiries.</p>
        </div>
        <div>
          <h3>SEO Services</h3>
          <ul>{seo.map((s) => <li key={s.slug}><Link href={`/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </div>
        <div>
          <h3>Web &amp; Content</h3>
          <ul>
            {web.map((s) => <li key={s.slug}><Link href={`/${s.slug}`}>{s.name}</Link></li>)}
            <li><Link href="/about-us">About Us</Link></li>
            <li><Link href="/contact-us">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h3>Get in touch</h3>
          <ul className="footer-contact">
            <li><Icon name="pin" size={18} /><span>{ADDRESS_LINE}</span></li>
            <li><Icon name="phone" size={18} /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
            <li><Icon name="mail" size={18} /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><Icon name="clock" size={18} /><span>{SITE.hours}</span></li>
            <li><Icon name="users" size={18} /><a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn – Sachin Londhe</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
        <span>SEO Consultant in Balewadi, Pune · Serving Pune &amp; PCMC</span>
      </div>
    </footer>
  );
}
