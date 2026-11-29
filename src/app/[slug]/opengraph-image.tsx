import { renderOg, OG_SIZE } from "@/lib/og";
import { SERVICES, getService } from "@/data/services";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Sachin Londhe Consultant service";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug)!;
  return renderOg({ kicker: s.kicker, title: s.h1 });
}
