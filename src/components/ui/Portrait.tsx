/**
 * Sachin Londhe's photo, in two styles:
 *  - <Portrait />      large framed photo (hero, About page) with animated gradient ring + floating badges
 *  - <Avatar />        round/rounded avatar for profile cards and the founder card
 *
 * Photos live in src/assets so they're bundled and fingerprinted by Next.js (cache-friendly).
 * To change the photo, replace src/assets/sachin-londhe.jpg (portrait, 4:5) and sachin-londhe-avatar.jpg (square).
 */
import Image from "next/image";
import portrait from "@/assets/sachin-londhe.jpg";
import avatar from "@/assets/sachin-londhe-avatar.jpg";
import { Icon, type IconName } from "./Icon";

export const PHOTO_ALT = "Sachin Londhe – SEO Freelancer in Pune";
export const PHOTO_SRC = portrait.src;

type Badge = { icon: IconName; value: string; label: string };

export function Portrait({
  badges = [],
  priority = false,
  className = "",
}: { badges?: Badge[]; priority?: boolean; className?: string }) {
  return (
    <figure className={`portrait ${className}`}>
      <span className="portrait-ring" aria-hidden="true" />
      <span className="portrait-dots" aria-hidden="true" />
      <div className="portrait-frame">
        <Image src={portrait} alt={PHOTO_ALT} placeholder="blur" priority={priority} sizes="(max-width: 1024px) 70vw, 360px" />
      </div>
      {badges.map((b, i) => (
        <span className={`portrait-badge pb-${i + 1}`} key={b.label}>
          <span className={`icon-tile tone-${(i % 6) + 1}`}><Icon name={b.icon} size={18} /></span>
          <span><b>{b.value}</b><small>{b.label}</small></span>
        </span>
      ))}
    </figure>
  );
}

export function Avatar({ size = 88, className = "" }: { size?: number; className?: string }) {
  return (
    <Image
      src={avatar}
      alt={PHOTO_ALT}
      width={size}
      height={size}
      placeholder="blur"
      className={`avatar-photo ${className}`}
    />
  );
}
