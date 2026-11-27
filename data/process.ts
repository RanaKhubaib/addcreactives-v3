export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  outcome: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    subtitle: "Listen deeply before sketching anything",
    description:
      "We start by auditing your market, speaking with stakeholders, reviewing analytics, and pinpointing the friction slowing your growth. Good work begins with asking honest questions and separating assumptions from reality.",
    deliverables: [
      "Stakeholder discovery workshop",
      "UX, SEO & conversion funnel audit",
      "Competitor & audience positioning review",
      "Project opportunity brief",
    ],
    outcome: "Shared clarity on what matters most—and what we can safely leave out.",
  },
  {
    step: "02",
    title: "Define",
    subtitle: "Strategy before pixels, structure before style",
    description:
      "We turn insights into a concrete blueprint: information architecture, messaging hierarchy, visual moodboards, channel mix, and technical stack choices designed around the exact people who will use your product.",
    deliverables: [
      "Sitemap & user flow architecture",
      "Content hierarchy & messaging angles",
      "Creative direction & design system tokens",
      "Milestone roadmap & technical spec",
    ],
    outcome: "A clear architectural plan every decision can be measured against.",
  },
  {
    step: "03",
    title: "Create",
    subtitle: "High-craft design, engineering & campaign production",
    description:
      "Designers, developers, and marketers build side by side in tight feedback sprints—crafting responsive interfaces, clean code, cohesive brand assets, and launch-ready campaigns with obsessive attention to detail.",
    deliverables: [
      "Interactive UI components & prototypes",
      "Production Next.js / Shopify / brand builds",
      "Ad creative, copywriting & technical SEO",
      "Cross-device QA & performance checks",
    ],
    outcome: "Polished work ready for real customers, not just slide decks.",
  },
  {
    step: "04",
    title: "Evolve",
    subtitle: "Launch is the starting line, not the finish",
    description:
      "Once live, we monitor real user behavior, search visibility, and conversion trends—refining copy, testing new creative angles, and shipping improvements so momentum compounds month after month.",
    deliverables: [
      "Analytics & conversion tracking review",
      "A/B creative & landing-page iterations",
      "Technical SEO & speed monitoring",
      "Quarterly growth roadmap updates",
    ],
    outcome: "A digital asset that keeps getting sharper, faster, and more profitable.",
  },
];
