export interface ToolItem {
  name: string;
  category: "Web & Cloud" | "Commerce & CMS" | "Analytics & Ads" | "Design & Video";
  description: string;
}

export const toolsWall: ToolItem[] = [
  {
    name: "Next.js",
    category: "Web & Cloud",
    description: "App Router, hybrid edge rendering, and fast Core Web Vitals.",
  },
  {
    name: "React",
    category: "Web & Cloud",
    description: "Component architecture for interactive, responsive interfaces.",
  },
  {
    name: "Tailwind CSS",
    category: "Web & Cloud",
    description: "Design-token utility styling for sharp, consistent layouts.",
  },
  {
    name: "Node.js",
    category: "Web & Cloud",
    description: "Server runtime powering APIs, webhooks, and email automation.",
  },
  {
    name: "Firebase",
    category: "Web & Cloud",
    description: "Cloud Firestore lead storage, authentication, and serverless scale.",
  },
  {
    name: "Vercel",
    category: "Web & Cloud",
    description: "Global edge hosting with instant preview deployments.",
  },
  {
    name: "GitHub",
    category: "Web & Cloud",
    description: "Version control, automated checks, and transparent code handoff.",
  },
  {
    name: "Figma",
    category: "Design & Video",
    description: "Collaborative UI wireframes, interactive prototypes, and design systems.",
  },
  {
    name: "Shopify",
    category: "Commerce & CMS",
    description: "High-converting D2C storefronts, custom themes, and smooth checkouts.",
  },
  {
    name: "WordPress",
    category: "Commerce & CMS",
    description: "Flexible editorial publishing and custom corporate websites.",
  },
  {
    name: "WooCommerce",
    category: "Commerce & CMS",
    description: "Tailored ecommerce stores with Pakistani & global payment gateways.",
  },
  {
    name: "Google Analytics",
    category: "Analytics & Ads",
    description: "GA4 funnel tracking, conversion attribution, and user behavior.",
  },
  {
    name: "Google Ads",
    category: "Analytics & Ads",
    description: "High-intent Search, Shopping, and Performance Max acquisition.",
  },
  {
    name: "Meta Ads",
    category: "Analytics & Ads",
    description: "Instagram & Facebook creative testing, pixel setup, and retargeting.",
  },
  {
    name: "Search Console",
    category: "Analytics & Ads",
    description: "Index coverage, Core Web Vitals, and organic keyword tracking.",
  },
  {
    name: "Semrush / Ahrefs",
    category: "Analytics & Ads",
    description: "Technical SEO crawls, keyword gaps, and competitive research.",
  },
  {
    name: "Adobe Photoshop",
    category: "Design & Video",
    description: "Product retouching, campaign visual compositing, and imagery.",
  },
  {
    name: "Adobe Illustrator",
    category: "Design & Video",
    description: "Precision vector logotypes, packaging dielines, and custom icons.",
  },
  {
    name: "Adobe Premiere",
    category: "Design & Video",
    description: "Editorial video cutting, color grading, and motion-ready reels.",
  },
];
