import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { ALL_ROUTES } from "./seo-routes";

export const dynamic = "force-static";

/** /sitemap.xml – generated from the route list, so new service pages are added automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const trailing = process.env.STATIC_EXPORT === "1";
  return ALL_ROUTES.map((r) => ({
    url: `${SITE.url}${r.path === "/" ? "/" : r.path + (trailing ? "/" : "")}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
