/**
 * Content model. Service pages are composed from typed "blocks",
 * so new pages or sections can be added purely through data — no new components needed.
 *
 * Rich text strings support **bold** and [link text](/url) (see components/ui/RichText.tsx).
 */
import type { IconName } from "@/components/ui/Icon";

/** points = optional bullet list shown inside a card */
export type Item = { title: string; text: string; icon?: IconName; points?: string[] };
export type Faq = { q: string; a: string };

export type Block =
  /** Text + a stack of animated feature cards (or an illustration) on the side */
  | { type: "prose"; kicker?: string; title: string; paragraphs: string[]; features?: Item[]; image?: string; alt?: boolean }
  /** variant "bento" = asymmetric grid with a highlighted lead card */
  | { type: "cards"; kicker?: string; title: string; intro?: string; items: Item[]; cols?: 2 | 3; variant?: "grid" | "bento"; alt?: boolean }
  /** stepLabel replaces the "Step 1, Step 2…" label on each timeline card (e.g. "Experience") */
  | { type: "steps"; kicker?: string; title: string; intro?: string; items: (Item & { points?: string[]; label?: string })[]; stepLabel?: string; alt?: boolean }
  | { type: "checks"; kicker?: string; title: string; intro?: string; items: string[]; alt?: boolean }
  | { type: "split"; kicker?: string; title: string; paragraphs: string[]; panelTitle: string; panelItems: string[]; alt?: boolean }
  | { type: "areas"; title: string; intro: string; areas: string[]; alt?: boolean }
  | { type: "roi"; alt?: boolean }
  /** Personal profile: text + profile card with key facts (and optional contact details) */
  | { type: "profile"; kicker?: string; title: string; paragraphs: string[]; role?: string; facts?: { value: string; label: string }[]; showContact?: boolean; alt?: boolean }
  /** Big headline numbers + supporting achievement cards + disclaimer */
  | { type: "achievements"; kicker?: string; title: string; intro?: string; stats: { value: string; label: string; text: string }[]; items?: Item[]; note?: string; alt?: boolean }
  /** Mid-page call-to-action panel */
  | { type: "cta"; title: string; text: string }
  /** Side-by-side comparison table (e.g. freelancer vs agency) */
  | { type: "compare"; kicker?: string; title: string; intro?: string; themLabel: string; usLabel: string; rows: { label: string; them: string; us: string }[]; alt?: boolean }
  | { type: "testimonials"; alt?: boolean };

export type Service = {
  /** URL path segment, e.g. "seo-services-in-pune" → /seo-services-in-pune */
  slug: string;
  /** Menu/footer column: "seo" = SEO Services, "web" = Web & Content */
  group: "seo" | "web";
  /** Label used in menus and cards */
  name: string;
  icon: IconName;
  /** Illustration file in /public/images */
  image: string;
  imageAlt: string;
  blurb: string;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  lead: string;
  /** Short proof points shown under the hero */
  highlights: string[];
  schemaServiceType: string;
  areaServed: string;
  blocks: Block[];
  faqs: Faq[];
  related: string[];
  /** Add Person schema (for pages about Sachin himself) */
  person?: boolean;
  /** Show Sachin's photo in the hero instead of the illustration */
  heroPhoto?: boolean;
  /** Hide from the home-page services grid */
  hideOnHome?: boolean;
};
