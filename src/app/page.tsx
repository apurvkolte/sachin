/** Home page */
import Link from "next/link";
import { Button, Section, SectionHead } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { Illustration } from "@/components/ui/Illustration";
import { JsonLd } from "@/components/seo/JsonLd";
import { Stats } from "@/components/sections/Stats";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import {
  CardGrid, Checklist, CtaBand, FaqList, HeroBg, ServicesGrid, Steps, Testimonials, tone,
} from "@/components/sections/blocks";
import { HOME_FAQS, HOME_PROCESS, STATS, VALUES } from "@/data/home";
import { REVENUE_ITEMS, WHY_US, getService } from "@/data/services";
import type { Service } from "@/data/types";
import { SITE } from "@/data/site";
import { buildMetadata, businessSchema, faqSchema, webPageSchema, websiteSchema } from "@/lib/seo";

const TITLE = "SEO Consultant in Pune | Sachin Londhe Consultant";
const DESC =
  "Sachin Londhe Consultant is an SEO consultancy in Balewadi, Pune offering SEO, local SEO, SEO audits, YouTube SEO, WordPress websites and content writing.";

export const metadata = buildMetadata({ title: TITLE, description: DESC, path: "/" });

export default function HomePage() {
  return (
    <>
      <JsonLd graph={[businessSchema(), websiteSchema(), webPageSchema("/", TITLE, DESC), faqSchema(HOME_FAQS)]} />

      {/* ───── Hero ───── */}
      <section className="hero hero-home">
        <HeroBg />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="badge"><span className="dot" /> SEO Consultancy · Balewadi, Pune</span>
            <h1>
              SEO Consultancy in Pune That Turns <span className="text-gradient">Search Into Customers</span>
            </h1>
            <p className="lead">
              A full-service SEO consultancy specialising in SEO, content writing, web development and YouTube channel
              optimisation. We help businesses of every size build a strong online presence, reach more customers and keep growing.
            </p>
            <div className="hero-actions">
              <Button href="/contact-us" arrow>Get a free SEO audit</Button>
              <Button href="#services" variant="ghost">Explore services</Button>
            </div>
            <ul className="hero-chips">
              {["White-hat SEO", "Transparent reporting", `${SITE.yearsExperience}+ years experience`].map((c) => (
                <li key={c}><span className="chip-tick"><Icon name="check" size={13} strokeWidth={3} /></span>{c}</li>
              ))}
            </ul>
          </div>
          <div className="hero-art">
            <Illustration file="hero-seo-growth.svg" alt="Search ranking dashboard showing growing organic traffic, keyword positions and leads" className="float-slow" />
          </div>
        </div>
      </section>

      {/* ───── Stats ───── */}
      <div className="container stats-wrap"><Stats stats={STATS} /></div>

      {/* ───── Services ───── */}
      <Section id="services">
        <SectionHead kicker="What we do" title="SEO and digital services for Pune businesses" intro="Everything you need to get found on Google and YouTube, convert visitors into enquiries and grow steadily – under one roof." center />
        <ServicesGrid />
      </Section>

      {/* ───── Hire a freelancer ───── */}
      <Section>
        <SectionHead kicker="Prefer a freelancer?" title="Work directly with an expert – no agency markup" intro="Hire me as your dedicated SEO freelancer or freelance web developer in Pune and talk to the person doing the work." center />
        <div className="grid cols-2">
          {(["seo-freelancer-in-pune", "web-development-freelancer-in-pune"].map(getService).filter(Boolean) as Service[]).map((s, i) => (
            <Link href={`/${s.slug}`} className="card card-link spot reveal" key={s.slug} style={{ ["--i" as string]: i } as React.CSSProperties}>
              <span className={`icon-tile ${tone(i)}`}><Icon name={s.icon} /></span>
              <h3>{s.name}</h3>
              <p>{s.blurb}</p>
              <span className="card-more">Hire a freelancer <Icon name="arrow" size={16} /></span>
              <span className="card-corner" aria-hidden="true"><Icon name="arrow" size={18} /></span>
            </Link>
          ))}
        </div>
      </Section>

      {/* ───── About ───── */}
      <Section alt>
        <div className="split split-media">
          <div className="media story-media reveal-left">
            <Illustration file="about-consultancy.svg" alt="SEO consultant reviewing growth reports with a client" />
            <div className="story-badge">
              <span className="icon-tile tone-1"><Icon name="award" size={20} /></span>
              <span><b>{SITE.yearsExperience}+ yrs</b><small>hands-on SEO experience</small></span>
            </div>
          </div>
          <div className="prose reveal-right">
            <span className="kicker">About us</span>
            <h2>Every business deserves to be found online</h2>
            <p>Based in Balewadi, Pune, we deliver result-driven SEO, website development, content writing and YouTube optimisation that help businesses grow their digital presence and achieve long-term success.</p>
            <p>Whether you&apos;re a startup, a local shop or an established enterprise, our goal is to build strategies that bring not only traffic and rankings, but quality leads and conversions.</p>
            <div className="mini-values">
              {VALUES.map((v, i) => (
                <div key={v.title} className="mini-value"><span className={`icon-tile ${tone(i)}`}>{v.icon && <Icon name={v.icon} size={20} />}</span><span><b>{v.title}</b><small>{v.text}</small></span></div>
              ))}
            </div>
            <div className="inline-actions"><Button href="/about-us" variant="outline" arrow>Read more about us</Button></div>
          </div>
        </div>
      </Section>

      {/* ───── Process ───── */}
      <Section>
        <SectionHead kicker="Our process" title="How we deliver SEO results" intro="A structured, research-first process so every action is tied to your business goals." center />
        <Steps items={HOME_PROCESS} />
      </Section>

      {/* ───── Revenue ───── */}
      <Section alt>
        <SectionHead kicker="The payoff" title="How SEO drives revenue growth for your business" intro="SEO is a long-term investment that compounds – here's how it pays back." />
        <CardGrid items={REVENUE_ITEMS} variant="bento" />
      </Section>

      {/* ───── ROI calculator ───── */}
      <Section><RoiCalculator /></Section>

      {/* ───── Why us ───── */}
      <Section alt>
        <SectionHead kicker="Why us" title="Why choose our SEO services in Pune?" intro="You get a consultant who treats your business like their own – honest advice, clear priorities and work you can see every month." />
        <Checklist items={WHY_US} />
      </Section>

      <Testimonials />
      <FaqList faqs={HOME_FAQS} />
      <CtaBand />
    </>
  );
}
