export interface CaseStudyOutcome {
  label: string;
  detail: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  clientLabel: string;
  category: "Ecommerce" | "Web & Growth" | "Branding";
  tags: string[];
  year: string;
  isIllustrative: true;
  illustrativeLabel: string;
  coverImage: string;
  coverAlt: string;
  beforeImage?: string;
  beforeLabel?: string;
  afterImage?: string;
  afterLabel?: string;
  galleryImages: { src: string; alt: string; caption: string }[];
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  outcomes: CaseStudyOutcome[];
  accentColor: string;
}

/**
 * ============================================================================
 * SAMPLE / ILLUSTRATIVE CASE STUDY CONCEPTS
 * TODO: Replace these 3 illustrative concepts with verified real client case
 * studies (real photography, client names with permission, and measured results)
 * before publishing production case metrics.
 * ============================================================================
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "luxe-commerce-platform",
    title: "Architectural Homeware Flagship Storefront",
    clientLabel: "Concept Study · D2C Homeware",
    category: "Ecommerce",
    tags: ["Next.js Commerce", "Shopify", "UX/UI", "Checkout Flow"],
    year: "Concept 2026",
    isIllustrative: true,
    illustrativeLabel: "Illustrative concept",
    coverImage: "/images/case-ecommerce-after.jpg",
    coverAlt: "Illustrative concept render of a minimalist modern ecommerce storefront and mobile checkout UI",
    beforeImage: "/images/case-ecommerce-before.jpg",
    beforeLabel: "Before · Legacy cluttered storefront wireframe",
    afterImage: "/images/case-ecommerce-after.jpg",
    afterLabel: "After · Clean mobile-first flagship store concept",
    galleryImages: [
      {
        src: "/images/case-ecommerce-after.jpg",
        alt: "Desktop and mobile storefront concept view",
        caption: "Illustrative concept: split desktop catalog & frictionless mobile checkout drawer",
      },
      {
        src: "/images/case-ecommerce-before.jpg",
        alt: "Legacy wireframe reference before redesign",
        caption: "Illustrative baseline: dense boxy navigation and visual hierarchy bottlenecks",
      },
    ],
    summary:
      "A mobile-first headless storefront concept designed to eliminate multi-page checkout friction and elevate tactile product photography.",
    challenge:
      "Legacy ecommerce templates often bury product sizing, shipping timelines, and delivery options under dense sidebars—causing mobile shoppers on cellular data to abandon carts before reaching payment.",
    approach:
      "This architectural concept strips out redundant filter chrome in favor of large, crisp product cards, an instant slide-over cart drawer, and clear COD/card checkout transparency right above the fold.",
    deliverables: [
      "Conversion-focused product page & quick-view architecture",
      "Custom Shopify / headless Next.js storefront components",
      "Slide-over cart drawer with local payment & COD clarity",
      "Structured product schema & Core Web Vitals optimization",
    ],
    outcomes: [
      {
        label: "Mobile Flow Target",
        detail: "Designed to compress product discovery to checkout into 3 intuitive taps",
      },
      {
        label: "Performance Focus",
        detail: "Optimized image pipeline and zero layout shift across mobile viewports",
      },
      {
        label: "Checkout Clarity",
        detail: "Upfront delivery estimates and localized payment options before form entry",
      },
    ],
    accentColor: "#0B4DA2",
  },
  {
    slug: "fintech-growth-engine",
    title: "B2B Treasury Platform & Acquisition System",
    clientLabel: "Concept Study · SaaS & Performance",
    category: "Web & Growth",
    tags: ["Web Design", "Technical SEO", "Google Ads", "Design System"],
    year: "Concept 2026",
    isIllustrative: true,
    illustrativeLabel: "Illustrative concept",
    coverImage: "/images/case-fintech.jpg",
    coverAlt: "Illustrative concept render of a deep navy frosted-glass fintech analytics web dashboard",
    galleryImages: [
      {
        src: "/images/case-fintech.jpg",
        alt: "Fintech analytics UI concept render",
        caption: "Illustrative concept: calm data visualization and dark-surface contrast tokens",
      },
      {
        src: "/images/studio-atmosphere.jpg",
        alt: "Studio workspace inspiration",
        caption: "Illustrative environment: architectural design system applied across digital touchpoints",
      },
    ],
    summary:
      "A clarity-driven product marketing website, interactive analytics showcase, and multi-channel demand engine built for high-trust B2B buyers.",
    challenge:
      "Complex B2B finance software often hides behind vague buzzwords and busy dashboard screenshots, leaving finance leads unsure how the tool integrates into their daily workflow.",
    approach:
      "We paired plain-English positioning and interactive dark-glass product previews with intent-mapped SEO landing pages and tightly matched Google Search & LinkedIn lead funnels.",
    deliverables: [
      "Positioning, copywriting & interactive Next.js marketing site",
      "Modular dark & light UI token system",
      "High-intent technical SEO hub & comparison architecture",
      "Paid search landing pages wired to CRM lead capture",
    ],
    outcomes: [
      {
        label: "Messaging Clarity",
        detail: "Structured above-the-fold proof answering buyer security and setup questions fast",
      },
      {
        label: "Search Architecture",
        detail: "Topic clusters designed to capture commercial B2B queries organically",
      },
      {
        label: "Lead Capture Focus",
        detail: "Multi-step qualification wizard routing high-intent demos cleanly",
      },
    ],
    accentColor: "#5B7FC0",
  },
  {
    slug: "artisan-roastery-rebrand",
    title: "Heritage Specialty Roastery Identity & Launch",
    clientLabel: "Concept Study · Brand & Content",
    category: "Branding",
    tags: ["Brand Identity", "Packaging", "Social Media", "Video Direction"],
    year: "Concept 2026",
    isIllustrative: true,
    illustrativeLabel: "Illustrative concept",
    coverImage: "/images/case-branding.jpg",
    coverAlt: "Illustrative concept photograph of matte deep navy packaging and minimalist blue-foil stationery",
    galleryImages: [
      {
        src: "/images/case-branding.jpg",
        alt: "Matte navy packaging and stationery system concept",
        caption: "Illustrative concept: unified print dielines, foil motif, and tactile paper system",
      },
      {
        src: "/images/case-ecommerce-after.jpg",
        alt: "Digital storefront extension",
        caption: "Illustrative concept: translating physical packaging rules into clean web layouts",
      },
    ],
    summary:
      "A cohesive brand identity, unboxing packaging suite, and launch content direction unifying shelf presence with digital storytelling.",
    challenge:
      "Specialty consumer brands often suffer from a disconnect between how their physical packaging feels in hand and how chaotic their social feeds and online store appear.",
    approach:
      "Grounded in geometric precision, matte navy packaging, subtle diagonal line motifs, and disciplined editorial typography, this concept connects print stationery, social reels, and digital storefronts under one visual roof.",
    deliverables: [
      "Logo suite, monogram & geometric visual motif",
      "Packaging dielines, unboxing box & stationery system",
      "Photography & short-form video shoot direction",
      "Launch social calendar & modular ad templates",
    ],
    outcomes: [
      {
        label: "Omnichannel Cohesion",
        detail: "Seamless visual handoff from unboxing packaging to social reels and web",
      },
      {
        label: "Shelf & Feed Recall",
        detail: "Distinctive deep navy & diagonal line device engineered for instant recognition",
      },
      {
        label: "Reusable Kit",
        detail: "Practical brand guidelines empowering quick in-house campaign rollouts",
      },
    ],
    accentColor: "#163E73",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}
