/**
 * ============================================================================
 * SAMPLE CLIENT TESTIMONIALS (PLACEHOLDERS)
 * TODO: Replace with genuine, attributed client quotes and photos, or set
 * siteConfig.flags.SHOW_TESTIMONIALS = false in /data/site-config.ts to hide
 * this section until real testimonials are collected.
 * ============================================================================
 */

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  initials: string;
  rating: number;
  serviceTag: string;
  isPlaceholder: true;
}

export const testimonials: TestimonialItem[] = [
  {
    id: "sample-t1",
    quote:
      "Placeholder quote: Replace with a real client reflection on how ADD Creatives clarified strategy first, streamlined UX, and shipped a fast site that felt genuinely tailored to their customers.",
    author: "Sample Client Name",
    role: "Founder (Sample)",
    company: "Sample Brand · Lahore",
    initials: "SC",
    rating: 5,
    serviceTag: "Web Design & Dev",
    isPlaceholder: true,
  },
  {
    id: "sample-t2",
    quote:
      "Placeholder quote: Replace with real feedback covering ecommerce checkout speed, campaign tracking accuracy, and responsive communication across design and paid media.",
    author: "Sample Director Name",
    role: "Marketing Lead (Sample)",
    company: "Sample Retail Co.",
    initials: "SD",
    rating: 5,
    serviceTag: "Ecommerce & Ads",
    isPlaceholder: true,
  },
  {
    id: "sample-t3",
    quote:
      "Placeholder quote: Replace with a genuine testimonial highlighting brand consistency across packaging, social calendars, and search visibility.",
    author: "Sample Partner Name",
    role: "Managing Partner (Sample)",
    company: "Sample Studio",
    initials: "SP",
    rating: 5,
    serviceTag: "Branding & SEO",
    isPlaceholder: true,
  },
];
