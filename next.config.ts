import type { NextConfig } from "next";

/**
 * Two deployment modes:
 *  - `npm run build`  → normal Next.js server build (Vercel, Node hosting). Security headers enabled.
 *  - `npm run export` → fully static HTML in /out (Hostinger, cPanel, any static host).
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : undefined,
  // Static hosts (Apache) serve /about-us/index.html for /about-us/ — trailing slash keeps URLs clean there.
  trailingSlash: isStaticExport,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    // All artwork is lightweight SVG, so no image optimisation server is required.
    unoptimized: true,
  },
  ...(isStaticExport
    ? {}
    : {
        async headers() {
          return [{ source: "/(.*)", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
