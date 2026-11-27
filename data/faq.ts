export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export const homeFaqs: FaqItem[] = [
  {
    category: "Process",
    question: "How do we get started with ADD Creatives?",
    answer:
      "Start with either our interactive Project Planner above, our contact form, or a quick WhatsApp message (+92 322 4687045). We schedule a focused 25-minute discovery call to understand your goals, review where things stand today, and outline a clear scope and timeline.",
  },
  {
    category: "Location & Reach",
    question: "Do you only work with businesses in Lahore?",
    answer:
      "Our studio is based on PIA Main Boulevard in Lahore, and we collaborate seamlessly with ambitious brands across Pakistan (Karachi, Islamabad, Lahore) as well as international founders in the UAE, UK, Europe, and North America.",
  },
  {
    category: "Pricing & Timelines",
    question: "How do you price projects and how long do builds take?",
    answer:
      "Every engagement is scoped honestly around deliverables rather than inflated hourly padding. Focused landing pages or brand refreshes often wrap in 2–4 weeks; custom Next.js websites and ecommerce builds run 4–8 weeks; SEO, social, and performance marketing run as milestone or monthly growth retainers.",
  },
  {
    category: "Ownership",
    question: "Do we own the website code, domain, and ad accounts?",
    answer:
      "100% yes. Upon completion, you own your domain, source code repository, brand vector files, and Google/Meta ad accounts—we never lock clients into proprietary hosting traps.",
  },
  {
    category: "Combined Services",
    question: "Can you handle branding, website development, and marketing together?",
    answer:
      "Yes—and that's where our clients see the smoothest launches. Having strategy, visual identity, web engineering, SEO, and paid ads under one roof avoids handoff friction and keeps every touchpoint consistent.",
  },
  {
    category: "Post-Launch",
    question: "What happens after our website or campaign launches?",
    answer:
      "We include a handover walkthrough, clean documentation, and post-launch check-ins. Many clients stay with us for ongoing SEO, conversion optimization, new feature sprints, and performance ad management.",
  },
];
