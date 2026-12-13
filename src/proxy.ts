/**
 * Permanent (301) redirects from the old service URLs to the new "-in-pune" format.
 * Keeps Google rankings, backlinks and bookmarks working after the URL change.
 *
 * Next.js 16 runs this file (src/proxy.ts) before every matching request.
 * To add a redirect later, add a line to REDIRECTS – and to the matcher below.
 */
import { NextResponse, type NextRequest } from "next/server";

export const REDIRECTS: Record<string, string> = {
  "/seo-services-pune": "/seo-services-in-pune",
  "/local-seo-services-pune": "/local-seo-services-in-pune",
  "/seo-audit-services-pune": "/seo-audit-services-in-pune",
  "/youtube-seo-services-pune": "/youtube-seo-services-in-pune",
  "/ecommerce-seo-services-pune": "/ecommerce-seo-services-in-pune",
  "/website-penalty-recovery-services-pune": "/website-penalty-recovery-services-in-pune",
  "/website-development-services-pune": "/website-development-services-in-pune",
  "/website-development-services-pcmc": "/website-development-services-in-pcmc",
  "/wordpress-website-development-pune": "/wordpress-website-development-in-pune",
  "/content-writing-services-pune": "/content-writing-services-in-pune",
  "/web-developer-freelancer-in-pune": "/web-development-freelancer-in-pune",
};

export function proxy(request: NextRequest) {
  // Accept the old URLs with or without a trailing slash / .html (from the earlier static site)
  const path = request.nextUrl.pathname.replace(/\/$/, "").replace(/\.html$/, "");
  const target = REDIRECTS[path];
  if (!target) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = target;
  return NextResponse.redirect(url, 301);
}

// Only run for the old URLs – zero overhead on every other page.
export const config = {
  matcher: [
    "/seo-services-pune/:path*", "/seo-services-pune.html",
    "/local-seo-services-pune/:path*", "/local-seo-services-pune.html",
    "/seo-audit-services-pune/:path*", "/seo-audit-services-pune.html",
    "/youtube-seo-services-pune/:path*", "/youtube-seo-services-pune.html",
    "/ecommerce-seo-services-pune/:path*", "/ecommerce-seo-services-pune.html",
    "/website-penalty-recovery-services-pune/:path*", "/website-penalty-recovery-services-pune.html",
    "/website-development-services-pune/:path*", "/website-development-services-pune.html",
    "/website-development-services-pcmc/:path*", "/website-development-services-pcmc.html",
    "/wordpress-website-development-pune/:path*", "/wordpress-website-development-pune.html",
    "/content-writing-services-pune/:path*", "/content-writing-services-pune.html",
    "/web-developer-freelancer-in-pune/:path*",
  ],
};
