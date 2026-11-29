# Sachin Londhe Consultant: Next.js website

A Next.js 16 (App Router) and TypeScript site for an SEO consultancy in Pune. All 13 pages are pre-rendered at build time.

## Quick start
```bash
npm install
cp .env.example .env.local      # set NEXT_PUBLIC_SITE_URL to the live domain
npm run dev                     # http://localhost:3000
```

## Deploy
| Hosting | Command | Upload |
|---|---|---|
| Vercel / Node server | `npm run build` then `npm start` | the whole project (Vercel builds it automatically) |
| Hostinger / cPanel / any static host | `npm run export` | the contents of `/out` into `public_html` |

## Project structure
```
src/
  app/                    routes (App Router)
    page.tsx              home
    [slug]/page.tsx       all 10 service pages, generated from data/services.ts
    about-us/  contact-us/
    sitemap.ts robots.ts manifest.ts icon.svg
    opengraph-image.tsx   social share images (1200×630), one per page, generated at build time
    globals.css           design system: tokens, components, animations (sections are numbered)
  components/
    layout/               Header (grouped mega menu, mobile drawer), ThemeControls, Footer, Logo, FloatingActions
    sections/             blocks.tsx (Hero, Bento/Card grid, Feature split, Timeline, Tiles,
                          Comparison, FAQ, Testimonials, Keyword strip, CTA…),
                          Stats (animated counters), RoiCalculator, ContactForm
    ui/                   Icon registry, Button / Section / RichText, Effects, Illustration
    seo/JsonLd.tsx
  data/                   all content and business details
    site.ts               phone, email, address, hours, domain
    services.ts           service-page content, built from typed blocks
    home.ts               testimonials, stats, FAQs
  lib/seo.ts              metadata + schema.org builders
  lib/og.tsx              social share image template
public/images/            original SVG illustrations
scripts/generate-illustrations.py   regenerates the illustrations (edit colours or layout there)
```

## Theme system (dark mode + colour picker)
- Visitors can switch **Light / Dark / Auto** and choose from **6 theme colours** (Violet is the default, plus Ocean, Emerald, Sunset, Rose and Aqua). The choice is saved in localStorage and applied before the page paints, so there's no flash of the wrong theme.
- **Palettes:** defined in `globals.css` (section 2, `[data-accent="…"]`). Add a palette there and list it in `src/lib/theme.ts`.
- **Default theme colour:** change `DEFAULT_ACCENT` in `src/lib/theme.ts`.
- **Illustrations:** these are inlined (`components/ui/Illustration.tsx`), so they follow the theme colour automatically.

## Animations (`components/ui/Effects.tsx` + `globals.css` section 15)
- Scroll reveals: add `reveal`, `reveal-left`, `reveal-right` or `reveal-zoom` to any element.
- `spot`: a card glow that follows the mouse.
- Also included: a circular scroll-progress ring with percentage on the back-to-top button, aurora hero backgrounds, a keyword strip, a timeline that draws itself on scroll, floating feature cards, button shine, and an animated CTA gradient.
- Every animation switches off automatically for visitors whose device is set to reduce motion.

## Common edits
- **Phone, email, address, hours:** edit `src/data/site.ts`. The header, footer, schema and contact page all update from it.
- **Page text:** edit `src/data/services.ts` or `src/data/home.ts`. No JSX needed. In content strings, `**bold**` makes bold text and `[text](/url)` makes a link.
- **New service page:** copy an object in `services.ts` and change its `slug`. The page, menu entry, sitemap entry, share image and schema are created automatically.
- **Section types available:** `prose` (add `features` for the animated side cards), `cards` (`variant: "bento"` for the highlight layout), `steps` (shown as a timeline), `checks`, `split`, `areas`, `roi`, `testimonials`. See `data/types.ts`.

## SEO included
- A unique title, meta description, canonical URL, Open Graph and Twitter tags on every page.
- JSON-LD schema: ProfessionalService (address, opening hours, area served), WebSite, WebPage, BreadcrumbList, Service and FAQPage.
- Generated `sitemap.xml`, `robots.txt` and web manifest, with a proper 404 page that is set to noindex.
- One H1 per page, semantic HTML, breadcrumbs, and related-service links between pages.
- Performance: pages are static HTML, the font is self-hosted (no request to Google Fonts and no layout shift), images are SVG, and the animations are CSS-only. JavaScript is used only for the header, counters, calculator and form.
- Accessibility: skip link, keyboard-friendly menus, `prefers-reduced-motion` respected, and content stays visible without JavaScript.

## Before going live
1. Set `NEXT_PUBLIC_SITE_URL` to the real domain.
2. Confirm the working hours in `site.ts`.
3. Add the Search Console verification token in `app/layout.tsx` (the line is commented out) and submit `/sitemap.xml`.
4. Make sure the Google Business Profile uses exactly the same name, address and phone as the site.
5. Publish only testimonials from real clients.

## Contact form
The form sends the enquiry to WhatsApp, or by email, with no backend. To receive it by email automatically, replace `submit()` in `components/sections/ContactForm.tsx` with a `fetch` to Formspree, Web3Forms or a Next.js API route.
