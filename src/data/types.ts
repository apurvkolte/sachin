/**
 * Content model. Service pages are composed from typed "blocks",
 * so new pages or sections can be added purely through data — no new components needed.
 *
 * Rich text strings support **bold** and [link text](/url) (see components/ui/RichText.tsx).
 */
import type { IconName } from "@/components/ui/Icon";

export type Item = { title: string; text: string; icon?: IconName };
export type Faq = { q: string; a: string };

export type Block =
  /** Text + a stack of animated feature cards (or an illustration) on the side */
  | { type: "prose"; kicker?: string; title: string; paragraphs: string[]; features?: Item[]; image?: string; alt?: boolean }
  /** variant "bento" = asymmetric grid with a highlighted lead card */
  | { type: "cards"; kicker?: string; title: string; intro?: string; items: Item[]; cols?: 2 | 3; variant?: "grid" | "bento"; alt?: boolean }
  | { type: "steps"; kicker?: string; title: string; intro?: string; items: (Item & { points?: string[] })[]; alt?: boolean }
  | { type: "checks"; kicker?: string; title: string; intro?: string; items: string[]; alt?: boolean }
  | { type: "split"; kicker?: string; title: string; paragraphs: string[]; panelTitle: string; panelItems: string[]; alt?: boolean }
  | { type: "areas"; title: string; intro: string; areas: string[]; alt?: boolean }
  | { type: "roi"; alt?: boolean }
  | { type: "testimonials"; alt?: boolean };

export type Service = {
  slug: string;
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
  /** Hide from the home-page services grid */
  hideOnHome?: boolean;
};
