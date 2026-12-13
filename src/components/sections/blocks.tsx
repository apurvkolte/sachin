/**
 * Reusable page sections (server components – zero client JS unless noted).
 * BlockRenderer maps the typed content blocks in data/services.ts to these sections.
 *
 * Animation hooks used here (styled in globals.css):
 *   .reveal / .reveal-left / .reveal-right / .reveal-zoom  → animate in on scroll (Effects.tsx)
 *   .spot   → mouse-following glow on cards
 *   style={{"--i": n}} → stagger delay
 */
import Link from "next/link";
import type { CSSProperties } from "react";
import { Section, SectionHead, RichText, Button } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { Illustration } from "@/components/ui/Illustration";
import { Avatar, Portrait } from "@/components/ui/Portrait";
import { SERVICES, getService, PUNE_AREAS } from "@/data/services";
import { TESTIMONIALS } from "@/data/home";
import { SITE, whatsappLink } from "@/data/site";
import type { Block, Faq, Item, Service } from "@/data/types";
import { RoiCalculator } from "./RoiCalculator";

const stagger = (i: number) => ({ ["--i" as string]: i }) as CSSProperties;
/** Cycles through 6 colour tones for icon tiles */
export const tone = (i: number) => `tone-${(i % 6) + 1}`;

/* ───────── Inner-page hero ───────── */
export function PageHero(props: {
  crumb: string; kicker: string; title: string; lead: string; image: string; imageAlt: string; highlights?: string[];
  /** show Sachin's photo instead of the illustration */
  photo?: boolean;
}) {
  return (
    <section className="hero hero-inner">
      <HeroBg />
      <div className="container hero-grid">
        <div className="hero-copy">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{props.crumb}</span>
          </nav>
          <span className="badge"><span className="dot" /> {props.kicker}</span>
          <h1>{props.title}</h1>
          <p className="lead">{props.lead}</p>
          <div className="hero-actions">
            <Button href="/contact-us" arrow>Get a free consultation</Button>
            <Button href={SITE.phoneHref} variant="ghost"><Icon name="phone" size={18} /> {SITE.phone}</Button>
          </div>
          {props.highlights && (
            <ul className="hero-chips">
              {props.highlights.map((h) => <li key={h}><span className="chip-tick"><Icon name="check" size={13} strokeWidth={3} /></span>{h}</li>)}
            </ul>
          )}
        </div>
        <div className={`hero-art ${props.photo ? "hero-art-photo" : ""}`}>
          {props.photo ? (
            <Portrait
              priority
              badges={[
                { icon: "award", value: `${SITE.yearsExperience}+ years`, label: "SEO experience" },
                { icon: "globe", value: "400+", label: "websites optimised" },
              ]}
            />
          ) : (
            <Illustration file={props.image} alt={props.imageAlt} className="float-slow" />
          )}
        </div>
      </div>
    </section>
  );
}

/** Animated aurora background shared by all heroes */
export function HeroBg() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <span className="aurora a1" /><span className="aurora a2" /><span className="aurora a3" />
      <span className="grid-lines" />
      <span className="orbit o1" /><span className="orbit o2" />
    </div>
  );
}

/* ───────── Infinite keyword strip (under heroes) ───────── */
export function TrustStrip() {
  const items = SERVICES.map((s) => ({ icon: s.icon, name: s.name.replace(" Services", "").replace(" in Pune", "") }));
  const loop = [...items, ...items];
  return (
    <div className="strip" aria-hidden="true">
      <div className="strip-track">
        {loop.map((it, i) => (
          <span key={i} className="strip-item"><Icon name={it.icon} size={18} />{it.name}<i className="strip-star">✦</i></span>
        ))}
      </div>
    </div>
  );
}

/* ───────── Card grid (grid | bento) ───────── */
export function CardGrid({ items, cols = 3, variant = "grid" }: { items: Item[]; cols?: 2 | 3; variant?: "grid" | "bento" }) {
  if (variant === "bento") {
    const [lead, ...rest] = items;
    return (
      <div className="bento">
        <article className="card bento-lead spot reveal-zoom">
          <span className="bento-glow" aria-hidden="true" />
          <span className="icon-tile lg glass">{lead.icon && <Icon name={lead.icon} size={28} />}</span>
          <h3>{lead.title}</h3>
          <p><RichText text={lead.text} /></p>
          <Link href="/contact-us" className="bento-link">Talk to an expert <Icon name="arrow" size={16} /></Link>
        </article>
        {rest.map((it, i) => (
          <article className="card spot reveal" key={it.title} style={stagger(i + 1)}>
            <span className={`icon-tile ${tone(i + 1)}`}>{it.icon ? <Icon name={it.icon} /> : String(i + 2).padStart(2, "0")}</span>
            <h3>{it.title}</h3>
            <p><RichText text={it.text} /></p>
          </article>
        ))}
      </div>
    );
  }
  return (
    <div className={`grid cols-${cols}`}>
      {items.map((it, i) => (
        <article className="card spot reveal" key={it.title} style={stagger(i)}>
          <span className={`icon-tile ${tone(i)}`}>{it.icon ? <Icon name={it.icon} /> : String(i + 1).padStart(2, "0")}</span>
          <h3>{it.title}</h3>
          <p><RichText text={it.text} /></p>
          {it.points && (
            <ul className="card-points">
              {it.points.map((pt) => <li key={pt}><Icon name="check" size={14} strokeWidth={3} />{pt}</li>)}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

/* ───────── Prose + feature stack ───────── */
export function ProseFeature({ kicker, title, paragraphs, features, image }: { kicker?: string; title: string; paragraphs: string[]; features?: Item[]; image?: string }) {
  if (!features && !image) {
    return (
      <div className="prose reveal">
        {kicker && <span className="kicker">{kicker}</span>}
        <h2>{title}</h2>
        {paragraphs.map((p, i) => <p key={i}><RichText text={p} /></p>)}
      </div>
    );
  }
  return (
    <div className="feature-split">
      <div className="prose reveal-left">
        {kicker && <span className="kicker">{kicker}</span>}
        <h2>{title}</h2>
        {paragraphs.map((p, i) => <p key={i}><RichText text={p} /></p>)}
        <div className="inline-actions">
          <Button href="/contact-us" arrow>Get a free consultation</Button>
          <Button href={whatsappLink()} variant="soft"><Icon name="chat" size={18} /> WhatsApp</Button>
        </div>
      </div>
      <div className="feature-stack reveal-right">
        <span className="stack-glow" aria-hidden="true" />
        {image && <Illustration file={image} alt="" />}
        {features?.map((f, i) => (
          <div className="feature-card spot" key={f.title} style={stagger(i)}>
            <span className={`icon-tile ${tone(i)}`}>{f.icon && <Icon name={f.icon} />}</span>
            <div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
            <span className="feature-num">{String(i + 1).padStart(2, "0")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────── Timeline (alternating on desktop, single line on mobile) ───────── */
export function Steps({ items, stepLabel }: { items: (Item & { points?: string[]; label?: string })[]; stepLabel?: string }) {
  return (
    <ol className="timeline reveal">
      <span className="timeline-line" aria-hidden="true"><span className="timeline-fill" /></span>
      {items.map((it, i) => (
        <li className={`tl-item ${i % 2 ? "right" : "left"}`} key={it.title} style={stagger(i)}>
          <span className="tl-node">{String(i + 1).padStart(2, "0")}</span>
          <div className="tl-card card spot">
            <span className="tl-step">{it.label || (stepLabel ? stepLabel : `Step ${i + 1}`)}</span>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
            {it.points && <ul>{it.points.map((p) => <li key={p}><Icon name="check" size={14} strokeWidth={3} />{p}</li>)}</ul>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ───────── Checklist: tiles (default) or compact list (inside dark panels) ───────── */
export function Checklist({ items, dark }: { items: string[]; dark?: boolean }) {
  if (dark) {
    return (
      <ul className="checks-dark">
        {items.map((t) => <li key={t}><span className="tick"><Icon name="check" size={13} strokeWidth={3} /></span><span><RichText text={t} /></span></li>)}
      </ul>
    );
  }
  return (
    <ul className="tiles">
      {items.map((t, i) => (
        <li key={t} className="tile spot reveal" style={stagger(i)}>
          <span className={`tick-lg ${tone(i)}`}><Icon name="badge" size={20} /></span>
          <span><RichText text={t} /></span>
        </li>
      ))}
    </ul>
  );
}

/* ───────── FAQ (native <details> – accessible, no JS) ───────── */
export function FaqList({ faqs, title = "Frequently asked questions" }: { faqs: Faq[]; title?: string }) {
  return (
    <Section>
      <div className="faq-wrap">
        <div className="faq-side reveal-left">
          <SectionHead kicker="FAQ" title={title} intro="Can't find your answer? Talk to us directly – we're happy to help." />
          <div className="help-card">
            <span className="icon-tile tone-1"><Icon name="chat" /></span>
            <div>
              <b>Still have questions?</b>
              <small>Call or WhatsApp for a quick answer.</small>
            </div>
            <div className="help-actions">
              <Button href={SITE.phoneHref} variant="soft"><Icon name="phone" size={16} /> Call</Button>
              <Button href={whatsappLink()}><Icon name="chat" size={16} /> WhatsApp</Button>
            </div>
          </div>
        </div>
        <div className="faq reveal-right">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary><span className="faq-q">{String(i + 1).padStart(2, "0")}</span>{f.q}<span className="faq-icon" aria-hidden="true" /></summary>
              <p><RichText text={f.a} /></p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ───────── Testimonials: infinite marquee (pauses on hover) ───────── */
export function Testimonials({ alt }: { alt?: boolean }) {
  const loop = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section className={`section ${alt ? "section-alt" : ""}`}>
      <div className="container"><SectionHead kicker="Client stories" title="What our clients say" intro="Real feedback from businesses we've helped grow online." center /></div>
      <div className="marquee" aria-label="Client testimonials">
        <div className="marquee-track">
          {loop.map((t, i) => (
            <figure className="quote spot" key={i} aria-hidden={i >= TESTIMONIALS.length}>
              <span className="quote-mark" aria-hidden="true"><Icon name="chat" size={20} /></span>
              <blockquote>{t.text}</blockquote>
              <figcaption>
                <span className={`avatar ${tone(i)}`} aria-hidden="true">{t.name.split(" ").map((w) => w[0]).join("")}</span>
                <span><b>{t.name}</b><small>{t.role}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Services grid ───────── */
export function ServicesGrid({ services = SERVICES.filter((s) => !s.hideOnHome) }: { services?: Service[] }) {
  return (
    <div className="grid cols-3">
      {services.map((s, i) => (
        <Link href={`/${s.slug}`} className="card card-link spot reveal" key={s.slug} style={stagger(i)}>
          <span className={`icon-tile ${tone(i)}`}><Icon name={s.icon} /></span>
          <h3>{s.name}</h3>
          <p>{s.blurb}</p>
          <span className="card-more">Explore service <Icon name="arrow" size={16} /></span>
          <span className="card-corner" aria-hidden="true"><Icon name="arrow" size={18} /></span>
        </Link>
      ))}
    </div>
  );
}

export function RelatedServices({ slugs }: { slugs: string[] }) {
  const list = slugs.map(getService).filter(Boolean) as Service[];
  return (
    <Section alt>
      <SectionHead kicker="Related services" title="Explore more ways to grow online" />
      <ServicesGrid services={list} />
    </Section>
  );
}

/* ───────── Comparison table ───────── */
export function Comparison({ rows, us = "Sachin Londhe Consultant", them = "Typical agency" }: { rows: { label: string; them: string; us: string }[]; us?: string; them?: string }) {
  return (
    <div className="compare reveal-zoom">
      <div className="compare-row compare-head">
        <span />
        <span>{them}</span>
        <span className="us">{us}</span>
      </div>
      {rows.map((r) => (
        <div className="compare-row" key={r.label}>
          <span className="compare-label">{r.label}</span>
          <span className="them"><Icon name="alert" size={16} /> {r.them}</span>
          <span className="us"><Icon name="check" size={16} strokeWidth={3} /> {r.us}</span>
        </div>
      ))}
    </div>
  );
}

/* ───────── Call-to-action panel ───────── */
export function CtaBand({
  title = "Ready to grow your business online?",
  text = "Get a free consultation and a clear plan to rank higher, get more traffic and win more customers.",
}: { title?: string; text?: string }) {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-card reveal-zoom">
          <span className="cta-orb o-a" aria-hidden="true" /><span className="cta-orb o-b" aria-hidden="true" />
          <div className="cta-copy">
            <span className="badge badge-light"><Icon name="sparkles" size={14} /> Free SEO consultation</span>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-actions">
            <Button href="/contact-us" variant="light" arrow>Get a free consultation</Button>
            <Button href={whatsappLink()} variant="ghost"><Icon name="chat" size={18} /> WhatsApp us</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Profile: text + personal card (facts / contact details) ───────── */
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" /></svg>
);

export function ProfileBlock({ kicker, title, paragraphs, role, facts, showContact }: { kicker?: string; title: string; paragraphs: string[]; role?: string; facts?: { value: string; label: string }[]; showContact?: boolean }) {
  const contacts = [
    { icon: "mail" as const, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: "phone" as const, label: "Phone", value: SITE.phone, href: SITE.phoneHref },
    { icon: "globe" as const, label: "Website", value: SITE.url.replace(/^https?:\/\/(www\.)?/, ""), href: SITE.url },
  ];
  return (
    <div className="profile">
      <div className="prose reveal-left">
        {kicker && <span className="kicker">{kicker}</span>}
        <h2>{title}</h2>
        {paragraphs.map((p, i) => <p key={i}><RichText text={p} /></p>)}
        <div className="inline-actions">
          <Button href="/contact-us" arrow>{showContact ? "Send an enquiry" : "Get a free SEO audit"}</Button>
          <Button href={whatsappLink()} variant="soft"><Icon name="chat" size={18} /> WhatsApp</Button>
        </div>
      </div>
      <aside className="profile-card spot reveal-right">
        <span className="profile-glow" aria-hidden="true" />
        <div className="profile-head">
          <Avatar size={88} className="profile-avatar" />
          <div>
            <b>Sachin Londhe</b>
            <small>{role || "SEO Freelancer in Pune, Maharashtra, India"}</small>
          </div>
        </div>
        {facts && (
          <div className="profile-facts">
            {facts.map((f) => <div key={f.label}><b>{f.value}</b><small>{f.label}</small></div>)}
          </div>
        )}
        {showContact && (
          <ul className="profile-contact">
            {contacts.map((c) => (
              <li key={c.label}>
                <a href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <span className="icon-tile tone-1"><Icon name={c.icon} size={17} /></span>
                  <span><small>{c.label}</small>{c.value}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        <a className="btn btn-linkedin" href={SITE.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon /> Connect on LinkedIn</a>
      </aside>
    </div>
  );
}

/* ───────── Achievements: big numbers + supporting cards ───────── */
export function Achievements({ stats, items, note }: { stats: { value: string; label: string; text: string }[]; items?: Item[]; note?: string }) {
  return (
    <>
      <div className="achieve-stats">
        {stats.map((s, i) => (
          <div className="achieve spot reveal" key={s.label} style={stagger(i)}>
            <b>{s.value}</b>
            <span>{s.label}</span>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
      {items && <div className="achieve-items"><CardGrid items={items} /></div>}
      {note && <p className="achieve-note reveal"><Icon name="alert" size={16} /> {note}</p>}
    </>
  );
}

/* ───────── Areas we serve (location chips) – used on every page ───────── */
export function AreasServed({
  title = "Local SEO across Pune and PCMC",
  intro = "We help businesses rank in local searches across Pune and Pimpri-Chinchwad, including:",
  areas = PUNE_AREAS,
  alt = true,
}: { title?: string; intro?: string; areas?: string[]; alt?: boolean }) {
  return (
    <Section alt={alt}>
      <SectionHead kicker="Areas we serve" title={title} intro={intro} />
      <ul className="areas">
        {areas.map((a, i) => <li key={a} className="reveal" style={stagger(i % 10)}><Icon name="pin" size={15} />{a}</li>)}
      </ul>
    </Section>
  );
}

/* ───────── Block renderer ───────── */
export function BlockRenderer({ block }: { block: Block }) {
  switch (block.type) {
    case "prose":
      return <Section alt={block.alt}><ProseFeature {...block} /></Section>;
    case "cards":
      return (
        <Section alt={block.alt}>
          <SectionHead kicker={block.kicker} title={block.title} intro={block.intro} />
          <CardGrid items={block.items} cols={block.cols} variant={block.variant} />
        </Section>
      );
    case "steps":
      return (
        <Section alt={block.alt}>
          <SectionHead kicker={block.kicker} title={block.title} intro={block.intro} center />
          <Steps items={block.items} stepLabel={block.stepLabel} />
        </Section>
      );
    case "checks":
      return (
        <Section alt={block.alt}>
          <SectionHead kicker={block.kicker} title={block.title} intro={block.intro} />
          <Checklist items={block.items} />
        </Section>
      );
    case "split":
      return (
        <Section alt={block.alt}>
          <div className="split">
            <div className="prose reveal-left">
              {block.kicker && <span className="kicker">{block.kicker}</span>}
              <h2>{block.title}</h2>
              {block.paragraphs.map((p, i) => <p key={i}><RichText text={p} /></p>)}
              <div className="inline-actions"><Button href="/contact-us" arrow>Talk to an expert</Button></div>
            </div>
            <aside className="panel reveal-right">
              <span className="panel-glow" aria-hidden="true" />
              <h3><Icon name="sparkles" size={20} /> {block.panelTitle}</h3>
              <Checklist items={block.panelItems} dark />
            </aside>
          </div>
        </Section>
      );
    case "areas":
      return <AreasServed title={block.title} intro={block.intro} areas={block.areas} alt={block.alt} />;
    case "roi":
      return <Section alt={block.alt}><RoiCalculator /></Section>;
    case "profile":
      return <Section alt={block.alt}><ProfileBlock {...block} /></Section>;
    case "achievements":
      return (
        <Section alt={block.alt}>
          <SectionHead kicker={block.kicker} title={block.title} intro={block.intro} center />
          <Achievements stats={block.stats} items={block.items} note={block.note} />
        </Section>
      );
    case "cta":
      return <CtaBand title={block.title} text={block.text} />;
    case "compare":
      return (
        <Section alt={block.alt}>
          <SectionHead kicker={block.kicker} title={block.title} intro={block.intro} center />
          <Comparison rows={block.rows} them={block.themLabel} us={block.usLabel} />
        </Section>
      );
    case "testimonials":
      return <Testimonials alt={block.alt} />;
  }
}
