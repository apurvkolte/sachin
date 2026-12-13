/**
 * Global business details — single source of truth.
 * Change values here and every page, the footer, schema markup and the sitemap update automatically.
 */
export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.sachinlondhe.com").replace(/\/$/, ""),
  name: "Sachin Londhe Consultant",
  shortName: "Sachin Londhe",
  tagline: "SEO Consultant · Pune",
  description:
    "SEO consultancy in Balewadi, Pune offering SEO, local SEO, SEO audits, YouTube SEO, ecommerce SEO, penalty recovery, website development and content writing.",
  phone: "+91 8856002747",
  phoneHref: "tel:+918856002747",
  whatsapp: "918856002747",
  email: "sachinlondhe2747@gmail.com",
  address: {
    street: "Laxmi Nivas, behind Rabindranath Tagore School Of Excellence, Ram Nagar",
    locality: "Balewadi",
    city: "Pune",
    region: "Maharashtra",
    postalCode: "411045",
    country: "IN",
  },
  /** TODO: confirm with client */
  hours: "Mon – Sat, 10:00 AM – 7:00 PM",
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "19:00" },
  yearsExperience: 7,
  linkedin: "https://www.linkedin.com/in/sachin-londhe24/",
} as const;

export const ADDRESS_LINE = `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}`;

/** Pre-filled WhatsApp link. */
export const whatsappLink = (text = "Hi Sachin, I'd like to discuss SEO for my business.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  "Laxmi Nivas, Ram Nagar, Balewadi, Pune, Maharashtra 411045"
)}&output=embed`;
