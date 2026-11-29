import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/sections/blocks";
import { ContactForm } from "@/components/sections/ContactForm";
import { ADDRESS_LINE, MAP_EMBED, SITE, whatsappLink } from "@/data/site";
import { breadcrumbSchema, buildMetadata, businessSchema, webPageSchema } from "@/lib/seo";

const TITLE = "Contact Sachin Londhe | SEO Consultant in Balewadi, Pune";
const DESC =
  "Contact Sachin Londhe Consultant in Balewadi, Pune for SEO, local SEO, website development and content writing. Call +91 8856002747 or send an enquiry.";

export const metadata = buildMetadata({ title: TITLE, description: DESC, path: "/contact-us" });

const CONTACTS = [
  { icon: "phone" as const, label: "Call us", value: SITE.phone, href: SITE.phoneHref },
  { icon: "chat" as const, label: "WhatsApp", value: "Chat instantly", href: whatsappLink() },
  { icon: "mail" as const, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: "pin" as const, label: "Office", value: ADDRESS_LINE },
  { icon: "clock" as const, label: "Working hours", value: SITE.hours },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd graph={[businessSchema(), webPageSchema("/contact-us", TITLE, DESC), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact-us" }])]} />
      <PageHero
        crumb="Contact Us" kicker="Get in touch" title="Contact Sachin Londhe – SEO Consultant in Pune"
        lead="Ready to grow your business online? Contact us today for expert SEO services in Pune that deliver measurable results. Start a conversation – we usually reply within one working day."
        image="contact.svg" imageAlt="Illustration of a phone with chat messages and an email envelope"
      />
      <Section>
        <div className="contact-grid">
          <div className="reveal-left">
            <span className="kicker">Contact details</span>
            <h2>Let&apos;s talk about your business</h2>
            <p className="muted">Call, WhatsApp, email or visit our office in Balewadi.</p>
            <ul className="contact-list">
              {CONTACTS.map((c, i) => {
                const body = (<><span className={`icon-tile tone-${i + 1}`}><Icon name={c.icon} size={19} /></span><span><b>{c.label}</b><small>{c.value}</small></span></>);
                return (
                  <li key={c.label}>
                    {c.href ? <a href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{body}</a> : <div>{body}</div>}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="reveal-right"><ContactForm /></div>
        </div>
        <div className="map reveal-zoom">
          <iframe title="Sachin Londhe Consultant office in Balewadi, Pune" src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </Section>
    </>
  );
}
