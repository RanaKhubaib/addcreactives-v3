/**
 * ============================================================================
 * ADD CREATIVES — CENTRAL SITE CONFIGURATION
 * Edit company info, feature flags, and sample-data visibility here without
 * touching any React components.
 * ============================================================================
 */

export const siteConfig = {
  name: "ADD Creatives",
  shortName: "ADD",
  tagline: "Digital Solutions That Drive Growth",
  description:
    "Lahore-based creative and digital agency connecting strategy, design, technology and marketing.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.addcreatives.com",
  displayUrl: "www.addcreatives.com",
  email: "info@addcreatives.com",
  phone: "+92 332 4687045",
  phoneHref: "tel:+923324687045",
  whatsappNumber: "+92 322 4687045",
  whatsappUrl: "https://wa.me/923224687045",
  address: {
    street: "405 E Block PIA Main Boulevard, Block C PIA Housing Scheme",
    city: "Lahore",
    postalCode: "54000",
    country: "Pakistan",
    full: "405 E Block PIA Main Boulevard, Block C PIA Housing Scheme, Lahore 54000, Pakistan",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=405+E+Block+PIA+Main+Boulevard+PIA+Housing+Scheme+Lahore+54000+Pakistan",
    timezone: "Asia/Karachi",
  },
  workingHours: "Mon – Sat · 10:00 AM – 7:00 PM PKT",
  manifesto:
    "We believe good work starts with listening. Strategy before pixels, clarity before noise, and every choice made for the people who will use it.",

  /**
   * --------------------------------------------------------------------------
   * LOGO SWAP SLOT
   * Set `useCustomLogoFile: true` and place your real SVG/PNG logo at
   * `/public/logo/add-creatives-logo.svg` (or update `customLogoPath`) to
   * automatically replace the built-in SVG brand mark everywhere.
   * --------------------------------------------------------------------------
   */
  logo: {
    // TODO: Replace with true once official logo file is placed in /public/logo/
    useCustomLogoFile: false,
    customLogoPath: "/logo/add-creatives-logo.svg",
    customLogoDarkPath: "/logo/add-creatives-logo-dark.svg",
  },

  /**
   * --------------------------------------------------------------------------
   * SAMPLE DATA VISIBILITY FLAGS (HONESTY SAFEGUARDS)
   * Toggle any placeholder section OFF until verified real client data is ready.
   * --------------------------------------------------------------------------
   */
  flags: {
    // Sample metrics hidden until verified agency numbers are added in /data/stats.ts
    SHOW_STATS: false,
    // Sample quotes hidden until real client testimonials are added in /data/testimonials.ts
    SHOW_TESTIMONIALS: false,
    // Placeholder team cards hidden on /about until real team bios/photos are added in /data/team.ts
    SHOW_TEAM_MEMBERS: false,
  },

  // TODO: Replace placeholder handles with ADD Creatives' real social profile URLs
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com", handle: "addcreatives" },
    { label: "Instagram", href: "https://www.instagram.com", handle: "@addcreatives" },
    { label: "Facebook", href: "https://www.facebook.com", handle: "addcreatives" },
    { label: "Behance", href: "https://www.behance.net", handle: "addcreatives" },
  ],

  navLinks: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/case-studies" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
