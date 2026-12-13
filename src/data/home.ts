/** Home page + shared content (testimonials, values, stats, home FAQs). */
import type { Faq, Item } from "./types";
import { SITE } from "./site";

/** Client-supplied testimonials. Only publish reviews from real clients. */
export const TESTIMONIALS = [
  { name: "Rohan Patil", role: "Business Owner, Pune", text: "Sachin Londhe Consultant transformed our online presence. From SEO to social media, their strategies delivered measurable results and real growth." },
  { name: "Priya Deshmukh", role: "E-commerce Store Owner", text: "Our website was redesigned and optimized by their team. Within three months, our Google rankings improved and leads started increasing consistently." },
  { name: "Vikram Kulkarni", role: "IT Services Provider", text: "We had lost most of our traffic due to a penalty. Their penalty recovery services brought our rankings and traffic back quickly." },
  { name: "Sneha Joshi", role: "Content Creator", text: "Their YouTube SEO services boosted our channel views and subscribers significantly. We are now getting more brand visibility and engagement." },
  { name: "Ankit Sharma", role: "Local Business Owner", text: "What I love is their transparent reporting and ethical approach. An SEO consultancy in Pune you can truly trust." },
];

export const VALUES: Item[] = [
  { icon: "eye", title: "Transparency", text: "Clear reporting, honest communication and ethical SEO practices that build trust with every client." },
  { icon: "target", title: "Results-driven approach", text: "Measurable business growth through smart SEO that delivers higher rankings, quality leads and long-term success." },
  { icon: "heart", title: "Client-centric service", text: "Strategies tailored to your goals, with ongoing support, personal attention and sustainable growth." },
];

/** Only verifiable numbers — avoid inflated claims (ASCI guidelines). */
export const STATS = [
  { value: SITE.yearsExperience, suffix: "+", label: "Years of SEO experience" },
  { value: 10, suffix: "", label: "Specialised services" },
  { value: 100, suffix: "%", label: "White-hat techniques" },
  { value: 1, suffix: "", label: "Dedicated consultant per client" },
];

export const HOME_PROCESS = [
  { title: "Planning and website analysis", text: "A bird's-eye review of architecture, usability, content and links, benchmarked against SEO best practice." },
  { title: "Keyword and phrase research", text: "Using professional tools to find the searches your customers actually make, then shortlisting the best." },
  { title: "Competitor research", text: "Analysing current and emerging competitors to find their weaknesses and the gaps you can win." },
  { title: "On-page optimisation", text: "Optimising content, titles, meta descriptions and structure so each page targets the right intent." },
  { title: "Authority and link building", text: "Earning quality, relevant backlinks and local citations that build trust with Google." },
  { title: "Tracking and reporting", text: "Monthly reports on rankings, traffic and leads, with clear next steps for the month ahead." },
];

export const HOME_FAQS: Faq[] = [
  { q: "What makes your SEO services in Pune different from others?", a: "We focus on result-driven, ethical SEO strategies that improve rankings, boost traffic and generate quality leads – not vanity metrics. You work directly with an experienced consultant and get transparent monthly reporting." },
  { q: "How long does it take to see SEO results?", a: "Most websites see early ranking movement within 2–3 months, with stronger gains in traffic and leads between 4 and 6 months, depending on your site's condition and competition." },
  { q: "Do you offer Local SEO for Pune businesses?", a: "Yes. Our [Local SEO services](/local-seo-services-in-pune) cover Google Business Profile optimisation, citations, reviews and location pages so you show up in Google Maps and \"near me\" searches across Pune and PCMC." },
  { q: "Can you help if my website was penalized by Google?", a: "Yes. Our [penalty recovery service](/website-penalty-recovery-services-in-pune) finds the cause, cleans up toxic links or thin content, fixes technical issues and, for manual actions, submits a reconsideration request." },
  { q: "Do you provide Ecommerce SEO services?", a: "Yes. Our [ecommerce SEO](/ecommerce-seo-services-in-pune) covers category and product pages, technical SEO, product schema and content that turns visitors into orders." },
  { q: "What type of businesses do you work with?", a: "Startups, local businesses, service providers, manufacturers, ecommerce stores, IT companies and content creators – from small local shops to established enterprises." },
];
