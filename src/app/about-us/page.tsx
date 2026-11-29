/**
 * About page — story + founder, stats, mission/vision, values bento,
 * working approach timeline, comparison table, services, testimonials, CTA.
 */
import { JsonLd } from "@/components/seo/JsonLd";
import { Button, Section, SectionHead } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { Illustration } from "@/components/ui/Illustration";
import { Stats } from "@/components/sections/Stats";
import {
  CardGrid, Checklist, Comparison, CtaBand, PageHero, ServicesGrid, Steps, Testimonials,
} from "@/components/sections/blocks";
import { STATS } from "@/data/home";
import { SERVICES } from "@/data/services";
import { SITE, whatsappLink } from "@/data/site";
import { breadcrumbSchema, buildMetadata, businessSchema, webPageSchema } from "@/lib/seo";

const TITLE = "About Us | Sachin Londhe – SEO Consultant in Pune";
const DESC =
  "Meet Sachin Londhe Consultant, an SEO consultancy in Balewadi, Pune delivering ethical, result-driven SEO, website development, content and YouTube optimisation.";

export const metadata = buildMetadata({ title: TITLE, description: DESC, path: "/about-us" });

const VALUES = [
  { icon: "eye" as const, title: "Transparency first", text: "Clear reporting, honest communication and ethical SEO practices that build trust with every client – you always know what we're doing and why." },
  { icon: "target" as const, title: "Results-driven", text: "Measurable growth through higher rankings, quality leads and long-term success – not vanity metrics." },
  { icon: "heart" as const, title: "Client-centric", text: "Strategies tailored to your goals, with ongoing support and personal attention." },
  { icon: "shield" as const, title: "White-hat only", text: "Practices aligned with Google's guidelines – no shortcuts that put your site at risk." },
  { icon: "bulb" as const, title: "Always learning", text: "We keep up with algorithm updates so your strategy stays current." },
];

const APPROACH = [
  { title: "Discover", text: "We learn your business, customers, competitors and goals before recommending anything." },
  { title: "Audit & plan", text: "A clear audit of where you stand and a prioritised plan focused on the biggest wins first." },
  { title: "Execute", text: "Technical fixes, content, on-page optimisation and authority building – done properly." },
  { title: "Report", text: "Monthly reports on rankings, traffic and leads, explained in plain language." },
  { title: "Grow", text: "We refine the strategy every month based on data, so results keep compounding." },
];

const COMPARE = [
  { label: "Who you talk to", them: "Rotating account managers", us: "A direct line to your consultant" },
  { label: "Reporting", them: "Auto-generated PDFs", us: "Plain-language monthly reports" },
  { label: "Methods", them: "Risky shortcuts for quick wins", us: "White-hat SEO aligned with Google" },
  { label: "Focus", them: "Traffic and vanity metrics", us: "Leads, enquiries and sales" },
  { label: "Scope", them: "SEO only – web and content outsourced", us: "SEO, websites and content under one roof" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd graph={[businessSchema(), webPageSchema("/about-us", TITLE, DESC), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About Us", path: "/about-us" }])]} />
      <PageHero
        crumb="About Us" kicker="About us" title="Helping Pune Businesses Get Found, Trusted and Chosen Online"
        lead="We believe every business deserves to be found online. From our base in Balewadi, Pune, we help businesses grow with SEO, websites and content that bring in real customers."
        image="about-consultancy.svg" imageAlt="SEO consultant reviewing growth reports with a client"
        highlights={["Ethical SEO", "Pune-based", `${SITE.yearsExperience}+ years experience`]}
      />

      {/* ───── Story ───── */}
      <Section>
        <div className="split split-media">
          <div className="media story-media reveal-left">
            <Illustration file="seo-services.svg" alt="Search results page showing a business ranking first" />
            <div className="story-badge">
              <span className="icon-tile tone-3"><Icon name="trending" size={20} /></span>
              <span><b>100%</b><small>white-hat techniques</small></span>
            </div>
          </div>
          <div className="prose reveal-right">
            <span className="kicker">Our story</span>
            <h2>A consultancy built on honest, measurable SEO</h2>
            <p>Sachin Londhe Consultant is a full-service SEO consultancy based in Pune. We specialise in result-driven SEO, website development, content writing and YouTube optimisation that help businesses grow their digital presence and achieve long-term success.</p>
            <p>In today&apos;s digital age, visibility is everything. Whether you&apos;re a startup, a local business or an established enterprise, our goal is to create strategies that bring not only traffic and rankings, but quality leads and conversions.</p>
            <p>With {SITE.yearsExperience}+ years of hands-on experience, we&apos;ve helped Pune businesses recover lost traffic, rank in local search, grow YouTube channels and launch websites that generate enquiries.</p>
            <div className="founder">
              <span className="avatar tone-1">SL</span>
              <span><b>Sachin Londhe</b><small>Founder &amp; SEO Consultant</small></span>
              <span className="sig" aria-hidden="true">Sachin</span>
            </div>
          </div>
        </div>
      </Section>

      <div className="container stats-wrap flat"><Stats stats={STATS} /></div>

      {/* ───── Mission & vision ───── */}
      <Section>
        <SectionHead kicker="Purpose" title="Our mission and vision" center />
        <div className="mv-grid">
          <article className="mv-card mv-mission reveal-left">
            <span className="icon-tile lg glass"><Icon name="rocket" size={28} /></span>
            <h3>Our mission</h3>
            <p>To help every business we work with get found by the right customers online – through ethical SEO, fast websites and genuinely useful content that turns visitors into enquiries.</p>
          </article>
          <article className="mv-card mv-vision reveal-right">
            <span className="icon-tile lg tone-1"><Icon name="compass" size={28} /></span>
            <h3>Our vision</h3>
            <p>To be the most trusted SEO partner for businesses in Pune and PCMC – known for transparency, real results and long-term relationships rather than quick fixes.</p>
          </article>
        </div>
      </Section>

      {/* ───── Values ───── */}
      <Section alt>
        <SectionHead kicker="Our values" title="The principles behind every project" intro="These aren't slogans – they shape how we plan, execute and report on every engagement." />
        <CardGrid items={VALUES} variant="bento" />
      </Section>

      {/* ───── Approach ───── */}
      <Section>
        <SectionHead kicker="How we work" title="A simple, proven way of working" intro="Five clear stages – so you always know where your project stands." center />
        <Steps items={APPROACH} />
      </Section>

      {/* ───── Comparison ───── */}
      <Section alt>
        <SectionHead kicker="What sets us apart" title="Why businesses choose us over a typical agency" center />
        <Comparison rows={COMPARE} />
      </Section>

      {/* ───── Promise ───── */}
      <Section>
        <SectionHead kicker="Our promise" title="What you can expect working with us" />
        <Checklist items={[
          "**A direct line to your consultant** – no account-manager runaround.",
          "**White-hat SEO only** – practices aligned with Google's guidelines.",
          "**Plans tied to your goals** – leads, sales or visibility, not vanity metrics.",
          "**Monthly reporting** – rankings, traffic and leads in plain language.",
          "**Local market knowledge** – Pune and PCMC search behaviour and competition.",
          "**One partner for SEO, web and content** – fewer handovers, faster results.",
        ]} />
        <div className="inline-actions">
          <Button href="/contact-us" arrow>Start your project</Button>
          <Button href={whatsappLink()} variant="soft"><Icon name="chat" size={18} /> Chat on WhatsApp</Button>
        </div>
      </Section>

      {/* ───── Services ───── */}
      <Section alt>
        <SectionHead kicker="What we do" title="Services that grow your business" />
        <ServicesGrid services={SERVICES.slice(0, 6)} />
      </Section>

      <Testimonials />
      <CtaBand title="Let's grow your business together" />
    </>
  );
}
