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
    slug: "seo-services-in-pune",
    group: "seo",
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
    related: ["local-seo-services-in-pune", "seo-audit-services-in-pune", "content-writing-services-in-pune"],
  },

  // ───────────────────────────────────────────── LOCAL SEO
  {
    slug: "local-seo-services-in-pune",
    group: "seo",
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
    related: ["google-business-profile-services-in-pune", "seo-services-in-pune", "seo-audit-services-in-pune"],
  },

  // ───────────────────────────────────────────── GOOGLE BUSINESS PROFILE
  {
    slug: "google-business-profile-services-in-pune",
    group: "seo",
    name: "Google Business Profile Services",
    icon: "building",
    image: "local-seo.svg",
    imageAlt: "Google Business Profile optimization services in Pune",
    blurb: "Google Maps listing setup, optimization, verification help and suspension assistance for Pune businesses.",
    metaTitle: "Google Business Profile Services in Pune | Sachin Londhe",
    metaDescription:
      "Looking for Google Business Profile services in Pune? Sachin Londhe helps businesses optimize Google Maps listings, improve local visibility and generate enquiries.",
    kicker: "Google Business Profile · Pune",
    h1: "Google Business Profile Expert in Pune – Google Maps Listing Services",
    lead: "Are customers unable to find your business on Google Maps? I help Pune businesses set up, optimize and manage their Google Business Profile to build a stronger local search presence.",
    highlights: ["Google Maps listings", "Verification & suspension help", "Ethical, guideline-compliant"],
    schemaServiceType: "Google Business Profile Optimization",
    areaServed: "Pune",
    hideOnHome: true,
    person: true,
    blocks: [
      // ── About GBP services
      {
        type: "prose", kicker: "About the service", title: "About Google Business Profile Services",
        paragraphs: [
          "Are your customers unable to find your business on Google Maps? Is your business not appearing in local Google search results when potential customers search for your products or services?",
          "I am **Sachin Londhe**, an SEO professional based in Pune, Maharashtra, with 7+ years of experience in digital marketing and search engine optimization. I help businesses improve their local online presence through Google Business Profile optimization, Google Maps listing management and [local SEO](/local-seo-services-in-pune) strategies.",
          "Google Business Profile, formerly known as Google My Business (GMB), is an important platform for businesses that want to connect with customers through Google Search and Google Maps.",
          "Whether you are a local shop owner, service provider, startup, consultant or established business, an accurate and properly optimized Google Business Profile helps customers discover your business, understand your services and contact you.",
        ],
        features: [
          { icon: "pin", title: "Be found on Google Maps", text: "Appear when nearby customers search for your services." },
          { icon: "phone", title: "Get more calls and enquiries", text: "Make it easy for customers to call, visit or message you." },
          { icon: "star", title: "Build trust with reviews", text: "Showcase genuine reviews, photos and accurate details." },
        ],
      },
      // ── For local businesses
      {
        type: "split", kicker: "For local businesses", title: "Google Business Profile Services in Pune for Local Businesses", alt: true,
        paragraphs: [
          "When customers search for a service or business near them, Google often displays local business listings through Google Maps and local search results.",
          "However, simply creating a Google Business Profile does not guarantee better visibility. Your profile needs accurate information, relevant categories, useful descriptions, appropriate business details and regular management.",
          "As a Google Business Profile Expert in Pune, I help businesses improve their Google Maps presence through practical profile optimization and local SEO activities. Whether you want to create a new Google listing or improve an existing one, I can help you identify the right optimization opportunities.",
        ],
        panelTitle: "My services are suitable for",
        panelItems: [
          "Small and medium-sized businesses", "Local shops and retail stores", "Restaurants and cafes",
          "Real estate companies", "Educational institutes", "Doctors and professional consultants",
          "Home service providers", "IT companies and digital agencies", "Manufacturers and service-based businesses",
        ],
      },
      // ── Services
      {
        type: "cards", kicker: "Services", title: "My Google Business Profile and Google Maps Listing Services",
        intro: "From creating a brand-new listing to fixing suspended profiles – everything your Google Business Profile needs.",
        items: [
          { icon: "building", title: "Google Business Profile setup", text: "Want to register your business on Google Maps? I set up an accurate, complete profile to establish your local online presence.",
            points: ["Business name and information setup", "Primary and secondary category selection", "Address and service area configuration", "Contact number and website", "Business hours and special hours", "Business description optimization", "Relevant attributes", "Guidance on Google's verification process"] },
          { icon: "trending", title: "Google Business Profile optimization", text: "Creating a listing is only the start. Proper optimization helps customers understand your business and services.",
            points: ["Business category optimization", "Keyword research for local searches", "Business description improvement", "Products and services information", "Photos and visual content recommendations", "Website and appointment links", "Questions and answers management", "Profile accuracy checks"] },
          { icon: "pin", title: "Google Maps SEO services in Pune", text: "Competitors on Google Maps while you're hard to find? Google Maps SEO improves your local relevance and overall online presence.",
            points: ["Local keyword research", "Local landing page recommendations", "Business information consistency", "Local citation opportunities", "Review management strategies", "Local competitor analysis"] },
          { icon: "layers", title: "Google Business Profile management", text: "Regular management keeps your business information accurate and your listing professional and up to date.",
            points: ["Business information updates", "Service and product updates", "Photo and content updates", "Google Posts planning and publishing", "Review response guidance", "Profile performance monitoring"] },
          { icon: "badge", title: "Verification support", text: "Having difficulty verifying your business on Google? I guide you through the process. Verification approval is controlled by Google, and no third party can guarantee it.",
            points: ["Understanding available verification methods", "Preparing and reviewing business information", "Guidance on video verification", "Identifying common verification issues"] },
          { icon: "shield", title: "Suspended profile assistance", text: "Profile suspended or restricted? I help you understand possible issues and prepare for Google's appeal process. Reinstatement decisions are made by Google and cannot be guaranteed.",
            points: ["Reviewing available suspension information", "Identifying possible guideline issues", "Checking business information consistency", "Reviewing documentation requirements", "Guidance for reinstatement requests"] },
          { icon: "compass", title: "Profile recovery assistance", text: "Lost access to your listing or facing ownership issues? I guide you through Google's official access and ownership procedures.",
            points: ["Business profile access issues", "Ownership request procedures", "Account access troubleshooting", "Duplicate profile identification", "Relevant Google support procedures"] },
          { icon: "star", title: "Google reviews management", text: "Reviews shape how people judge a business. I focus on genuine feedback and ethical practices – never fake or incentivized reviews.",
            points: ["Review generation strategy", "Customer feedback management", "Review response suggestions", "Negative review response guidance", "Review monitoring and policy awareness"] },
          { icon: "audit", title: "Google Business Profile audit", text: "Not sure your profile is properly optimized? An audit finds missing information and optimization opportunities, with clear recommendations.",
            points: ["Profile completeness and categories", "Description, products and services", "Contact details, hours and website link", "Photos, reviews and other content", "Local search visibility", "Competitor profiles"] },
        ],
      },
      // ── Problems
      {
        type: "cards", kicker: "Common problems", title: "Common Google Business Profile Problems I Can Help You With", alt: true,
        intro: "Is your business facing any of these Google Maps or local SEO challenges?",
        items: [
          { icon: "search", title: "My business is not showing on Google Maps", text: "Your listing doesn't appear when customers search for your business or relevant services." },
          { icon: "trending", title: "My business is not ranking on Google Maps", text: "Competitors appear in local results, but your business struggles to gain visibility." },
          { icon: "shield", title: "My Google Business Profile is suspended", text: "You need guidance on understanding the issue and the reinstatement process." },
          { icon: "badge", title: "I am unable to verify my business", text: "You're facing verification difficulties or need help with Google's requirements." },
          { icon: "compass", title: "I have lost access to my profile", text: "You can't manage your listing because of ownership or account-related problems." },
          { icon: "layers", title: "My business has duplicate listings", text: "Multiple listings for the same business are confusing customers." },
          { icon: "phone", title: "My profile is not generating enquiries", text: "Your listing gets views, but customers are not contacting your business." },
          { icon: "target", title: "Competitors rank above my business", text: "Other businesses in your area have better local visibility, and you want to know why." },
          { icon: "alert", title: "My business information is incorrect", text: "Your address, phone number, opening hours or other details on Google Maps need correction." },
        ],
      },
      {
        type: "cta",
        title: "Facing any of these Google Maps problems?",
        text: "Let's understand your business profile, identify the issues and discuss the improvements that can support your local online visibility.",
      },
      // ── Why it matters
      {
        type: "split", kicker: "Why it matters", title: "Why Google Business Profile Optimization Matters",
        paragraphs: [
          "Google Business Profile helps businesses connect with people who are actively searching for nearby products and services.",
          "Google Maps visibility depends on multiple factors, including **relevance, distance and prominence**. Profile optimization is an important part of local SEO, but it does not guarantee a specific ranking position.",
        ],
        panelTitle: "An optimized profile can help",
        panelItems: [
          "Improve your business's local online presence", "Make business information easier to find",
          "Help potential customers discover your services", "Provide directions through Google Maps",
          "Make it easier for customers to contact you", "Showcase customer reviews and business photos",
          "Build customer confidence through accurate information", "Support your overall local SEO strategy",
        ],
      },
      // ── Why choose
      {
        type: "checks", kicker: "Why choose me", title: "Why Choose Sachin Londhe for Google Business Profile Services in Pune?", alt: true,
        intro: "Local SEO is about more than adding keywords to a business description or creating a Google Maps listing. A successful local search strategy requires understanding the business, its target audience, service locations and competition. Here is what I bring to a project:",
        items: [
          "**7+ years of experience** in SEO and digital marketing",
          "**Practical experience** working on more than 400 websites",
          "**Knowledge of technical, on-page and off-page SEO**",
          "**Experience with local SEO** and Google Business Profile optimization",
          "**Understanding of keyword research** and search intent",
          "**Experience with website audits** and competitor analysis",
          "**Ethical, guideline-compliant** SEO practices",
          "**Customized recommendations** based on your business requirements",
        ],
      },
      // ── Industries
      {
        type: "checks", kicker: "Industries", title: "Google Business Profile Services for Different Industries",
        intro: "Each business has different local search requirements. The optimization approach should reflect its services, location and target customers.",
        items: [
          "**Real estate** and property consultants", "**Restaurants** and food businesses",
          "**Educational institutes** and coaching classes", "**Healthcare** and professional services",
          "**Manufacturers** and industrial businesses", "**Retail stores** and showrooms",
          "**IT companies** and software businesses", "**Home improvement** and repair services",
          "**Digital marketing agencies**", "**Local consultants** and freelancers",
        ],
      },
      // ── Areas
      {
        type: "areas", title: "Areas Served in Pune, Maharashtra", alt: true,
        intro: "I provide Google Business Profile and local SEO assistance to businesses in Pune and surrounding areas. Businesses from other areas of Maharashtra can also discuss their requirements.",
        areas: ["Baner", "Balewadi", "Hinjewadi", "Wakad", "Aundh", "Pimple Saudagar", "Kothrud", "Karve Nagar", "Deccan", "Shivajinagar", "Viman Nagar", "Kharadi", "Hadapsar", "Magarpatta", "Kalyani Nagar", "Koregaon Park", "Pimpri-Chinchwad", "Chakan", "Talegaon"],
      },
      // ── Contact
      {
        type: "profile", kicker: "Get in touch", title: "Let's Improve Your Business Visibility on Google Maps", showContact: true,
        role: "Google Business Profile Consultant | SEO Professional",
        paragraphs: [
          "Is your business difficult to find on Google Maps? Do you want to create a new Google Business Profile, optimize an existing listing or resolve profile-related problems?",
          "I am available to discuss your requirements and identify opportunities to improve your local search presence. Let's understand your business goals and work towards a stronger presence on Google Search and Google Maps.",
          "Want to know more about my background? Read about my experience as an [SEO Freelancer in Pune](/seo-freelancer-in-pune) or [learn more about us](/about-us).",
        ],
      },
    ],
    faqs: [
      { q: "What are Google Business Profile services?", a: "Google Business Profile services include business listing setup, profile optimization, Google Maps visibility improvements, verification assistance, profile management, review management and local SEO activities." },
      { q: "What is the difference between Google My Business and Google Business Profile?", a: "Google My Business (GMB) was the former name of Google's business listing platform. It is now called Google Business Profile. Businesses use it to manage how they appear on Google Search and Google Maps." },
      { q: "How can I rank my business on Google Maps in Pune?", a: "Improving Google Maps visibility involves optimizing your business profile, selecting relevant categories, maintaining accurate information, collecting genuine customer reviews and improving your overall local SEO presence. Google also considers relevance, distance and prominence." },
      { q: "How much do Google Business Profile services cost in Pune?", a: "The cost depends on the services required, the condition of your existing business profile, the number of locations and the level of ongoing management. [Contact me](/contact-us) to discuss your requirements and receive a suitable proposal." },
      { q: "Can you help with Google Business Profile suspension?", a: "Yes. I can help review possible profile issues, understand Google's guidelines and provide guidance on preparing an appeal or reinstatement request. However, Google makes the final decision." },
      { q: "Can you create a new Google Business Profile for my business?", a: "Yes. I can assist with business profile setup, category selection, business information, service areas and verification guidance, subject to Google's eligibility requirements." },
      { q: "How long does Google Maps SEO take to show results?", a: "The time required varies depending on competition, business location, profile condition, website authority and other local ranking factors. There is no guaranteed timeline for achieving a particular ranking." },
      { q: "Do you provide Google Business Profile services outside Pune?", a: "Yes. I can discuss Google Business Profile optimization and local SEO requirements for businesses in other cities and locations across India." },
      { q: "Do I need a website for Google Business Profile?", a: "A website is not mandatory for every eligible business to have a Google Business Profile. However, a relevant and well-optimized website can support your overall online presence and [local SEO](/local-seo-services-in-pune) strategy." },
      { q: "How can I contact you for Google Business Profile services in Pune?", a: "You can contact me through email at sachinlondhe2747@gmail.com or phone at +91 8856002747 to discuss your business listing, Google Maps visibility and local SEO requirements." },
    ],
    related: ["local-seo-services-in-pune", "seo-freelancer-in-pune", "seo-services-in-pune"],
  },

  // ───────────────────────────────────────────── SEO AUDIT
  {
    slug: "seo-audit-services-in-pune",
    group: "seo",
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
      { q: "Will you fix the issues you find?", a: "Yes, if you'd like us to. You can take the audit to your own developer, or we can implement the fixes as part of our [SEO services](/seo-services-in-pune)." },
      { q: "When should I get an SEO audit?", a: "Before or after a redesign or migration, after a sudden traffic drop, before starting a new SEO campaign, or when your site simply isn't ranking." },
    ],
    related: ["seo-services-in-pune", "website-penalty-recovery-services-in-pune", "ecommerce-seo-services-in-pune"],
  },

  // ───────────────────────────────────────────── YOUTUBE SEO
  {
    slug: "youtube-seo-services-in-pune",
    group: "seo",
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
    related: ["content-writing-services-in-pune", "seo-services-in-pune", "local-seo-services-in-pune"],
  },

  // ───────────────────────────────────────────── ECOMMERCE SEO
  {
    slug: "ecommerce-seo-services-in-pune",
    group: "seo",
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
          `For lasting growth, your store needs to rank organically. With 7+ years of SEO experience, we help ecommerce businesses earn higher rankings and more traffic, so your store can outshine competitors and grow sales.`,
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
      { q: "Do you write product descriptions?", a: "Yes. Unique product and category descriptions are part of our ecommerce SEO, and our [content writing service](/content-writing-services-in-pune) can handle large catalogues." },
      { q: "Should I use SEO or Google Ads for my store?", a: "Both work well together. Ads bring immediate traffic while SEO builds a long-term, lower-cost source of sales." },
    ],
    related: ["seo-audit-services-in-pune", "website-development-services-in-pune", "content-writing-services-in-pune"],
  },

  // ───────────────────────────────────────────── PENALTY RECOVERY
  {
    slug: "website-penalty-recovery-services-in-pune",
    group: "seo",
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
    related: ["seo-audit-services-in-pune", "seo-services-in-pune", "content-writing-services-in-pune"],
  },

  // ───────────────────────────────────────────── SEO FREELANCER (Sachin's personal page)
  {
    slug: "seo-freelancer-in-pune",
    group: "seo",
    name: "SEO Freelancer in Pune",
    icon: "handshake",
    image: "about-consultancy.svg",
    imageAlt: "Sachin Londhe, SEO freelancer in Pune, presenting a ranking growth plan to a client",
    blurb: "Work directly with Sachin Londhe – 7+ years of SEO experience across 400+ websites.",
    metaTitle: "SEO Freelancer in Pune | Sachin Londhe",
    metaDescription:
      "Sachin Londhe is an SEO Freelancer in Pune helping businesses improve Google rankings, organic traffic and leads. Explore his SEO experience and expertise.",
    kicker: "SEO Freelancer · Pune",
    h1: "Sachin Londhe – SEO Freelancer in Pune & AI SEO Expert",
    lead: "An SEO professional based in Pune with 7+ years of practical experience and 400+ websites optimised – helping businesses improve Google rankings, organic traffic and leads.",
    highlights: ["7+ years experience", "400+ websites", "AI SEO · AEO · GEO"],
    schemaServiceType: "Freelance SEO Services",
    areaServed: "Pune",
    hideOnHome: true,
    person: true,
    blocks: [
      // ── About me
      {
        type: "profile", kicker: "About me", title: "Hi, I'm Sachin Londhe",
        paragraphs: [
          "I am Sachin Londhe, an SEO professional based in Pune, Maharashtra, with **7+ years of practical experience** in helping businesses improve their online visibility through search engine optimization.",
          "My journey in digital marketing started with LinkedIn marketing and lead generation. Over time, I developed my skills in technical SEO, on-page SEO, off-page SEO, content optimization and website performance.",
          "I have worked on SEO for **more than 400 websites** across various industries, handling different challenges related to keyword rankings, website structure, technical errors, organic traffic and lead generation.",
          "I believe SEO is not simply about getting a website to rank on Google. It is about understanding a business, identifying what its potential customers are searching for and improving the website so it can attract relevant visitors.",
        ],
        facts: [
          { value: "7+", label: "Years of SEO experience" },
          { value: "400+", label: "Websites optimised" },
          { value: "1,000+", label: "Keywords in Google's top 10" },
        ],
      },
      // ── Business growth
      {
        type: "prose", kicker: "Business growth", title: "SEO Freelancer in Pune for Business Growth", alt: true,
        paragraphs: [
          "Finding the right SEO professional can make a difference when your business depends on online enquiries and customers. A website needs more than attractive design and good content. It needs to reach the right audience when they search for products or services related to your business.",
          "As an SEO Freelancer in Pune, I work on improving website visibility, identifying ranking opportunities and addressing the issues that may be affecting organic traffic and lead generation.",
          "I work with businesses that want to improve their presence on Google, reach potential customers and build a stronger organic search foundation. My approach is based on understanding the website and its business goals before deciding which SEO activities are required.",
          "Whether you are looking for an individual SEO consultant or comparing SEO Freelancers in Pune, my focus is on practical work, clear analysis and improvements that support your business objectives. If you are searching for freelance SEO experts in Pune to work on your website's technical issues, keyword rankings, local visibility or organic growth, I can help you identify the areas that need attention.",
        ],
        features: [
          { icon: "gauge", title: "Fix technical issues", text: "Find and resolve the problems holding your website back." },
          { icon: "trending", title: "Grow keyword rankings", text: "Target the searches your customers actually make." },
          { icon: "pin", title: "Improve local visibility", text: "Show up on Google Maps and local results in Pune." },
        ],
      },
      // ── Approach
      {
        type: "split", kicker: "My approach", title: "My Approach to Search Engine Optimization",
        paragraphs: [
          "Every website has different requirements. A newly launched business website needs a different SEO approach compared to an established website that has lost rankings or is struggling to generate enquiries.",
          "Before starting any SEO activity, I try to understand the website, its target audience, business objectives and current search performance.",
          "I use data from SEO tools and website analytics to make informed decisions. My focus is on making improvements that are relevant to the business rather than following the same checklist for every website.",
        ],
        panelTitle: "My approach includes",
        panelItems: [
          "Understanding the business, services and target audience",
          "Researching relevant keywords and search intent",
          "Identifying technical issues affecting website performance",
          "Improving website content, page structure and internal linking",
          "Working on relevant backlinks and off-page SEO activities",
          "Monitoring keyword rankings, organic traffic and website performance",
          "Identifying opportunities for further improvement",
        ],
      },
      // ── Challenges
      {
        type: "cards", kicker: "Sound familiar?", title: "Common SEO Challenges Businesses Face Today", alt: true,
        intro: "Is your website not ranking on Google? Getting visitors but not enough leads? Have your rankings suddenly dropped? I help identify the SEO issues behind these problems and work on practical solutions based on your website's requirements.",
        items: [
          { icon: "search", title: "Our website is not ranking on Google", text: "Important website pages are not appearing in search results for relevant keywords." },
          { icon: "trending", title: "Our website is not getting organic traffic", text: "Website traffic is low, and potential customers are not finding the business through Google." },
          { icon: "users", title: "We get traffic but no leads", text: "Visitors come to the website, but very few contact the business, request quotations or submit enquiries." },
          { icon: "layers", title: "Traffic never recovered after a redesign", text: "Rankings dropped after a redesign or migration because of changes to URLs, content, redirects or structure." },
          { icon: "pin", title: "Customers can't find us in local search", text: "The business is not appearing prominently on Google Maps or in location-based search results." },
          { icon: "target", title: "Competitors keep outranking us", text: "Businesses offering similar products or services consistently appear above you in Google." },
          { icon: "rupee", title: "Google Ads spend with poor returns", text: "Advertising costs are high, but campaigns are not generating enough relevant enquiries or quality leads." },
          { icon: "file", title: "We publish blogs, yet nobody finds them", text: "Website content is not attracting organic visitors or ranking for relevant keywords." },
          { icon: "alert", title: "Rankings and traffic suddenly dropped", text: "Organic performance has declined, and the reason behind the drop is unclear." },
          { icon: "gauge", title: "Our website has technical SEO issues", text: "Indexing, page speed, broken links, redirects, mobile usability or structure problems are hurting performance." },
          { icon: "eye", title: "Visitors leave without exploring", text: "Users land on pages but leave without exploring other sections or taking action." },
          { icon: "shield", title: "Google Business Profile problems", text: "Issues with profile setup, verification, suspension, recovery or visibility in local search." },
        ],
      },
      {
        type: "cta",
        title: "Facing any of these SEO challenges? I am here to help.",
        text: "If your website is not ranking, not getting enough organic traffic or generating fewer leads than expected, I can help you find the issues and improve your search visibility, traffic and leads.",
      },
      // ── Expertise
      {
        type: "cards", kicker: "Expertise", title: "SEO Services and Areas of Expertise", cols: 2,
        items: [
          { icon: "gauge", title: "Technical SEO", text: "Identifying and resolving issues that affect how search engines crawl, index and understand a website – audits, indexing, crawlability, broken links, redirects, XML sitemaps, robots.txt, schema markup, site speed and Core Web Vitals." },
          { icon: "file", title: "On-page SEO", text: "Making pages more relevant to the searches a business wants to appear for – keyword research, title tags, meta descriptions, heading structure, content optimization, image alt text, internal linking and URL structure." },
          { icon: "globe", title: "Off-page SEO", text: "Improving authority and visibility through backlink building, guest posting, PR submissions and finding suitable link opportunities – focusing on relevance and quality, not just the number of links." },
          { icon: "pin", title: "Local SEO", text: "Google Business Profile optimization, local keyword research, consistent business information, local citations and review strategies that support visibility on Google Search and Maps. [Local SEO services](/local-seo-services-in-pune)." },
          { icon: "globe", title: "International SEO", text: "Helping websites reach audiences in different countries – country-specific search behaviour, keyword targeting, website structure and other international visibility factors." },
          { icon: "sparkles", title: "AI SEO, AEO and GEO", text: "As more people search with AI-powered platforms, I focus on Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) – well-structured, useful content that search engines and AI tools can clearly understand." },
          { icon: "pen", title: "SEO content optimization", text: "Improving existing content, finding content gaps, researching search intent and making pages more useful and relevant to the user's question." },
          { icon: "layers", title: "Website migration and rebranding SEO", text: "URL mapping, redirects, content checks, technical reviews and performance monitoring to minimise ranking and traffic losses during a migration or brand change." },
          { icon: "building", title: "Google Business Profile management", text: "Profile setup, verification support, optimization, troubleshooting suspension issues and recovery guidance to increase local search and Google Maps visibility. [Google Business Profile services](/google-business-profile-services-in-pune)." },
          { icon: "target", title: "Google Ads and PPC", text: "Practical experience in paid search – keyword targeting, campaign structure, ad relevance and connecting advertising with business goals." },
        ],
      },
      // ── Experience
      {
        type: "steps", kicker: "Experience", title: "Professional Experience & SEO Projects", alt: true, stepLabel: "Experience",
        intro: "Hands-on SEO work across agencies, in-house teams and multi-website projects.",
        items: [
          { label: "Current", title: "Dexcel Digital Hub Pvt. Ltd. – SEO & Digital Marketing", text: "Working on SEO and digital marketing activities, including website optimization, keyword analysis and identifying opportunities to improve organic visibility and online performance." },
          { title: "Web Link Services Pvt. Ltd. – Multi-Website SEO Management", text: "Handled multiple SEO projects involving technical, on-page and off-page SEO, keyword research, website audits, content optimization, competitor analysis and backlink building." },
          { title: "Dimakh Consultants Pvt. Ltd. – Technical, On-Page & Off-Page SEO", text: "Worked on website audits, keyword research, technical SEO fixes, content optimization, internal linking and website structure improvements to strengthen search visibility and rankings." },
          { title: "Grafx Creative Hub LLP – LinkedIn Marketing & Lead Generation", text: "Worked on LinkedIn lead generation, Sales Navigator, profile optimization, basic website SEO audits, Canva creatives and CMS activities to support digital marketing campaigns." },
          { title: "Fortune Business Insights – Backlink Building & Content Optimization", text: "Worked on backlink submissions and content optimization suggestions to support off-page SEO activities and improve website search visibility." },
        ],
      },
      // ── Achievements
      {
        type: "achievements", kicker: "Results", title: "SEO Achievements and Project Experience",
        intro: "Working on many different websites has meant handling a wide variety of SEO challenges. Some of the key results and experiences from my work:",
        stats: [
          { value: "1,000+", label: "Keywords in Google's top 10", text: "Top 10 rankings for more than 1,000 keywords across different projects." },
          { value: "150%", label: "Organic traffic growth", text: "Up to 150% growth for websites in manufacturing, education and services." },
          { value: "400+", label: "Websites", text: "Practical SEO experience across websites from many industries." },
          { value: "3 months", label: "To improved rankings", text: "Targeted pages achieved improved rankings within three months on selected projects." },
        ],
        items: [
          { icon: "layers", title: "Website rebranding and migration", text: "Website transformation projects involving changes in brand identity and structure, focused on protecting existing organic visibility." },
          { icon: "bulb", title: "SEO problem solving", text: "Websites affected by ranking drops, technical issues, indexing problems and lead-generation challenges." },
          { icon: "globe", title: "International SEO projects", text: "SEO for websites targeting audiences in different countries." },
        ],
        note: "These figures represent results and experience across projects. Actual SEO outcomes depend on the website, competition, industry and implementation.",
      },
      // ── Complex challenges
      {
        type: "prose", kicker: "Problem solving", title: "Working on Complex SEO Challenges", alt: true,
        paragraphs: [
          "Not every SEO project follows a straightforward process. Some websites have problems that require more than routine keyword optimization or backlink building.",
          "I have worked on projects involving brand-name conflicts, website rebranding, technical SEO issues and restrictions arising from court-related matters. In such situations, it is important to understand the limitations of the project and plan SEO activities accordingly.",
          "I have also worked on websites affected by hacking-related issues that required SEO attention – examining the problems and identifying their impact on search visibility.",
          "These experiences have helped me approach SEO projects with patience and a problem-solving mindset. Instead of applying the same strategy everywhere, I try to understand the actual issue before deciding what needs to be done.",
        ],
        features: [
          { icon: "building", title: "Brand conflicts and rebranding", text: "Protecting visibility through name and identity changes." },
          { icon: "shield", title: "Hacked website recovery", text: "Finding and fixing the impact on search visibility." },
          { icon: "compass", title: "Projects with restrictions", text: "Planning SEO around legal and project limitations." },
        ],
      },
      // ── Tools
      {
        type: "checks", kicker: "Toolkit", title: "Tools I Work With",
        intro: "I use different tools to research keywords, audit websites, monitor performance and identify SEO opportunities.",
        items: [
          "**Google Search Console** – search performance, indexing and website visibility analysis",
          "**Google Analytics 4** – website traffic and user behaviour analysis",
          "**SEMrush** – keyword research, competitor analysis and SEO audits",
          "**Ahrefs** – backlink analysis, keyword research and competitor research",
          "**Google Keyword Planner** – keyword ideas and search demand research",
          "**Screaming Frog SEO Spider** – technical website crawling and SEO audits",
          "**Canva** – social media creatives and basic visual content",
        ],
      },
      // ── Education
      {
        type: "cards", kicker: "Education", title: "Education and SEO Training", cols: 2, alt: true,
        intro: "My education and professional training provided a foundation, while working on real websites and SEO projects helped me develop practical knowledge of search engine optimization.",
        items: [
          { icon: "award", title: "Bachelor of Commerce (B.Com)", text: "Savitribai Phule Pune University (SPPU), Maharashtra." },
          { icon: "bulb", title: "Digital Marketing and SEO Training", text: "PIIDM, Pune." },
        ],
      },
      // ── Why work with me
      {
        type: "checks", kicker: "Why me", title: "Why Work With Me?",
        intro: "A good SEO professional should understand more than keywords and rankings – it's important to understand the business behind the website and how organic search can support its growth. When working on a project, I focus on:",
        items: [
          "**Understanding business goals** before planning SEO activities",
          "**Finding keywords** that match the services and target audience",
          "**Identifying technical problems** that affect search performance",
          "**Improving existing content** instead of creating unnecessary pages",
          "**Building relevant backlinks** through suitable off-page activities",
          "**Tracking performance** and identifying areas that need attention",
          "**Following ethical, white-hat SEO** practices",
          "**Approaching each project on its real needs** – small business, growing company or established site",
        ],
      },
      // ── Contact
      {
        type: "profile", kicker: "Get in touch", title: "Let's Discuss Your SEO Requirements", alt: true, showContact: true,
        paragraphs: [
          "If your website is struggling with keyword rankings, organic traffic or search visibility, the first step is to understand what is affecting its performance.",
          "I am available to discuss SEO requirements, website improvements and opportunities for organic growth. Let's connect and discuss how I can help improve your website's search visibility.",
        ],
      },
    ],
    faqs: [
      { q: "Who is Sachin Londhe?", a: "Sachin Londhe is an SEO professional based in Pune, Maharashtra. His areas of experience include technical SEO, on-page SEO, off-page SEO, local SEO, international SEO, AI SEO and website optimization." },
      { q: "What SEO services do you specialize in?", a: "I specialize in technical SEO, on-page SEO, off-page SEO, local SEO, international SEO, keyword research, website audits, content optimization and SEO strategy." },
      { q: "Do you work as a freelance SEO expert in Pune?", a: "Yes. I work on SEO projects and help businesses improve their organic search visibility, website performance and keyword rankings. My work is focused on understanding each website's requirements and planning suitable SEO activities." },
      { q: "What is your experience in SEO?", a: "I have worked on SEO for more than 400 websites across different industries. My 7+ years of practical experience includes technical audits, keyword research, on-page and off-page optimization, content improvements and resolving website SEO issues." },
      { q: "Do you work on international SEO projects?", a: "Yes. I have experience with international SEO requirements and website optimization for businesses targeting audiences in different countries." },
    ],
    related: ["seo-services-in-pune", "local-seo-services-in-pune", "seo-audit-services-in-pune"],
  },

  // ───────────────────────────────────────────── WEB DEV PUNE
  {
    slug: "website-development-services-in-pune",
    group: "web",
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
      { q: "Will my website be SEO-friendly?", a: "Yes. Every site includes SEO basics – clean URLs, meta tags, headings, schema, a sitemap and fast loading – and pairs well with our [SEO services](/seo-services-in-pune)." },
      { q: "Do you redesign existing websites?", a: "Yes. We redesign and rebuild existing sites, migrating content carefully and setting up redirects so you keep your existing rankings." },
    ],
    related: ["wordpress-website-development-in-pune", "website-development-services-in-pcmc", "seo-services-in-pune"],
  },

  // ───────────────────────────────────────────── WEB DEV PCMC
  {
    slug: "website-development-services-in-pcmc",
    group: "web",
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
      { q: "Can you help my PCMC business rank locally?", a: "Yes. Pair your new website with our [Local SEO services](/local-seo-services-in-pune) to rank in Google Maps across PCMC." },
      { q: "How long will my website take?", a: "A typical business website takes 2–4 weeks from content approval. Ecommerce and custom builds take longer depending on features." },
    ],
    related: ["website-development-services-in-pune", "wordpress-website-development-in-pune", "local-seo-services-in-pune"],
  },

  // ───────────────────────────────────────────── WORDPRESS
  {
    slug: "wordpress-website-development-in-pune",
    group: "web",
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
    related: ["website-development-services-in-pune", "seo-services-in-pune", "content-writing-services-in-pune"],
  },

  // ───────────────────────────────────────────── WEB DEVELOPMENT FREELANCER
  {
    slug: "web-development-freelancer-in-pune",
    group: "web",
    name: "Web Development Freelancer in Pune",
    icon: "rocket",
    image: "web-development.svg",
    imageAlt: "Web Development Freelancer in Pune – Sachin Londhe",
    blurb: "Professional, responsive and SEO-friendly websites – work directly with a freelance web developer in Pune.",
    metaTitle: "Web Development Freelancer in Pune | Sachin Londhe",
    metaDescription:
      "Looking for a web development freelancer in Pune? Sachin Londhe builds professional business websites, WordPress sites and SEO-friendly websites. Get a quote.",
    kicker: "Web Development Freelancer · Pune",
    h1: "Web Development Freelancer in Pune – Professional Website Development Services",
    lead: "Modern, responsive and SEO-friendly websites for businesses, startups, professionals and entrepreneurs – built by a freelance web developer you work with directly.",
    highlights: ["In the digital industry since 2019", "SEO-friendly builds", "Direct communication"],
    schemaServiceType: "Freelance Web Development",
    areaServed: "Pune",
    hideOnHome: true,
    person: true,
    blocks: [
      // ── About
      {
        type: "prose", kicker: "About the service", title: "About Web Development Services in Pune",
        paragraphs: [
          "Are you looking for a reliable web development freelancer in Pune to create a professional website for your business?",
          "I'm **Sachin Londhe**, a freelance web developer helping businesses, startups, professionals and entrepreneurs establish their online presence through modern, responsive and SEO-friendly websites.",
          "I have been working in the digital industry **since 2019**, with experience in website development, SEO and content writing. My focus is on building websites that not only look professional but also provide a smooth user experience and help businesses reach potential customers.",
          "Whether you need a business website, portfolio website, landing page or ecommerce website, I can help you build a website according to your business requirements – a professional website that represents your business online and helps you connect with more customers.",
        ],
        features: [
          { icon: "layout", title: "Professional design", text: "A website that builds trust and represents your brand." },
          { icon: "smartphone", title: "Responsive on every device", text: "Smooth on desktops, tablets and smartphones." },
          { icon: "search", title: "SEO-friendly from day one", text: "Clean structure, URLs, headings and metadata." },
        ],
      },
      // ── Overview
      {
        type: "split", kicker: "Website solutions", title: "Professional Website Development Services in Pune", alt: true,
        paragraphs: [
          "Every business needs a strong online presence. A professional website helps customers understand your services, explore your products and contact your business.",
          "As a freelance website developer in Pune, I provide website development solutions for businesses looking to grow online – from a simple business website to a complete ecommerce store. Want your website found on Google too? Pair it with [SEO services](/seo-services-in-pune) or [Google Business Profile services](/google-business-profile-services-in-pune).",
        ],
        panelTitle: "What I build",
        panelItems: [
          "Business website development", "WordPress website development", "Custom website development",
          "Ecommerce website development", "Portfolio website development", "Landing page development",
          "Website redesign", "Responsive website development", "SEO-friendly website development",
          "Website maintenance and updates",
        ],
      },
      // ── Services
      {
        type: "cards", kicker: "Services", title: "My Web Development Services",
        items: [
          { icon: "building", title: "Business website development", text: "A professional business website that showcases your company, services, products and contact information – designed to build trust and help potential customers connect with you." },
          { icon: "layout", title: "WordPress website development", text: "Need a website you can manage easily? WordPress websites with user-friendly layouts and manageable content sections. [WordPress development](/wordpress-website-development-in-pune)." },
          { icon: "cart", title: "Ecommerce website development", text: "Want to sell products online? An ecommerce website with product pages, categories, shopping functionality and a user-friendly shopping experience." },
          { icon: "code", title: "Custom website development", text: "Have a specific website idea? I develop websites based on your business goals, design preferences and functional requirements." },
          { icon: "target", title: "Landing page development", text: "Focused landing pages for your services, ad campaigns and lead generation – structured so visitors understand your offer and take action." },
          { icon: "sparkles", title: "Website redesign", text: "Is your website outdated or difficult to use? Improve its design, structure, mobile experience and overall presentation." },
          { icon: "smartphone", title: "Responsive website development", text: "Your website should work smoothly on desktops, laptops, tablets and smartphones. Responsive layouts adapt to every screen size." },
          { icon: "search", title: "SEO-friendly website development", text: "Built with search engines and users in mind – clean page structure, SEO-friendly URLs, headings, metadata and performance fundamentals." },
          { icon: "shield", title: "Website maintenance and support", text: "Keep your website updated and functional with ongoing maintenance, content updates, design improvements and technical support." },
        ],
      },
      // ── Why a website
      {
        type: "split", kicker: "Why it matters", title: "Why Does Your Business Need a Professional Website?", alt: true,
        paragraphs: [
          "Your website is often the first place customers learn about your business. A professional website works for you around the clock – answering questions, showcasing your work and turning visitors into enquiries.",
          "Your website can become an important part of your business growth strategy.",
        ],
        panelTitle: "A professional website helps you",
        panelItems: [
          "Build credibility and trust with customers", "Showcase products and services online",
          "Generate enquiries and potential leads", "Reach customers beyond your local area",
          "Improve your online visibility", "Share business information 24/7",
          "Support digital marketing and SEO campaigns", "Create a professional brand identity",
        ],
      },
      // ── Why choose
      {
        type: "cards", kicker: "Why choose me", title: "Why Choose Sachin Londhe as Your Freelance Web Developer in Pune?", variant: "bento",
        items: [
          { icon: "award", title: "Experience since 2019", text: "Working in the digital industry since 2019, with experience in web development, SEO and content writing." },
          { icon: "search", title: "SEO knowledge", text: "Websites developed with attention to SEO-friendly structure and search visibility fundamentals." },
          { icon: "smartphone", title: "Mobile-friendly design", text: "Responsive website layouts for different devices and screen sizes." },
          { icon: "target", title: "Business-focused approach", text: "Website structure and content planned around your business goals." },
          { icon: "chat", title: "Direct communication", text: "Work directly with a freelancer throughout the project." },
          { icon: "pen", title: "Content and SEO understanding", text: "Website development supported by knowledge of content writing and search engine optimization." },
          { icon: "layers", title: "Customized solutions", text: "Website solutions based on your requirements, audience and business objectives." },
        ],
      },
      // ── Industries
      {
        type: "checks", kicker: "Industries", title: "Industries I Serve", alt: true,
        items: [
          "**IT companies** and software businesses", "**Digital marketing agencies**", "**Real estate** businesses",
          "**Doctors** and healthcare professionals", "**Educational institutes**", "**Restaurants** and cafes",
          "**Manufacturers** and industrial businesses", "**Consultants** and freelancers", "**Small and medium-sized** businesses",
          "**Startups** and entrepreneurs", "**Ecommerce** businesses", "**Local service** providers",
        ],
      },
      // ── Areas
      {
        type: "areas", title: "Areas Served in Pune",
        intro: "I offer web development services for businesses across Pune and nearby locations, and work with clients from other cities through online communication.",
        areas: ["Baner", "Balewadi", "Hinjewadi", "Wakad", "Aundh", "Pimple Saudagar", "Kothrud", "Karve Nagar", "Deccan", "Shivajinagar", "Viman Nagar", "Kharadi", "Hadapsar", "Magarpatta", "Kalyani Nagar", "Koregaon Park", "Pimpri-Chinchwad", "Chakan", "Talegaon"],
      },
      // ── Contact
      {
        type: "profile", kicker: "Get a quote", title: "Let's Build Your Business Website", alt: true, showContact: true,
        role: "Web Development Freelancer in Pune",
        paragraphs: [
          "Looking for a professional web development freelancer in Pune? Let's create a website that represents your business, showcases your services and helps potential customers connect with you.",
          "Whether you need a new business website, WordPress website, ecommerce store or website redesign, [get a website development quote today](/contact-us).",
        ],
      },
    ],
    faqs: [
      { q: "Who is the best web development freelancer in Pune?", a: "The right freelancer depends on your project requirements, budget, experience and technical needs. Sachin Londhe provides website development services for businesses, startups and professionals." },
      { q: "How much does a website developer charge in Pune?", a: "Website development costs depend on the number of pages, design requirements, features, integrations and platform. [Contact me](/contact-us) with your requirements for a project estimate." },
      { q: "Do you develop WordPress websites?", a: "Yes, I provide WordPress website development for businesses and professionals who need manageable and flexible websites." },
      { q: "Can you develop an SEO-friendly website?", a: "Yes. I focus on SEO-friendly website structure, page titles, meta descriptions, headings, URLs and responsive design fundamentals." },
      { q: "Do you create mobile-friendly websites?", a: "Yes. I develop responsive websites designed to work across mobile phones, tablets and desktop devices." },
      { q: "Can you redesign my existing website?", a: "Yes. I can help improve an existing website's design, layout, content structure and mobile experience." },
      { q: "Do you provide ecommerce website development?", a: "Yes. Ecommerce website development is available based on your product catalogue, required functionality and business requirements." },
      { q: "Do you provide website maintenance?", a: "Yes. Website maintenance and updates can be discussed based on the website platform and support requirements." },
      { q: "Can I hire you as a freelance website developer in Pune?", a: "Yes. You can contact me directly to discuss your website project, requirements, timeline and budget." },
      { q: "Do you work with clients outside Pune?", a: "Yes. I can work remotely with businesses and individuals from other locations." },
    ],
    related: ["seo-services-in-pune", "google-business-profile-services-in-pune", "website-development-services-in-pune"],
  },

  // ───────────────────────────────────────────── CONTENT WRITING
  {
    slug: "content-writing-services-in-pune",
    group: "web",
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
    related: ["seo-services-in-pune", "youtube-seo-services-in-pune", "ecommerce-seo-services-in-pune"],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
