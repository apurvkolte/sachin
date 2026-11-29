import Link from "next/link";
import { SITE } from "@/data/site";

/** Text logo with "SL" monogram. Replace with an <Image> once the client supplies a logo file. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`logo ${light ? "logo-light" : ""}`} aria-label={`${SITE.name} – home`}>
      <span className="logo-mark" aria-hidden="true">S<i>L</i></span>
      <span className="logo-text">
        <b>{SITE.shortName}</b>
        <small>{SITE.tagline}</small>
      </span>
    </Link>
  );
}
