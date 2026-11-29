/**
 * Shared Open Graph image (1200×630) used when pages are shared on WhatsApp, LinkedIn, Facebook, X.
 * Generated at build time by next/og – one unique image per page.
 */
import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SITE } from "@/data/site";

export const OG_SIZE = { width: 1200, height: 630 };

// Brand font for OG images (Satori needs .woff/.ttf, not .woff2). Read once at build time.
const fontDir = join(process.cwd(), "src", "fonts");
const FONTS = [
  { name: "Jakarta", data: readFileSync(join(fontDir, "plus-jakarta-sans-latin-400-normal.woff")), weight: 400 as const, style: "normal" as const },
  { name: "Jakarta", data: readFileSync(join(fontDir, "plus-jakarta-sans-latin-800-normal.woff")), weight: 800 as const, style: "normal" as const },
];

export function renderOg({ kicker, title }: { kicker: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: "64px 72px", color: "#fff", fontFamily: "Jakarta",
          background: "radial-gradient(900px 520px at 100% 0%, rgba(109,74,255,0.55), transparent 60%), radial-gradient(700px 400px at 0% 100%, rgba(192,107,255,0.3), transparent 60%), linear-gradient(140deg, #090b1a 0%, #12153a 100%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "linear-gradient(135deg,#5a35f0,#c06bff)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 800 }}>
            SL
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 30, fontWeight: 800 }}>{SITE.shortName}</span>
            <span style={{ fontSize: 20, color: "#aab6d1", letterSpacing: 2, fontWeight: 800 }}>SEO CONSULTANT · PUNE</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span style={{ fontSize: 26, color: "#b9a8ff", fontWeight: 800, letterSpacing: 3, textTransform: "uppercase" }}>{kicker}</span>
          <span style={{ fontSize: title.length > 48 ? 58 : 68, fontWeight: 800, lineHeight: 1.08, maxWidth: 1000 }}>{title}</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24, color: "#cfd8ec" }}>
          <span>{SITE.url.replace(/^https?:\/\//, "")}</span>
          <span style={{ background: "linear-gradient(120deg,#5a35f0,#6d4aff,#c06bff)", color: "#fff", padding: "12px 26px", borderRadius: 12, fontWeight: 800 }}>{SITE.phone}</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: FONTS }
  );
}
