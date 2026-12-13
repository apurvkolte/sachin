/**
 * SEO helpers: page metadata + JSON-LD schema builders.
 * Every page calls buildMetadata(); schema is rendered with <JsonLd />.
 */
import type { Metadata } from "next";
import { SITE } from "@/data/site";
import type { Faq } from "@/data/types";
import sachinPhoto from "@/assets/sachin-londhe.jpg";

export const absoluteUrl = (path = "/") => `${SITE.url}${path === "/" ? "" : path}`;

/** Strip our light markdown (**bold**, [text](url)) for meta tags and schema text. */
export const plainText = (s: string) => s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\((.+?)\)/g, "$1");

type MetaInput = { title: string; description: string; path: string; noindex?: boolean; absoluteTitle?: boolean };

export function buildMetadata({ title, description, path, noindex, absoluteTitle = true }: MetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: { type: "website", locale: "en_IN", siteName: SITE.name, title, description, url },
    twitter: { card: "summary_large_image", title, description },
  };
}

// ───────────────────────────── Schema.org builders

const BUSINESS_ID = `${SITE.url}/#business`;

export function businessSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    image: `${SITE.url}/opengraph-image`,
    logo: `${SITE.url}/icon.svg`,
    telephone: SITE.phone,
    email: SITE.email,
    description: SITE.description,
    priceRange: "₹₹",
    sameAs: [SITE.linkedin],
    founder: { "@id": `${SITE.url}/#sachin-londhe` },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: `${SITE.address.locality}, ${SITE.address.city}`,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: SITE.openingHours.days,
      opens: SITE.openingHours.opens,
      closes: SITE.openingHours.closes,
    },
    areaServed: [
      { "@type": "City", name: "Pune" },
      { "@type": "City", name: "Pimpri-Chinchwad" },
    ],
  };
}

/** Sachin Londhe as a person – helps Google connect the name, the business and LinkedIn. */
export function personSchema(path: string) {
  return {
    "@type": "Person",
    "@id": `${SITE.url}/#sachin-londhe`,
    name: "Sachin Londhe",
    jobTitle: "SEO Freelancer",
    image: `${SITE.url}${sachinPhoto.src}`,
    url: absoluteUrl(path),
    email: `mailto:${SITE.email}`,
    telephone: SITE.phone,
    sameAs: [SITE.linkedin],
    worksFor: { "@id": BUSINESS_ID },
    address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: SITE.address.region, addressCountry: SITE.address.country },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Savitribai Phule Pune University" },
      { "@type": "EducationalOrganization", name: "PIIDM, Pune" },
    ],
    knowsAbout: [
      "Search Engine Optimization", "Technical SEO", "On-Page SEO", "Off-Page SEO", "Local SEO", "International SEO",
      "AI SEO", "Answer Engine Optimization", "Generative Engine Optimization", "Google Business Profile", "Google Ads",
    ],
  };
}

export function websiteSchema() {
  return { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, inLanguage: "en-IN", publisher: { "@id": BUSINESS_ID } };
}

export function webPageSchema(path: string, name: string, description: string) {
  const url = absoluteUrl(path);
  return { "@type": "WebPage", "@id": `${url}#webpage`, url, name, description, isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": BUSINESS_ID }, inLanguage: "en-IN" };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function serviceSchema(opts: { name: string; serviceType: string; path: string; description: string; areaServed: string }) {
  return {
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    url: absoluteUrl(opts.path),
    description: opts.description,
    areaServed: { "@type": "City", name: opts.areaServed },
    provider: { "@id": BUSINESS_ID },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: plainText(f.q), acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
  };
}
