import { renderOg, OG_SIZE } from "@/lib/og";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "SEO Consultancy in Pune That Turns Search Into Customers";

export default function Image() {
  return renderOg({ kicker: "SEO Consultancy · Balewadi, Pune", title: "SEO Consultancy in Pune That Turns Search Into Customers" });
}
