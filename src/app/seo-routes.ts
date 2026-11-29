/** Single list of indexable routes, shared by sitemap.ts. Add new top-level pages here. */
import { SERVICES } from "@/data/services";

export const STATIC_ROUTES = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/about-us", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/contact-us", priority: 0.6, changeFrequency: "yearly" as const },
];

export const ALL_ROUTES = [
  ...STATIC_ROUTES,
  ...SERVICES.map((s) => ({ path: `/${s.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
];
