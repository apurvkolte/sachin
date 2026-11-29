import { renderOg, OG_SIZE } from "@/lib/og";

export const dynamic = "force-static";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "About Sachin Londhe Consultant";

export default function Image() {
  return renderOg({ kicker: "About us", title: "About Sachin Londhe Consultant" });
}
