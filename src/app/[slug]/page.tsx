/**
 * Dynamic service landing pages: /seo-services-in-pune, /local-seo-services-in-pune, …
 * All pages are pre-rendered at build time from data/services.ts (SSG).
 */
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { AreasServed, BlockRenderer, CtaBand, FaqList, PageHero, RelatedServices } from "@/components/sections/blocks";
import { SERVICES, getService } from "@/data/services";
import { breadcrumbSchema, buildMetadata, businessSchema, faqSchema, personSchema, serviceSchema, webPageSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false; // unknown slugs → 404

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({ title: s.metaTitle, description: s.metaDescription, path: `/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const path = `/${s.slug}`;
  // keep alternating section backgrounds: areas section gets the opposite of the last block
  const last = s.blocks[s.blocks.length - 1];
  const lastBlockIsAlt = !!last && "alt" in last && !!last.alt;

  return (
    <>
      <JsonLd
        graph={[
          businessSchema(),
          webPageSchema(path, s.metaTitle, s.metaDescription),
          breadcrumbSchema([{ name: "Home", path: "/" }, { name: s.name, path }]),
          serviceSchema({ name: s.h1, serviceType: s.schemaServiceType, path, description: s.metaDescription, areaServed: s.areaServed }),
          faqSchema(s.faqs),
          ...(s.person ? [personSchema(path)] : []),
        ]}
      />
      <PageHero crumb={s.name} kicker={s.kicker} title={s.h1} lead={s.lead} image={s.image} imageAlt={s.imageAlt} highlights={s.highlights} photo={s.heroPhoto} />
      {s.blocks.map((b, i) => <BlockRenderer key={i} block={b} />)}
      {/* Same "Areas we serve – Local SEO across Pune and PCMC" section on every SEO page
          (skipped only where the page already contains it, e.g. Local SEO) */}
      {s.group === "seo" && !s.blocks.some((b) => b.type === "areas") && <AreasServed alt={!lastBlockIsAlt} />}
      <FaqList faqs={s.faqs} />
      <RelatedServices slugs={s.related} />
      <CtaBand />
    </>
  );
}
