import { renderOg, OG_SIZE } from "@/lib/og";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Contact Sachin Londhe – SEO Consultant in Pune";

export default function Image() {
  return renderOg({ kicker: "Get in touch", title: "Contact Sachin Londhe – SEO Consultant in Pune" });
}
