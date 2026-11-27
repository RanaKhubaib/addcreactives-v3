export type ServiceCategory = "build" | "grow" | "brand";

export interface ServiceStep {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  categoryLabel: string;
  tagline: string;
  summary: string;
  heroDescription: string;
  iconName:
    | "Code2"
    | "ShoppingBag"
    | "SearchCheck"
    | "Share2"
    | "TrendingUp"
    | "Palette"
    | "Clapperboard";
  subServices: string[];
  whatsIncluded: { title: string; detail: string }[];
  benefits: { title: string; detail: string }[];
  howWeDoIt: ServiceStep[];
  tools: string[];
  relatedCaseStudySlugs: string[];
  faqs: ServiceFaq[];
  bentoSpan: "wide" | "tall" | "standard";
}

export const services: ServiceItem[] = [
  {
    slug: "web-design-development",
    number: "01",
    title: "Web Design & Development",
    shortTitle: "Web Design & Dev",
    category: "build",
    categoryLabel: "Build",
    tagline: "Fast, thoughtful websites engineered to turn visitors into enquiries.",
    summary:
      "Website strategy, human-centered UX/UI, interactive motion, and clean responsive development built for speed and conversions.",
    heroDescription:
      "Your website is rarely just a digital brochure—it is your highest-leverage salesperson working round the clock. We combine clear positioning, calm visual hierarchy, and production-grade Next.js engineering so every visit feels effortless and purposeful.",
    iconName: "Code2",
    subServices: [
      "Website strategy & information architecture",
      "UX research, wireframing & UI design systems",
      "Custom Next.js & React engineering",
      "Responsive development & Core Web Vitals optimization",
    ],
    whatsIncluded: [
      {
        title: "Strategic Sitemap & Messaging Architecture",
        detail:
          "We map user journeys before opening Figma—organizing pages around the exact questions your buyers need answered before reaching out.",
      },
      {
        title: "Bespoke UI Design System",
        detail:
          "Reusable typography scales, color tokens, cards, and interactive states crafted specifically around your brand identity—never generic templates.",
      },
      {
        title: "Production Next.js & Responsive Code",
        detail:
          "Clean TypeScript components, smooth micro-interactions, accessible semantic markup, and fluid layouts tuned for phones, tablets, and desktops.",
      },
      {
        title: "Technical SEO & Analytics Readiness",
        detail:
          "Structured schema markup, metadata, fast image delivery, clean URLs, and privacy-respecting conversion tracking wired in from launch day.",
      },
    ],
    benefits: [
      {
        title: "Sub-second perceived speed",
        detail:
          "Optimized assets, smart prefetching, and lean JavaScript keep mobile visitors engaged instead of bouncing on slow connections.",
      },
      {
        title: "Easier content updates for your team",
        detail:
          "Modular page sections and clean data files allow your team to publish updates without risking layout breakages.",
      },
      {
        title: "Higher visitor trust on first impression",
        detail:
          "Intentional spacing, sharp copy, and confident craft communicate reliability within the first five seconds of landing.",
      },
    ],
    howWeDoIt: [
      {
        title: "Audit & Positioning Sprint",
        description:
          "We review your current site, customer objections, and competitor landscape to define clear conversion goals.",
      },
      {
        title: "Wireframes & Interactive Prototypes",
        description:
          "Every page layout is mapped and tested early so copy, flows, and calls to action feel natural before visual polish.",
      },
      {
        title: "Visual Design & Motion Direction",
        description:
          "We build high-craft interfaces with purposeful animations that guide attention rather than distracting from it.",
      },
      {
        title: "Engineering, QA & Launch",
        description:
          "Cross-device testing, Lighthouse performance checks, accessibility audits, and zero-downtime deployment.",
      },
    ],
    tools: ["Next.js", "React", "Tailwind CSS", "Figma", "Vercel", "GitHub"],
    relatedCaseStudySlugs: ["luxe-commerce-platform", "fintech-growth-engine"],
    faqs: [
      {
        question: "How long does a custom website usually take?",
        answer:
          "Most company websites take 4 to 7 weeks from kickoff to launch, depending on page count, custom interactive features, and how quickly content feedback is finalized.",
      },
      {
        question: "Do you redesign existing websites without losing search rankings?",
        answer:
          "Yes. We map every existing URL, set up clean 301 redirects where structures evolve, preserve metadata, and tighten technical performance so rankings remain protected.",
      },
      {
        question: "Will we be able to edit text and case studies ourselves?",
        answer:
          "Absolutely. We structure content cleanly—either in structured CMS/MDX collections or modular data files—with straightforward documentation for your team.",
      },
    ],
    bentoSpan: "wide",
  },
  {
    slug: "ecommerce-development",
    number: "02",
    title: "Ecommerce Development",
    shortTitle: "Ecommerce Stores",
    category: "build",
    categoryLabel: "Build",
    tagline: "High-converting online stores built on Shopify, WooCommerce, or custom Next.js.",
    summary:
      "Frictionless product discovery, mobile-first checkout UX, local and international payment gateways, and scalable store architecture.",
    heroDescription:
      "Whether you are launching a fast-moving D2C brand in Pakistan or scaling internationally, checkout friction quietly eats margin. We build online stores that load rapidly on mobile data, showcase products honestly, and make buying feel effortless.",
    iconName: "ShoppingBag",
    subServices: [
      "Shopify & Shopify Plus custom themes",
      "WooCommerce architecture & speed tuning",
      "Custom headless Next.js storefronts",
      "Cart UX, local COD/card gateways & analytics",
    ],
    whatsIncluded: [
      {
        title: "Platform Architecture Selection",
        detail:
          "Honest guidance on whether Shopify, WooCommerce, or a custom headless Next.js storefront best fits your SKU volume, team workflow, and budget.",
      },
      {
        title: "Conversion-Focused Storefront UX",
        detail:
          "Clean collection filters, instant search, clear sizing and shipping info, slide-out cart drawers, and streamlined mobile checkout.",
      },
      {
        title: "Payments, Shipping & Inventory Setup",
        detail:
          "Integration with Pakistani and global payment gateways, COD verification flows, shipping zones, and automated order notifications.",
      },
      {
        title: "Speed & Merchandising Optimization",
        detail:
          "Image compression pipelines, crisp product galleries, bundle upsells, and structured product schema for Google Shopping.",
      },
    ],
    benefits: [
      {
        title: "Fewer abandoned mobile checkouts",
        detail:
          "Trimming unnecessary form fields and clarifying delivery timelines keeps busy mobile shoppers moving cleanly through checkout.",
      },
      {
        title: "Higher average order value",
        detail:
          "Thoughtful cross-sells, shade/size selectors, and free-shipping progress bars encourage natural multi-item baskets.",
      },
      {
        title: "Reliable tracking for paid campaigns",
        detail:
          "Clean purchase, add-to-cart, and checkout events empower Meta and Google ad algorithms to optimize toward real revenue.",
      },
    ],
    howWeDoIt: [
      {
        title: "Catalog & Checkout Mapping",
        description:
          "We structure product variants, collections, shipping logic, and local payment workflows around how your customers actually shop.",
      },
      {
        title: "Storefront Prototyping",
        description:
          "Mobile product cards, quick-add states, and cart drawers are designed mobile-first before desktop scaling.",
      },
      {
        title: "Build & Gateway Integration",
        description:
          "Theme or headless storefront build paired with payment providers, courier webhooks, and tax/shipping rules.",
      },
      {
        title: "Pre-Launch Stress Test",
        description:
          "End-to-end test orders across COD, cards, mobile Safari, and Android Chrome before opening the doors.",
      },
    ],
    tools: ["Shopify", "WooCommerce", "WordPress", "Next.js", "Tailwind", "Google Analytics"],
    relatedCaseStudySlugs: ["luxe-commerce-platform"],
    faqs: [
      {
        question: "Should we choose Shopify, WooCommerce, or custom Next.js?",
        answer:
          "Shopify is ideal for fast-moving D2C brands wanting reliable hosting and quick operations. WooCommerce suits WordPress-centric teams needing deep plugin flexibility. Custom Next.js shines when speed, bespoke product configurators, or brand storytelling are paramount.",
      },
      {
        question: "Can you integrate Pakistani payment gateways and COD verification?",
        answer:
          "Yes—we configure local card/wallet gateways alongside clean Cash-on-Delivery confirmation workflows and courier integrations.",
      },
    ],
    bentoSpan: "tall",
  },
  {
    slug: "seo",
    number: "03",
    title: "Search Engine Optimization",
    shortTitle: "Technical & Local SEO",
    category: "grow",
    categoryLabel: "Grow",
    tagline: "Compounding organic visibility built on clean tech and search intent.",
    summary:
      "Technical SEO audits, keyword strategy, on-page architecture, local Lahore/Pakistan search optimization, and content roadmaps.",
    heroDescription:
      "Ranking is not about stuffing keywords into awkward paragraphs. Search engines reward sites that are technically healthy, clearly structured, and genuinely helpful to the person searching. We build SEO systems that keep bringing qualified leads long after ad spend pauses.",
    iconName: "SearchCheck",
    subServices: [
      "Technical SEO & Core Web Vitals fixes",
      "Search-intent keyword & competitor research",
      "On-page optimization & internal linking",
      "Local SEO (Google Business Profile) & schema",
    ],
    whatsIncluded: [
      {
        title: "Full Technical & Crawlability Audit",
        detail:
          "Diagnosing indexation gaps, duplicate URLs, broken redirects, slow templates, mobile usability issues, and missing structured data.",
      },
      {
        title: "Commercial & Informational Keyword Map",
        detail:
          "Researching what your buyers search at every stage—assigning clear target intents to service pages, collections, and editorial guides.",
      },
      {
        title: "On-Page & Schema Implementation",
        detail:
          "Refining headings, titles, meta descriptions, clean internal link hubs, and JSON-LD schema (LocalBusiness, Service, Product, FAQ).",
      },
      {
        title: "Transparent Monthly Search Reporting",
        detail:
          "Plain-English breakdowns of impressions, rankings, non-branded organic traffic, and enquiries—never vanity metrics alone.",
      },
    ],
    benefits: [
      {
        title: "Lower blended customer acquisition cost",
        detail:
          "Organic search captures high-intent buyers actively looking for your solution without paying per click indefinitely.",
      },
      {
        title: "Stronger local discovery in Lahore & beyond",
        detail:
          "Clean NAP consistency, Google Business optimization, and local landing architecture help nearby customers find and trust you.",
      },
      {
        title: "Durable website foundations",
        detail:
          "Technical improvements boost conversion rates across every channel—not just organic search.",
      },
    ],
    howWeDoIt: [
      {
        title: "Baseline Crawl & Analytics Check",
        description:
          "We verify Search Console, GA4, sitemap coverage, and index health to uncover hidden technical blockers first.",
      },
      {
        title: "Keyword & Topic Prioritization",
        description:
          "We prioritize realistic, revenue-linked search terms where your business can win momentum earliest.",
      },
      {
        title: "On-Page & Content Execution",
        description:
          "Optimizing key landing pages alongside well-researched guides that answer real customer questions.",
      },
      {
        title: "Iterate & Compound",
        description:
          "Monthly refinement based on Search Console query trends, CTR gaps, and internal link strength.",
      },
    ],
    tools: ["Search Console", "Google Analytics", "Semrush / Ahrefs", "Next.js", "WordPress"],
    relatedCaseStudySlugs: ["fintech-growth-engine", "luxe-commerce-platform"],
    faqs: [
      {
        question: "How quickly does SEO start showing measurable results?",
        answer:
          "Technical fixes and Google Business Profile refinements often improve visibility within weeks, while competitive keyword rankings typically compound over 3 to 6 months of consistent execution.",
      },
      {
        question: "Do you handle local SEO for Pakistani cities like Lahore, Karachi, and Islamabad?",
        answer:
          "Yes—we structure location-specific service architecture, bilingual/local search phrasing where helpful, and Google Business Profile signals tailored to Pakistani markets as well as international regions.",
      },
    ],
    bentoSpan: "standard",
  },
  {
    slug: "social-media-marketing",
    number: "04",
    title: "Social Media Marketing",
    shortTitle: "Social Media",
    category: "grow",
    categoryLabel: "Grow",
    tagline: "Scroll-stopping content systems that build affinity and conversation.",
    summary:
      "Social strategy, audience planning, editorial content calendars, reel direction, and consistent multi-platform execution.",
    heroDescription:
      "Posting randomly just to fill a grid burns resources and rarely moves the needle. We build cohesive social media programs grounded in audience insight—combining sharp visual storytelling, short-form video, and clear brand voice so your channels feel alive and worth following.",
    iconName: "Share2",
    subServices: [
      "Social strategy & channel positioning",
      "Audience planning & content pillars",
      "Monthly content calendars & copywriting",
      "Carousel, story & short-form video creative",
    ],
    whatsIncluded: [
      {
        title: "Channel Audit & Content Pillars",
        detail:
          "Defining 3–5 clear content themes tailored to what your audience cares about—educating, inspiring, and showing proof naturally.",
      },
      {
        title: "Monthly Visual & Copy Calendar",
        detail:
          "Planned reels, carousels, static spotlights, and stories with crisp captions and visual direction delivered ahead of schedule.",
      },
      {
        title: "Design & Motion Templates",
        detail:
          "Distinctive brand-aligned layouts across Instagram, LinkedIn, Facebook, and TikTok so your feed looks unmistakably yours.",
      },
      {
        title: "Audience Engagement Insights",
        detail:
          "Tracking saves, shares, profile visits, and DM conversations so each month's creative gets sharper than the last.",
      },
    ],
    benefits: [
      {
        title: "Consistent brand presence without daily stress",
        detail:
          "A structured approval workflow means your team reviews polished calendars rather than scrambling for last-minute posts.",
      },
      {
        title: "Stronger organic warm-up for paid ads",
        detail:
          "When ad prospects tap your profile, a credible, well-curated social presence immediately boosts conversion confidence.",
      },
    ],
    howWeDoIt: [
      {
        title: "Voice & Audience Alignment",
        description:
          "Understanding how your ideal customers talk, what builds trust in your category, and which platforms matter most.",
      },
      {
        title: "Pillar & Calendar Architecture",
        description:
          "Structuring a balanced weekly cadence across educational posts, product spotlights, and behind-the-brand storytelling.",
      },
      {
        title: "Production & Polish",
        description:
          "Designing clean carousels, editing short-form reels, and writing tight, human captions free of filler.",
      },
      {
        title: "Monthly Retrospective",
        description:
          "Evaluating top-performing hooks and formats to double down on what actually resonates.",
      },
    ],
    tools: ["Meta Ads", "Figma", "Adobe Photoshop", "Adobe Illustrator", "Adobe Premiere"],
    relatedCaseStudySlugs: ["artisan-roastery-rebrand"],
    faqs: [
      {
        question: "Which social platforms do you manage?",
        answer:
          "Primarily Instagram, Facebook, LinkedIn, and TikTok—always prioritizing the 2–3 channels where your specific buyers actually spend time.",
      },
      {
        question: "Do you create both design visuals and copy?",
        answer:
          "Yes. Our calendars include creative direction, finished visual assets, short-form reel edits, captions, and strategic hashtags/hooks.",
      },
    ],
    bentoSpan: "standard",
  },
  {
    slug: "performance-ads",
    number: "05",
    title: "Performance Ads",
    shortTitle: "Google & Meta Ads",
    category: "grow",
    categoryLabel: "Grow",
    tagline: "Disciplined paid acquisition across Google and Meta focused on real ROI.",
    summary:
      "Campaign planning, audience testing, conversion-focused ad creative, pixel/CAPI tracking, and rigorous budget optimization.",
    heroDescription:
      "Boosting posts blindly wastes budget. Effective paid growth pairs clean tracking and landing-page clarity with structured creative testing across Meta and Google Ads. We treat every rupee or dollar of media spend like our own—cutting waste early and scaling proven winners.",
    iconName: "TrendingUp",
    subServices: [
      "Campaign architecture & funnel planning",
      "Audience research & creative testing matrices",
      "Google Search, Shopping & Performance Max",
      "Meta Ads (Instagram & Facebook) + tracking setup",
    ],
    whatsIncluded: [
      {
        title: "Tracking & Attribution Hygiene",
        detail:
          "Configuring GA4 events, Meta Pixel, Conversions API guidance, and UTM discipline so campaign numbers reflect reality.",
      },
      {
        title: "Full-Funnel Campaign Structure",
        detail:
          "Separate prospecting, retargeting, and high-intent search campaigns so budgets stay balanced across new discovery and closing.",
      },
      {
        title: "Ad Creative & Hook Variations",
        detail:
          "Static, carousel, and short-form video ad angles testing distinct value propositions rather than tiny color tweaks.",
      },
      {
        title: "Landing Page Recommendations",
        detail:
          "Because ad clicks only convert on clear pages, we review offer framing, headline alignment, and form friction alongside campaigns.",
      },
    ],
    benefits: [
      {
        title: "Predictable lead and order pipelines",
        detail:
          "Systematic testing reveals which offers, audiences, and hooks reliably generate qualified enquiries or profitable ROAS.",
      },
      {
        title: "Clear visibility into ad spend",
        detail:
          "You retain direct ownership of your ad accounts and see clear cost-per-lead, CPA, and conversion trends.",
      },
    ],
    howWeDoIt: [
      {
        title: "Unit Economics & Funnel Check",
        description:
          "Aligning on target CPA, lead qualification criteria, and landing-page readiness before spending a rupee.",
      },
      {
        title: "Creative & Keyword Matrix",
        description:
          "Building distinct ad angles and high-intent search groups paired with matched landing experiences.",
      },
      {
        title: "Controlled Launch & Testing",
        description:
          "Structured initial budget allocation to validate winning hooks and high-converting search terms fast.",
      },
      {
        title: "Weekly Optimization & Scaling",
        description:
          "Pruning underperforming placements, refreshing ad fatigue early, and compounding proven campaigns.",
      },
    ],
    tools: ["Google Ads", "Meta Ads", "Google Analytics", "Search Console", "Figma"],
    relatedCaseStudySlugs: ["fintech-growth-engine", "luxe-commerce-platform"],
    faqs: [
      {
        question: "Do we own our Google and Meta ad accounts?",
        answer:
          "Always. Campaigns run inside your own ad accounts with your billing directly connected, giving you full transparency and historical data ownership.",
      },
      {
        question: "What minimum monthly ad budget works well?",
        answer:
          "Ideal spend depends on your market (local Pakistan vs international) and order value, and we help you estimate a practical test budget during discovery before you commit.",
      },
    ],
    bentoSpan: "standard",
  },
  {
    slug: "branding-graphic-design",
    number: "06",
    title: "Branding & Graphic Design",
    shortTitle: "Brand Identity",
    category: "brand",
    categoryLabel: "Brand",
    tagline: "Distinctive visual identities built to look sharp everywhere you show up.",
    summary:
      "Brand discovery, logo architecture, color & typography systems, packaging, pitch decks, and practical brand guidelines.",
    heroDescription:
      "Good branding makes people recognize you before they even read your name. We strip away visual clutter to craft memorable logos, cohesive color and type systems, and practical graphic collateral that stay effortlessly consistent across web, print, and packaging.",
    iconName: "Palette",
    subServices: [
      "Brand discovery & positioning clarity",
      "Logo suite & geometric mark construction",
      "Color, typography & visual motif systems",
      "Packaging, stationery & marketing collateral",
    ],
    whatsIncluded: [
      {
        title: "Brand Discovery & Visual Direction",
        detail:
          "Collaborative workshops and moodboards to lock in emotional tone before a single vector curve is drawn.",
      },
      {
        title: "Complete Logo & Mark Suite",
        detail:
          "Primary lockups, compact monograms, favicons, and light/dark variations supplied in print-ready and web-ready vector formats.",
      },
      {
        title: "Color, Type & Pattern System",
        detail:
          "Accessible color palettes, confident font pairings, and signature graphic motifs that unify websites, decks, and social feeds.",
      },
      {
        title: "Comprehensive Brand Guidelines",
        detail:
          "A clear, usable playbook showing do's, don'ts, spacing rules, and real-world applications so future teams stay aligned.",
      },
    ],
    benefits: [
      {
        title: "Instant category differentiation",
        detail:
          "Stand apart from look-alike competitors with an identity intentionally engineered for your audience.",
      },
      {
        title: "Faster design turnaround later",
        detail:
          "With clear rules, typography tokens, and reusable graphic devices in place, every new campaign ships dramatically faster.",
      },
    ],
    howWeDoIt: [
      {
        title: "Discovery & Competitive Audit",
        description:
          "Mapping how competitors look so we intentionally carve out a distinct visual territory.",
      },
      {
        title: "Concept Exploration",
        description:
          "Presenting 2–3 well-considered creative routes with real mockups—never isolated icons on blank white slides.",
      },
      {
        title: "System Refinement",
        description:
          "Polishing geometry, spacing, print tolerances, and digital responsiveness across the chosen identity.",
      },
      {
        title: "Guideline & Asset Handover",
        description:
          "Delivering clean SVG, PNG, PDF, and editable source kits neatly organized for immediate use.",
      },
    ],
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
    relatedCaseStudySlugs: ["artisan-roastery-rebrand"],
    faqs: [
      {
        question: "Do you design packaging, letterheads, and print collateral too?",
        answer:
          "Yes—we regularly design product packaging, stationery suites, company profiles, pitch decks, and event collateral alongside digital brand systems.",
      },
      {
        question: "What file formats do we receive at handover?",
        answer:
          "Vector masters (SVG, AI, EPS, PDF) plus web-optimized PNGs across light, dark, and monochrome variations, accompanied by your brand guideline document.",
      },
    ],
    bentoSpan: "wide",
  },
  {
    slug: "content-video-production",
    number: "07",
    title: "Content & Video Production",
    shortTitle: "Content & Video",
    category: "brand",
    categoryLabel: "Brand",
    tagline: "Clear messaging, scripts, storyboards, and motion content that commands attention.",
    summary:
      "Content strategy, copywriting, video scripting, storyboarding, photography direction, and crisp post-production edits.",
    heroDescription:
      "Even the cleanest interface falls flat if the words and visuals feel generic. We help brands articulate what makes them different through persuasive website copy, structured video scripting, storyboarding, art-directed shoots, and kinetic edits built for modern feeds.",
    iconName: "Clapperboard",
    subServices: [
      "Brand messaging & website copywriting",
      "Campaign scripting & visual storyboarding",
      "Photography & creative shoot direction",
      "Short-form reels, promo edits & motion graphics",
    ],
    whatsIncluded: [
      {
        title: "Messaging & Copywriting Playbook",
        detail:
          "Sharp headlines, product descriptions, and landing-page copy written for clarity and human warmth—zero robotic fluff.",
      },
      {
        title: "Scripts & Shot-by-Shot Storyboards",
        detail:
          "Detailed pre-production briefs covering hooks, pacing, framing, lighting notes, and call-to-action beats.",
      },
      {
        title: "Photography & Shoot Art Direction",
        detail:
          "Hands-on styling, lighting, and shot-list direction for product, founder, and workspace visuals in Lahore or remotely.",
      },
      {
        title: "Editorial Video & Motion Finishing",
        detail:
          "Tight pacing, color grading, clean typography overlays, and format crops tailored for hero banners, YouTube, and Reels.",
      },
    ],
    benefits: [
      {
        title: "Higher ad & landing-page clarity",
        detail:
          "When customers immediately understand your product in the first 3 seconds of a video or headline, conversion lifts naturally.",
      },
      {
        title: "Cohesive look across photos, video & web",
        detail:
          "Art direction aligned directly with your web and brand system eliminates mismatched stock-photo aesthetics.",
      },
    ],
    howWeDoIt: [
      {
        title: "Narrative & Hook Workshop",
        description:
          "Pinpointing the single sharpest customer story or product proof point for each deliverable.",
      },
      {
        title: "Scripting & Storyboarding",
        description:
          "Mapping every scene, caption beat, and product frame before production day.",
      },
      {
        title: "Shoot Direction / Capture",
        description:
          "Guiding lighting, composition, and talent direction cleanly on schedule.",
      },
      {
        title: "Cut, Grade & Format",
        description:
          "Delivering master edits alongside vertical, square, and web-banner aspect ratios.",
      },
    ],
    tools: ["Adobe Premiere", "Adobe Photoshop", "Adobe Illustrator", "Figma"],
    relatedCaseStudySlugs: ["artisan-roastery-rebrand", "luxe-commerce-platform"],
    faqs: [
      {
        question: "Can we bundle photography direction and video edits with a website build?",
        answer:
          "Yes—this is one of our favorite ways to work because brand visuals, copywriting, and web layout get planned together from day one.",
      },
      {
        question: "Do you write website and ad copy if we don't have a writer in-house?",
        answer:
          "Yes. Through focused discovery interviews, we extract your team's domain expertise and turn it into sharp, natural, jargon-free copy.",
      },
    ],
    bentoSpan: "standard",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}
