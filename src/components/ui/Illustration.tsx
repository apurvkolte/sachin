/**
 * Inlines an SVG from /public/images at build time (server component, zero client JS).
 * Inline SVG lets the artwork follow the theme colour picker and dark mode via CSS variables.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

const cache = new Map<string, string>();

function load(file: string) {
  if (!cache.has(file)) {
    const raw = readFileSync(join(process.cwd(), "public", "images", file), "utf8");
    cache.set(file, raw.replace(/<title>.*?<\/title>/, "")); // alt text is provided via aria-label below
  }
  return cache.get(file)!;
}

export function Illustration({ file, alt, className = "" }: { file: string; alt: string; className?: string }) {
  return <div className={`illustration ${className}`} role="img" aria-label={alt} dangerouslySetInnerHTML={{ __html: load(file) }} />;
}
