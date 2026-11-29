/**
 * All service landing pages (rendered by app/[slug]/page.tsx).
 * Each object = one SEO page. URL = /{slug}
 * To add a page: copy an object, change slug + content, add an illustration in /public/images.
 */
import type { Service, Item } from "./types";

export const PUNE_AREAS = [
  "Balewadi", "Baner", "Aundh", "Pashan", "Wakad", "Hinjewadi", "Kothrud", "Shivajinagar", "Viman Nagar", "Kharadi",
  "Hadapsar", "Magarpatta", "Kalyani Nagar", "Koregaon Park", "Camp", "Swargate", "Katraj", "Pimple Saudagar", "Pimpri", "Chinchwad",
];
export const PCMC_AREAS = [
  "Pimpri", "Chinchwad", "Wakad", "Hinjewadi", "Pimple Saudagar", "Pimple Nilakh", "Pimple Gurav", "Ravet", "Akurdi", "Nigdi",
  "Bhosari", "Moshi", "Chikhli", "Tathawade", "Punawale", "Thergaon", "Kalewadi", "Rahatani", "Sangvi", "Chakan",
];

/** Shared "revenue" cards used on several pages */
export const REVENUE_ITEMS: Item[] = [
  { icon: "target", title: "Generate leads", text: "Attract qualified prospects to your website with targeted SEO strategies." },
  { icon: "cart", title: "Increase sales", text: "Drive more conversions with stronger search visibility and a better user experience." },
  { icon: "trending", title: "Higher organic rankings", text: "Rank higher in search results so more customers notice your business." },
  { icon: "rupee", title: "Grow ROI", text: "Maximise returns with SEO that keeps delivering long after the work is done." },
  { icon: "eye", title: "Boost brand visibility", text: "Increase your brand's presence with better rankings and more traffic." },
  { icon: "users", title: "Improve customer engagement", text: "Engage visitors with tailored content and an improved site experience." },
];

export const WHY_US = [
  "**Increased visibility** – a stronger online presence and high-quality traffic.",
  "**Customised strategies** – SEO plans built around your unique business goals.",
  "**Proven results** – clients trust us for steady, long-term growth.",
  "**Local expertise** – we understand Pune's market and help you lead locally.",
  "**Cost-effective solutions** – quality SEO matched to your budget, with strong ROI.",
  "**Dedicated support** – consistent communication and personal attention.",
];

export const SERVICES: Service[] = [
  // ───────────────────────────────────────────── SEO SERVICES
  {
    slug: "seo-services-pune",
    name: "SEO Services in Pune",
    icon: "search",
    image: "seo-services.svg",
    imageAlt: "Illustration of a search results page with rising rankings and organic traffic graph",
    blurb: "Tailored SEO strategies that lift rankings, grow organic traffic and bring in quality leads with strong ROI.",
    metaTitle: "SEO Services in Pune | Sachin Londhe Consultant",
    metaDescription:
      "Result-driven SEO services in Pune to boost Google rankings, grow organic traffic and generate quality leads. Ethical SEO with transparent monthly reporting.",
    kicker: "SEO Services · Pune",
    h1: "SEO Services in Pune That Grow Rankings, Traffic and Leads",
    lead: "Boost rankings, drive organic traffic and generate quality leads with SEO strategies tailored to your goals – designed to deliver measurable results and maximum ROI.",
    highlights: ["White-hat SEO", "Monthly reports", "Lead-focused"],
    schemaServiceType: "Search Engine Optimization",
    areaServed: "Pune",
    blocks: [
      {
        type: "split", kicker: "Our approach", title: "SEO built around your business goals",
        paragraphs: [
          "Ranking for the wrong keywords doesn't grow a business. We start by understanding what you sell, who buys it and how they search – then build an SEO plan that targets the searches most likely to turn into enquiries and sales.",
          "From technical fixes and on-page optimisation to content and link building, every task is prioritised by its likely impact, and every month you see exactly what was done and what it achieved.",
        ],
        panelTitle: "What's included",
        panelItems: [
          "Technical SEO audit and fixes", "Keyword and competitor research", "On-page optimisation of key pages",
          "Content planning and SEO copywriting", "Quality link building and citations",
          "Search Console and Analytics setup", "Monthly ranking, traffic and lead reports",
        ],
      },
      {
        type: "steps", kicker: "Our process", title: "Our process for SEO services", intro: "A clear, repeatable process that keeps your SEO on track.", alt: true,
        items: [
          { title: "Initial planning and web analysis", text: "A bird's-eye view of your site.", points: ["Website architecture and usability review", "SEO benchmarking", "Content and link-structure evaluation"] },
          { title: "Researching keywords and phrases", text: "Finding what your customers search.", points: ["Professional keyword research tools", "Identifying popular, relevant phrases", "Finalising the right target keywords"] },
          { title: "Gathering competitor information", text: "Learning from who ranks today.", points: ["Shortlisting current and potential competitors", "Examining their activities and practices", "Mapping strengths, weaknesses and opportunities"] },
          { title: "Structure and on-page optimisation", text: "Making each page rank-ready.", points: ["Content and keyword optimisation", "Titles, meta descriptions and headings", "Page formatting and internal linking"] },
          { title: "Off-page SEO and link building", text: "Building trust and authority.", points: ["Relevant, high-quality backlinks", "Business listings and citations", "Brand mentions and outreach"] },
          { title: "Tracking and reporting", text: "Measuring what matters.", points: ["Keyword ranking tracking", "Traffic and conversion analysis", "Monthly report with next steps"] },
        ],
      },
      { type: "cards", kicker: "The payoff", title: "How SEO drives revenue growth for your business", items: REVENUE_ITEMS },
      { type: "roi", alt: true },
      { type: "checks", kicker: "Why us", title: "Why choose our SEO services in Pune?", items: WHY_US },
    ],
    faqs: [
      { q: "How long does SEO take to show results?", a: "Early improvements usually appear within 2–3 months. Meaningful growth in traffic and leads typically comes between 4 and 6 months, depending on competition, your site's history and the keywords targeted." },
      { q: "Can you guarantee a #1 ranking on Google?", a: "No honest SEO provider can guarantee a specific ranking, because Google controls its results. What we guarantee is ethical work, a clear plan, consistent execution and transparent reporting on rankings, traffic and leads." },
      { q: "How much do SEO services in Pune cost?", a: "Pricing depends on your website's size, competition in your industry and the scope of work. [Contact us](/contact-us) for a free consultation and we'll recommend a plan that fits your goals and budget." },
      { q: "Do I need to sign a long-term contract?", a: "SEO works best with consistent effort over several months, so we recommend a minimum of 3–6 months. We agree the scope and terms with you upfront." },
      { q: "Will I get reports on the work done?", a: "Yes. You receive a monthly report covering keyword rankings, organic traffic, leads or conversions, work completed and the plan for the next month." },
    ],
    related: ["local-seo-services-pune", "seo-audit-services-pune", "content-writing-services-pune"],
  },

  // ───────────────────────────────────────────── LOCAL SEO
  {
    slug: "local-seo-services-pune",
    name: "Local SEO Services",
    icon: "pin",
    image: "local-seo.svg",
    imageAlt: "Illustration of a city map with business location pins and a Google Business Profile card",
    blurb: "Rank in Google Maps and local results with an optimised Google Business Profile, reviews and local pages.",
    metaTitle: "Local SEO Services in Pune | Google Business Profile Experts",
    metaDescription:
      "Local SEO services in Pune to rank in Google Maps and 'near me' searches. Google Business Profile optimisation, citations, reviews and local landing pages.",
    kicker: "Local SEO · Pune",
    h1: "Local SEO Services in Pune for Your Business",
    lead: "Dominate local searches, boost your visibility on Google Maps and attract nearby customers with an optimised Google Business Profile, reviews and targeted local strategies.",
    highlights: ["Google Maps ranking", "Profile optimisation", "Pune & PCMC"],
    schemaServiceType: "Local SEO",
    areaServed: "Pune",
    blocks: [
      {
        type: "prose", kicker: "The basics", title: "What is Local SEO?",
        paragraphs: [
          "Local search engine optimisation (Local SEO) is the process of increasing your business's visibility in local search results – especially the Google Maps \"local pack\" and \"near me\" searches – with the help of your Google Business Profile, local citations and location-focused website pages.",
          "Regular SEO helps you rank for searches anywhere; Local SEO focuses on customers in a specific area. It puts your products and services in front of nearby customers at the exact moment they are looking – which is why it's one of the highest-converting forms of marketing for clinics, restaurants, shops and service providers.",
        ],
        features: [
          { icon: "pin", title: "Google Maps local pack", text: "Appear in the top 3 map results when nearby customers search." },
          { icon: "phone", title: "More calls and directions", text: "Turn profile views into phone calls, visits and WhatsApp chats." },
          { icon: "star", title: "Trust through reviews", text: "Genuine reviews that win clicks over competitors." },
        ],
      },
      {
        type: "steps", kicker: "Our process", title: "Our Local SEO process", intro: "Three phases that build lasting local visibility.", alt: true,
        items: [
          { title: "Research, audit and preparation", text: "Understanding your business before we optimise it.", points: ["Understanding your brand and what sets it apart", "Mapping the bigger picture and business objectives", "Local SEO audit of your profile, website and listings"] },
          { title: "Proven local SEO practices", text: "Building relevance and trust in your area.", points: ["Regional content, citations and local landing pages", "On-page fixes: URLs, titles, headers, meta and internal links", "Directory submissions, community listings and social engagement"] },
          { title: "The latest local SEO tools", text: "Using the right platforms and software.", points: ["Optimising and posting to your Google Business Profile", "Leveraging Google Maps visibility", "Tools like Whitespark and Moz Local for citations and tracking"] },
        ],
      },
      {
        type: "cards", kicker: "What's included", title: "What our Local SEO service covers", variant: "bento",
        items: [
          { icon: "pin", title: "Google Business Profile optimisation", text: "Categories, services, products, photos, description, hours and regular posts – set up to rank and convert." },
          { icon: "star", title: "Reviews strategy", text: "A simple, guideline-compliant process to earn more genuine Google reviews and respond professionally." },
          { icon: "layers", title: "Citations and NAP consistency", text: "Consistent name, address and phone details across directories like Justdial, Sulekha and IndiaMART." },
          { icon: "file", title: "Location landing pages", text: "Dedicated pages for the Pune areas you serve, written for local intent – not copy-paste duplicates." },
          { icon: "globe", title: "Local link building", text: "Links and mentions from Pune-area websites, associations, news and community sources." },
          { icon: "chart", title: "Local rank tracking", text: "Tracking map-pack rankings across your service area so you can watch visibility grow." },
        ],
      },
      { type: "areas", title: "Local SEO across Pune and PCMC", intro: "We help businesses rank in local searches across Pune and Pimpri-Chinchwad, including:", areas: PUNE_AREAS, alt: true },
    ],
    faqs: [
      { q: "What is a Google Business Profile and why does it matter?", a: "Your Google Business Profile (formerly Google My Business) is the listing that appears in Google Maps and the local pack. It's often the first thing local customers see, so an optimised profile directly drives calls, direction requests and website visits." },
      { q: "How long does Local SEO take?", a: "Profile optimisation can improve visibility within a few weeks. Stronger, more stable map-pack rankings usually build over 2–4 months as citations, reviews and local content add up." },
      { q: "Do I need a physical address to rank locally?", a: "You need a real business address or a defined service area. Service-area businesses can hide their address and list the areas they serve instead." },
      { q: "Can you get fake reviews for my business?", a: "No. Fake reviews break Google's policies and can get your profile suspended. We help you build a simple process to earn genuine reviews from real customers." },
      { q: "Can you do Local SEO for multiple branches?", a: "Yes. Each branch gets its own optimised Business Profile and a dedicated location page on your website." },
    ],
    related: ["seo-services-pune", "seo-audit-services-pune", "website-development-services-pune"],
  },

  // ───────────────────────────────────────────── SEO AUDIT
  {
    slug: "seo-audit-services-pune",
    name: "SEO Audit Services",
    icon: "audit",
    image: "seo-audit.svg",
    imageAlt: "Illustration of an SEO audit report with a magnifying glass, health score and checklist",
    blurb: "A hands-on audit that finds technical issues and content gaps, with a clear, prioritised fix list.",
    metaTitle: "SEO Audit Services in Pune | Manual, Actionable SEO Audits",
    metaDescription:
      "Find out why your website isn't ranking. Manual SEO audit services in Pune covering technical SEO, content gaps and backlinks, with a prioritised fix list.",
    kicker: "SEO Audit · Pune",
    h1: "SEO Audit Services in Pune",
    lead: "Stop settling for auto-generated reports from SEMrush and Ahrefs. You deserve a real, actionable audit, reviewed by an expert – not a software PDF.",
    highlights: ["Manually verified", "Prioritised fixes", "Plain-language report"],
    schemaServiceType: "SEO Audit",
    areaServed: "Pune",
    blocks: [
      {
        type: "split", kicker: "Real audits, real answers", title: "Find out exactly why your website isn't ranking",
        paragraphs: [
          "Our SEO audit identifies technical issues, content gaps and ranking problems, then turns them into a clear, prioritised action plan. Every finding is checked manually and explained in plain language, so you or your developer know exactly what to fix first.",
          "Whether traffic has dropped, a redesign went wrong or you simply aren't showing up on Google, the audit gives you the full picture and the steps to improve visibility and performance.",
        ],
        panelTitle: "What the audit covers",
        panelItems: [
          "Crawlability, indexing and sitemaps", "Site speed and Core Web Vitals", "Mobile usability", "Titles, meta descriptions and headings",
          "Thin, duplicate or cannibalised content", "Internal linking and site structure", "Backlink profile and toxic links", "Schema markup and local signals",
        ],
      },
      {
        type: "cards", kicker: "Strategy", title: "Our SEO audit strategy", alt: true, variant: "bento",
        items: [
          { icon: "search", title: "Comprehensive analysis", text: "In-depth review of every part of your digital presence to identify strengths and areas to improve." },
          { icon: "layers", title: "Integrated audits", text: "SEO insights aligned with your wider digital marketing so recommendations work together." },
          { icon: "gauge", title: "Technical excellence", text: "Thorough evaluation of technical SEO so your site's foundation is solid and search-friendly." },
          { icon: "trending", title: "Adaptive strategies", text: "Recommendations that reflect current industry trends and Google algorithm updates." },
          { icon: "globe", title: "Global auditing", text: "Audits adapted for multilingual and international sites to support wider reach." },
          { icon: "users", title: "Collaborative reviews", text: "We walk your team through the findings so the audit drives action, not just a report." },
        ],
      },
      {
        type: "cards", kicker: "How we audit", title: "Our SEO audit approach", variant: "bento",
        items: [
          { icon: "search", title: "Comprehensive analysis", text: "We go well beyond surface-level checks, looking at technical health, content and authority together – finding strengths, weaknesses and untapped opportunities." },
          { icon: "layers", title: "Integrated marketing review", text: "We consider how organic search fits with your ads, social and content so recommendations support each other." },
          { icon: "gauge", title: "Technical SEO in depth", text: "From site structure to server responses and page speed, we find what's holding your site back." },
          { icon: "trending", title: "Ongoing optimisation", text: "We can stay on to implement fixes and adapt as algorithms and user behaviour evolve." },
          { icon: "users", title: "Works with your team", text: "We work alongside your developers and marketers so fixes ship quickly." },
        ],
      },
      {
        type: "cards", kicker: "Your report", title: "SEO audit metrics and reporting", intro: "What you'll find inside your audit report.", alt: true,
        items: [
          { icon: "users", title: "Traffic and user behaviour", text: "How visitors find and use your site, so decisions are based on real behaviour." },
          { icon: "chart", title: "Keyword performance", text: "Where you rank today, keywords close to page one and where competitors outrank you." },
          { icon: "rupee", title: "Conversion tracking and ROI", text: "Checking that leads and sales are tracked correctly so you can measure what SEO earns." },
          { icon: "file", title: "Customised insights", text: "A report built around your goals with a prioritised fix list – not a generic checklist." },
          { icon: "shield", title: "Brand and reputation", text: "How your brand appears in search, on review platforms and in local listings." },
          { icon: "zap", title: "Quick wins", text: "High-impact, low-effort fixes you can implement in the first week." },
        ],
      },
    ],
    faqs: [
      { q: "How is your audit different from a SEMrush or Ahrefs report?", a: "Tools are a starting point. We use them, but every issue is verified manually, false positives are removed and findings are prioritised by business impact, with clear instructions on how to fix them." },
      { q: "How long does an SEO audit take?", a: "Most audits for small and medium websites are delivered within 5–10 working days. Large or ecommerce sites may take longer." },
      { q: "Will you fix the issues you find?", a: "Yes, if you'd like us to. You can take the audit to your own developer, or we can implement the fixes as part of our [SEO services](/seo-services-pune)." },
      { q: "When should I get an SEO audit?", a: "Before or after a redesign or migration, after a sudden traffic drop, before starting a new SEO campaign, or when your site simply isn't ranking." },
    ],
    related: ["seo-services-pune", "website-penalty-recovery-services-pune", "ecommerce-seo-services-pune"],
  },

  // ───────────────────────────────────────────── YOUTUBE SEO
  {
    slug: "youtube-seo-services-pune",
    name: "YouTube SEO Services",
    icon: "video",
    image: "youtube-seo.svg",
    imageAlt: "Illustration of a video player with growing views, subscriber count and analytics chart",
    blurb: "Titles, descriptions, thumbnails and metadata tuned for more views, watch time and subscribers.",
    metaTitle: "YouTube SEO Services in Pune | Grow Views and Subscribers",
    metaDescription:
      "YouTube SEO services in Pune: optimised titles, descriptions, tags, thumbnails and metadata to rank videos higher and grow views, watch time and subscribers.",
    kicker: "YouTube SEO · Pune",
    h1: "YouTube SEO Services in Pune",
    lead: "Enhance your channel's visibility and engagement. We optimise your videos to rank higher, attract more views and grow your subscriber base.",
    highlights: ["Higher CTR", "More watch time", "Genuine growth"],
    schemaServiceType: "YouTube SEO",
    areaServed: "Pune",
    blocks: [
      {
        type: "prose", kicker: "Video SEO", title: "Rank higher on YouTube and Google",
        paragraphs: [
          "YouTube is one of the world's biggest search engines, and videos often appear in Google results too. We optimise your videos, channel and content strategy so you rank higher, increase visibility and reach your target audience.",
          "We don't just help you upload videos – we optimise them for maximum visibility, clicks and engagement, so every video you publish works harder for your channel.",
        ],
        features: [
          { icon: "search", title: "Found in search", text: "Rank on YouTube search and Google video results." },
          { icon: "eye", title: "More clicks", text: "Titles and thumbnails designed for higher click-through." },
          { icon: "clock", title: "Longer watch time", text: "Chapters and structure that keep viewers watching." },
        ],
      },
      {
        type: "cards", kicker: "Services", title: "Our YouTube SEO services", alt: true, variant: "bento",
        items: [
          { icon: "search", title: "Keyword and topic research", text: "Finding the topics your audience searches on YouTube, so you make videos people already want." },
          { icon: "file", title: "Titles, descriptions and tags", text: "Keyword-rich, engaging titles, descriptions and tags that improve search visibility on YouTube and Google." },
          { icon: "eye", title: "High-CTR thumbnails", text: "Eye-catching, click-worthy thumbnails that grab attention and raise click-through rate." },
          { icon: "clock", title: "Timestamps and metadata", text: "Chapters, timestamps and optimised metadata for better discoverability and viewer experience." },
          { icon: "globe", title: "Captions and subtitles", text: "Optimised captions, SRT files and subtitles in English, Hindi, Marathi and more to widen your reach." },
          { icon: "layers", title: "Channel optimisation", text: "Banner, about section, playlists and end screens organised to keep viewers watching and subscribing." },
        ],
      },
      {
        type: "checks", kicker: "Who we help", title: "Who our YouTube SEO is for",
        items: [
          "**Content creators** growing a personal channel", "**Coaches and educators** publishing courses and tutorials",
          "**Local businesses** showcasing products and services", "**Brands and startups** using video for marketing",
          "**Real estate and builders** sharing project walkthroughs", "**Clinics and professionals** building trust with video",
        ],
      },
    ],
    faqs: [
      { q: "Can you guarantee a certain number of views or subscribers?", a: "No – and anyone who does is likely using fake views, which can get your channel penalised. We focus on genuine growth through better discoverability and click-through rates." },
      { q: "Can you optimise my existing videos?", a: "Yes. Optimising older videos' titles, descriptions, thumbnails and chapters is often one of the fastest ways to lift views on an existing channel." },
      { q: "Do you create the videos?", a: "Our focus is optimisation, strategy, thumbnails and metadata. We can advise on topics and structure so your content is built to rank." },
      { q: "How soon will I see results?", a: "Optimised new videos can start picking up search traffic within weeks. Channel-level growth builds over 2–3 months of consistent publishing and optimisation." },
    ],
    related: ["content-writing-services-pune", "seo-services-pune", "local-seo-services-pune"],
  },

  // ───────────────────────────────────────────── ECOMMERCE SEO
  {
    slug: "ecommerce-seo-services-pune",
    name: "Ecommerce SEO Services",
    icon: "cart",
    image: "ecommerce-seo.svg",
    imageAlt: "Illustration of an online store with product cards, shopping cart and rising sales chart",
    blurb: "Category, product and technical SEO that turns organic search into orders for your online store.",
    metaTitle: "Ecommerce SEO Services in Pune | More Organic Sales",
    metaDescription:
      "Ecommerce SEO services in Pune for WooCommerce, Shopify and custom stores. Category, product and technical SEO that turns organic search into sales.",
    kicker: "Ecommerce SEO · Pune",
    h1: "Ecommerce SEO Services in Pune",
    lead: "Get more sales from your online store. Our ecommerce SEO helps your categories and products rank where your buyers are searching.",
    highlights: ["Category & product SEO", "Product schema", "Faster stores"],
    schemaServiceType: "Ecommerce SEO",
    areaServed: "Pune",
    blocks: [
      {
        type: "prose", kicker: "Why ecommerce SEO", title: "Scale your ecommerce business with organic search",
        paragraphs: [
          "Search engines are one of the biggest sources of traffic for online stores. Paid ads can get you to the top quickly, but their cost keeps rising – and the traffic stops the moment you stop paying.",
          `For lasting growth, your store needs to rank organically. With 5+ years of SEO experience, we help ecommerce businesses earn higher rankings and more traffic, so your store can outshine competitors and grow sales.`,
        ],
        features: [
          { icon: "rupee", title: "Ads stop when the budget stops", text: "Paid traffic disappears the day you pause spending." },
          { icon: "trending", title: "SEO compounds every month", text: "Rankings you earn keep sending buyers without paying per click." },
          { icon: "cart", title: "Higher-intent shoppers", text: "Category and product searches come from people ready to buy." },
        ],
      },
      {
        type: "checks", kicker: "What's included", title: "What we optimise in your store", alt: true,
        items: [
          "**Category pages** targeted at high-intent buying keywords", "**Product pages** with unique, persuasive descriptions",
          "**Product schema** for price, availability and rich results", "**Site structure and filters** that avoid duplicate content",
          "**Page speed and Core Web Vitals** on mobile and desktop", "**Internal linking** between categories, products and blogs",
          "**Image SEO** with compressed images and descriptive alt text", "**Buying-guide content** that captures research-stage searches",
        ],
      },
      {
        type: "cards", kicker: "Why us", title: "Why use our ecommerce SEO services", variant: "bento",
        intro: "A specialist approach for online stores – built around products, categories and revenue.",
        items: [
          { icon: "target", title: "Customised ecommerce SEO", text: "We study your products, competition, market and goals, then build a plan tailored to where your store can grow fastest." },
          { icon: "award", title: "Hands-on experience", text: "We've worked on stores of different sizes, improving visibility, brand recognition, traffic and revenue." },
          { icon: "gauge", title: "Industry-leading tools", text: "From the initial audit to ongoing maintenance, we use professional SEO tools and proven techniques." },
          { icon: "eye", title: "Complete transparency", text: "Open about our process, your store's progress and our pricing – no hidden costs." },
          { icon: "chart", title: "Detailed reporting", text: "Monthly keyword reports show where your store ranks, plus link reports showing every link we've earned." },
          { icon: "chat", title: "Responsive support", text: "Reach us by phone, WhatsApp or email to check on your project or discuss something new." },
        ],
      },
    ],
    faqs: [
      { q: "Which ecommerce platforms do you work with?", a: "WooCommerce (WordPress), Shopify, Magento and custom-built stores, including Next.js and React storefronts." },
      { q: "How long does ecommerce SEO take to show results?", a: "Technical fixes and category optimisation can show improvements within 2–3 months. Significant growth in organic revenue usually builds over 4–8 months." },
      { q: "Do you write product descriptions?", a: "Yes. Unique product and category descriptions are part of our ecommerce SEO, and our [content writing service](/content-writing-services-pune) can handle large catalogues." },
      { q: "Should I use SEO or Google Ads for my store?", a: "Both work well together. Ads bring immediate traffic while SEO builds a long-term, lower-cost source of sales." },
    ],
    related: ["seo-audit-services-pune", "website-development-services-pune", "content-writing-services-pune"],
  },

  // ───────────────────────────────────────────── PENALTY RECOVERY
  {
    slug: "website-penalty-recovery-services-pune",
    name: "Penalty Recovery Services",
    icon: "shield",
    image: "penalty-recovery.svg",
    imageAlt: "Illustration of a shield over a traffic graph recovering after a sharp drop",
    blurb: "Lost traffic to a Google penalty? We find the cause, clean it up and help you recover.",
    metaTitle: "Google Penalty Recovery Services in Pune | Restore Traffic",
    metaDescription:
      "Website penalty recovery services in Pune. We identify manual actions and algorithm hits, clean up toxic links and content, and help restore your rankings.",
    kicker: "Penalty Recovery · Pune",
    h1: "Website Penalty Recovery Services in Pune",
    lead: "Lost traffic overnight? We find out why, fix the root cause and help bring your rankings back – using white-hat methods aligned with Google's guidelines.",
    highlights: ["Root-cause diagnosis", "Toxic link clean-up", "Reconsideration requests"],
    schemaServiceType: "Google Penalty Recovery",
    areaServed: "Pune",
    blocks: [
      {
        type: "steps", kicker: "Recovery plan", title: "Our penalty recovery process", intro: "A step-by-step plan, from diagnosis to long-term protection.",
        items: [
          { title: "Penalty identification and audit", text: "Deep analysis of your website, backlinks and content to find the root cause, including manual actions in Google Search Console." },
          { title: "Backlink profile clean-up", text: "Detecting and removing or disavowing toxic, spammy or unnatural backlinks, then building a clean, authoritative profile." },
          { title: "Content and on-page optimisation", text: "Revamping thin, duplicate or keyword-stuffed content and strengthening E-E-A-T signals." },
          { title: "Technical SEO fixes", text: "Resolving crawl errors, slow speed, mobile issues and indexing problems to meet Google's guidelines." },
          { title: "Reconsideration request", text: "For manual penalties, preparing and submitting a detailed reconsideration request with evidence of fixes." },
          { title: "Ongoing monitoring", text: "Continuous monitoring of rankings and traffic, plus proactive SEO to protect against future penalties." },
        ],
      },
      {
        type: "checks", kicker: "Why us", title: "Why choose our penalty recovery services?", alt: true,
        items: [
          "Track record of penalty recovery across multiple industries", "White-hat SEO practices aligned with Google guidelines",
          "Complete transparency with detailed audit and progress reports", "A dedicated SEO specialist for faster recovery",
          "Focus on long-term growth, not just short-term fixes", "Affordable plans tailored to your business needs",
        ],
      },
      {
        type: "cards", kicker: "Know the difference", title: "Manual action vs algorithmic drop", cols: 2,
        items: [
          { icon: "alert", title: "Manual action", text: "Applied by a Google reviewer for issues like unnatural links or spam. It shows in Search Console under \"Manual actions\" and needs fixes plus a reconsideration request." },
          { icon: "trending", title: "Algorithmic drop", text: "Caused by a core or spam update re-evaluating your site. There's no notification – recovery comes from improving quality and usually shows after a later update." },
        ],
      },
    ],
    faqs: [
      { q: "How long does penalty recovery take?", a: "It depends on the type of penalty. Manual penalties can take 2–3 months after fixes and the reconsideration request. Algorithmic recoveries may take one or two Google updates." },
      { q: "How do I know if my website has been penalised?", a: "Check Google Search Console for a manual action notice. A sharp traffic drop that lines up with a Google update date may point to an algorithmic issue. Our audit confirms the cause." },
      { q: "Can you guarantee my site will recover?", a: "No one can guarantee Google's decisions, but fixing the root cause properly and following Google's guidelines gives your site the best possible chance of a full recovery." },
      { q: "What causes Google penalties?", a: "Common causes include paid or spammy backlinks, thin or copied content, keyword stuffing, hidden text, cloaking, hacked content and low-quality pages published at scale." },
    ],
    related: ["seo-audit-services-pune", "seo-services-pune", "content-writing-services-pune"],
  },

  // ───────────────────────────────────────────── WEB DEV PUNE
  {
    slug: "website-development-services-pune",
    name: "Website Development – Pune",
    icon: "code",
    image: "web-development.svg",
    imageAlt: "Illustration of a responsive website shown on laptop and mobile with a code editor",
    blurb: "Fast, mobile-friendly websites in PHP, HTML, React and WordPress built to generate leads.",
    metaTitle: "Website Development Services in Pune | SEO-Ready Websites",
    metaDescription:
      "Website development services in Pune: PHP, HTML, React, Next.js and WordPress websites, ecommerce stores, API integrations and maintenance – built SEO-ready.",
    kicker: "Website Development · Pune",
    h1: "Website Development Services in Pune",
    lead: "Your search for website development ends here. Everything you need to build, grow and maintain your website – under one roof.",
    highlights: ["SEO-ready builds", "Mobile-first", "Fast loading"],
    schemaServiceType: "Website Development",
    areaServed: "Pune",
    blocks: [
      {
        type: "cards", kicker: "Services", title: "Our website development services", variant: "bento",
        items: [
          { icon: "code", title: "Website development", text: "Premium websites in PHP, HTML, React and Next.js – new builds or upgrades, designed to work as a real sales tool." },
          { icon: "cart", title: "Ecommerce development", text: "B2B, B2C, D2C and C2C stores with WordPress and WooCommerce, plus mobile apps connected to the same backend." },
          { icon: "layers", title: "WordPress migration", text: "Move from any CMS, builder or static site to WordPress – migrated manually, step by step, with no content loss." },
          { icon: "layout", title: "Custom WordPress sites", text: "Tailor-made portals, edtech platforms, CRMs and HRMs of any size and complexity, built for ROI." },
          { icon: "zap", title: "Third-party API integrations", text: "Connect CRMs, marketing automation and booking tools. We've integrated Zoho, SendGrid, HubSpot and Talentpool APIs." },
          { icon: "shield", title: "Support and maintenance", text: "Fully managed updates, backups, security and monitoring so you can focus on growing your business." },
        ],
      },
      {
        type: "checks", kicker: "Built right", title: "Every website we build is", alt: true,
        items: [
          "**SEO-ready from day one** – clean structure, meta tags and schema", "**Mobile responsive** on every screen size",
          "**Fast loading** with optimised images and code", "**Secure** with SSL and hardened configurations",
          "**Built for leads** with clear calls-to-action, forms and WhatsApp", "**Easy to update** so your team can manage content",
        ],
      },
      {
        type: "steps", kicker: "Our process", title: "How we build your website",
        items: [
          { title: "Discovery", text: "Understanding your business, audience, goals and the pages your site needs." },
          { title: "Design", text: "Wireframes and visual design that reflect your brand and guide visitors to enquire." },
          { title: "Development", text: "Clean, fast, responsive code with SEO built in from the start." },
          { title: "Content and SEO setup", text: "Page content, meta tags, schema, sitemap and Search Console setup." },
          { title: "Testing and launch", text: "Cross-device testing, speed checks and a smooth go-live." },
          { title: "Support", text: "Ongoing maintenance, updates and improvements after launch." },
        ],
      },
    ],
    faqs: [
      { q: "How much does a website cost in Pune?", a: "Cost depends on the number of pages, features and whether you need ecommerce or custom functionality. Share your requirements and we'll send a clear, itemised quote." },
      { q: "How long does it take to build a website?", a: "A business website typically takes 2–4 weeks. Ecommerce stores and custom portals usually take 4–10 weeks, depending on scope." },
      { q: "Will my website be SEO-friendly?", a: "Yes. Every site includes SEO basics – clean URLs, meta tags, headings, schema, a sitemap and fast loading – and pairs well with our [SEO services](/seo-services-pune)." },
      { q: "Do you redesign existing websites?", a: "Yes. We redesign and rebuild existing sites, migrating content carefully and setting up redirects so you keep your existing rankings." },
    ],
    related: ["wordpress-website-development-pune", "website-development-services-pcmc", "seo-services-pune"],
  },

  // ───────────────────────────────────────────── WEB DEV PCMC
  {
    slug: "website-development-services-pcmc",
    name: "Website Development – PCMC",
    icon: "building",
    image: "web-development-pcmc.svg",
    imageAlt: "Illustration of a city skyline with a business website in a browser window",
    blurb: "Website design and development for businesses across Pimpri-Chinchwad, Wakad and Hinjewadi.",
    metaTitle: "Website Development Services in PCMC | Pimpri-Chinchwad",
    metaDescription:
      "Website development services in PCMC for businesses in Pimpri, Chinchwad, Wakad, Hinjewadi and Bhosari. SEO-ready business, WordPress and ecommerce websites.",
    kicker: "Website Development · PCMC",
    h1: "Website Development Services in PCMC",
    lead: "Your search for website development in Pimpri-Chinchwad ends here. From nearby Balewadi, we build websites that help PCMC businesses win customers online.",
    highlights: ["Meet in person", "Industrial & IT", "SEO-ready"],
    schemaServiceType: "Website Development",
    areaServed: "Pimpri-Chinchwad",
    hideOnHome: true,
    blocks: [
      {
        type: "prose", kicker: "Local web development", title: "Websites for Pimpri-Chinchwad's growing businesses",
        paragraphs: [
          "PCMC is home to everything from manufacturing units in Bhosari and Chakan to IT firms in Hinjewadi and retail and service businesses across Wakad, Pimple Saudagar and Nigdi. Each needs a website that looks professional, loads fast on mobile and turns visitors into enquiries.",
          "Being just minutes from Wakad and Hinjewadi, we can meet you in person to understand your business – then design, build and launch a site that's SEO-ready from day one, so local customers can find you on Google.",
        ],
        features: [
          { icon: "users", title: "Meet in person", text: "Minutes from Wakad and Hinjewadi – we come to your office." },
          { icon: "smartphone", title: "Mobile-first builds", text: "Fast, responsive sites that work on every phone." },
          { icon: "search", title: "SEO-ready from day one", text: "Built so local customers can find you on Google." },
        ],
      },
      {
        type: "cards", kicker: "Services", title: "Our website development services in PCMC", alt: true,
        items: [
          { icon: "code", title: "Business websites", text: "Professional websites in PHP, HTML, React and Next.js for manufacturers, service providers and startups." },
          { icon: "cart", title: "Ecommerce stores", text: "WordPress and WooCommerce stores for B2B and B2C sellers, with secure payments and easy product management." },
          { icon: "layers", title: "WordPress migration", text: "Move your existing site to WordPress with every page, image and document migrated carefully." },
          { icon: "layout", title: "Custom solutions", text: "Custom portals, CRMs, HRMs and edtech platforms built to fit how your business works." },
          { icon: "zap", title: "API integrations", text: "Connect your website to Zoho, HubSpot, SendGrid, booking systems and other tools your team uses." },
          { icon: "shield", title: "Website maintenance", text: "Managed updates, backups and security so your site stays fast, safe and online." },
        ],
      },
      {
        type: "checks", kicker: "Who we help", title: "Industries we build for in PCMC",
        items: [
          "**Manufacturing and engineering** units in Bhosari, Chakan and MIDC", "**IT and software companies** in Hinjewadi and Wakad",
          "**Real estate developers** and brokers", "**Clinics, hospitals and wellness centres**",
          "**Schools, coaching classes and academies**", "**Retail shops, showrooms and restaurants**",
        ],
      },
      { type: "areas", title: "Website development across PCMC", intro: "We build websites for businesses throughout Pimpri-Chinchwad and nearby areas, including:", areas: PCMC_AREAS, alt: true },
    ],
    faqs: [
      { q: "Can we meet in person in PCMC?", a: "Yes. We're based in Balewadi, close to Wakad and Hinjewadi, and can meet at your office anywhere in Pimpri-Chinchwad." },
      { q: "Do you build websites for manufacturing and industrial businesses?", a: "Yes. We build product-catalogue and enquiry-focused websites for manufacturers and suppliers, optimised so buyers can find your products on Google." },
      { q: "Can you help my PCMC business rank locally?", a: "Yes. Pair your new website with our [Local SEO services](/local-seo-services-pune) to rank in Google Maps across PCMC." },
      { q: "How long will my website take?", a: "A typical business website takes 2–4 weeks from content approval. Ecommerce and custom builds take longer depending on features." },
    ],
    related: ["website-development-services-pune", "wordpress-website-development-pune", "local-seo-services-pune"],
  },

  // ───────────────────────────────────────────── WORDPRESS
  {
    slug: "wordpress-website-development-pune",
    name: "WordPress Website Development",
    icon: "layout",
    image: "wordpress-development.svg",
    imageAlt: "Illustration of a website editor with drag-and-drop blocks, speed score and security badge",
    blurb: "Secure, SEO-ready WordPress sites you can update yourself, built for speed and enquiries.",
    metaTitle: "WordPress Website Development in Pune | Fast and SEO-Ready",
    metaDescription:
      "WordPress website development in Pune. Fast, secure, mobile-responsive and SEO-optimised WordPress sites built for lead generation and easy updates.",
    kicker: "WordPress Development · Pune",
    h1: "WordPress Website Development in Pune",
    lead: "A fast, secure and SEO-optimised WordPress website designed for lead generation, easy navigation, mobile responsiveness and a strong digital presence.",
    highlights: ["Easy to edit", "Speed-optimised", "Secure"],
    schemaServiceType: "WordPress Website Development",
    areaServed: "Pune",
    blocks: [
      {
        type: "split", kicker: "WordPress done right", title: "Why WordPress for your business?",
        paragraphs: [
          "WordPress is flexible, easy to manage and SEO-friendly. With the right setup, you can update pages, publish blogs and add products yourself – no developer needed for everyday changes.",
          "The difference is in how it's built. We avoid bloated themes and unnecessary plugins, so your site stays fast, secure and easy to rank.",
        ],
        panelTitle: "Every WordPress site includes",
        panelItems: [
          "Custom, mobile-responsive design", "Lightweight theme and minimal plugins", "On-page SEO setup with Yoast or Rank Math",
          "Speed optimisation and caching", "Security hardening, SSL and backups", "Contact forms, WhatsApp and call buttons",
          "Analytics and Search Console setup", "Training to manage your content",
        ],
      },
      {
        type: "cards", kicker: "Services", title: "Our WordPress services", alt: true,
        items: [
          { icon: "layout", title: "Business websites", text: "Professional, lead-focused WordPress websites for service businesses, consultants and startups." },
          { icon: "cart", title: "WooCommerce stores", text: "Ecommerce with product catalogues, payment gateways, shipping and order management." },
          { icon: "layers", title: "WordPress migration", text: "Move from any CMS, website builder or static site to WordPress with no content loss." },
          { icon: "code", title: "Custom plugins and portals", text: "Custom functionality, member portals and dashboards built on WordPress." },
          { icon: "gauge", title: "Speed and security fixes", text: "Fixing slow, hacked or broken WordPress sites and getting them back on track." },
          { icon: "shield", title: "Managed maintenance", text: "Core, theme and plugin updates, backups, uptime monitoring and security scans." },
        ],
      },
    ],
    faqs: [
      { q: "Will I be able to update my WordPress website myself?", a: "Yes. We set up an easy editing experience and give you a walkthrough, so you can update text, images, blogs and products on your own." },
      { q: "Is WordPress good for SEO?", a: "Yes. WordPress gives full control over URLs, meta tags, headings and schema. With fast hosting and clean code, it's an excellent platform for SEO." },
      { q: "Do you provide hosting?", a: "We recommend reliable hosting based on your traffic and budget and handle the full setup, or deploy to hosting you already have." },
      { q: "Can you fix my slow or hacked WordPress site?", a: "Yes. We clean malware, fix security gaps, optimise speed and set up backups and monitoring to prevent future issues." },
    ],
    related: ["website-development-services-pune", "seo-services-pune", "content-writing-services-pune"],
  },

  // ───────────────────────────────────────────── CONTENT WRITING
  {
    slug: "content-writing-services-pune",
    name: "Content Writing Services",
    icon: "pen",
    image: "content-writing.svg",
    imageAlt: "Illustration of a blog article being written with a pen, SEO score and keyword tags",
    blurb: "SEO-friendly blogs, web copy and product descriptions that build visibility and authority.",
    metaTitle: "Content Writing Services in Pune | SEO-Friendly Content",
    metaDescription:
      "SEO-friendly content writing services in Pune: original blogs, articles, website copy, product descriptions and ecommerce content that ranks and converts.",
    kicker: "Content Writing · Pune",
    h1: "Content Writing Services in Pune",
    lead: "Original, SEO-friendly content that's sharp, engaging and shareable – written to improve your visibility, build authority and turn readers into customers.",
    highlights: ["100% original", "Keyword-researched", "Human-written"],
    schemaServiceType: "Content Writing",
    areaServed: "Pune",
    blocks: [
      {
        type: "prose", kicker: "Content that ranks", title: "SEO-friendly content writing services in Pune",
        paragraphs: [
          "Our content writing services in Pune deliver content that's search-engine friendly and affordable – original blogs, articles, website content, ecommerce content and much more.",
          "As more businesses move online, the need for quality content keeps growing. Content is still king – and to compete, it has to be genuinely useful, well-researched and written for both readers and search engines.",
          "Companies in fast-growing cities like Pune have been quick to see the potential of online marketing. The right content partner helps you stand out with optimised, high-value content that strengthens your brand and increases your visibility.",
        ],
        features: [
          { icon: "search", title: "Keyword-researched", text: "Every piece targets searches your customers actually make." },
          { icon: "pen", title: "Human-written", text: "Researched, written and edited by people – then fact-checked." },
          { icon: "award", title: "Builds authority", text: "Useful content that earns trust, links and rankings." },
        ],
      },
      {
        type: "cards", kicker: "What we write", title: "Content we write", alt: true,
        items: [
          { icon: "file", title: "Blogs and articles", text: "Keyword-researched posts that answer your customers' questions and attract organic traffic." },
          { icon: "layout", title: "Website copy", text: "Clear, persuasive copy for home, service, about and landing pages that turns visitors into enquiries." },
          { icon: "cart", title: "Product descriptions", text: "Unique, benefit-led product and category descriptions for stores of any size." },
          { icon: "pin", title: "SEO landing pages", text: "Location and service pages written for search intent, with proper headings and internal links." },
          { icon: "video", title: "YouTube scripts and descriptions", text: "Video descriptions, chapters and scripts optimised for YouTube search." },
          { icon: "chat", title: "Social and email content", text: "Social media posts and email newsletters that keep your audience engaged." },
        ],
      },
      {
        type: "checks", kicker: "Our standards", title: "What to expect from our content writing",
        intro: "Before you search for a \"content writing agency near me\", here's what good content writing should include – and what you get with us:",
        items: [
          "**100% original** content, written for your business", "**Keyword research** behind every piece",
          "**Search-intent focus** so content answers real questions", "**Proper SEO structure** – headings, meta tags and internal links",
          "**Fact-checked and proofread** before delivery", "**Revisions included** until it sounds like your brand",
        ],
      },
    ],
    faqs: [
      { q: "Is your content original?", a: "Yes. Every piece is written for your business and checked for plagiarism before delivery." },
      { q: "Do you write in Marathi or Hindi?", a: "We primarily write in English and can arrange Hindi and Marathi content for websites, social media and YouTube on request." },
      { q: "Do you use AI to write content?", a: "Every piece is researched, written and edited by a person. Any tools we use are only for research and checking – the final content is human-written and fact-checked." },
      { q: "How do you price content writing?", a: "Pricing depends on content type, length and research required. We offer per-piece pricing and monthly packages – [contact us](/contact-us) for a quote." },
    ],
    related: ["seo-services-pune", "youtube-seo-services-pune", "ecommerce-seo-services-pune"],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
