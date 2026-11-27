/**
 * ============================================================================
 * SAMPLE AGENCY METRICS (PLACEHOLDERS)
 * TODO: Replace all sample values below with verified ADD Creatives numbers,
 * or set siteConfig.flags.SHOW_STATS = false in /data/site-config.ts to hide
 * this section completely before launch.
 * Never present sample placeholders as verified historical metrics.
 * ============================================================================
 */

export interface StatItem {
  id: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  note: string;
  sparkline: number[];
  isPlaceholder: true;
}

export const agencyStats: StatItem[] = [
  {
    id: "projects",
    label: "Projects Delivered",
    value: 45,
    suffix: "+",
    note: "Sample placeholder · update with verified count",
    sparkline: [12, 18, 22, 29, 34, 41, 45],
    isPlaceholder: true,
  },
  {
    id: "clients",
    label: "Clients Served",
    value: 30,
    suffix: "+",
    note: "Sample placeholder · update with verified count",
    sparkline: [8, 12, 15, 19, 23, 27, 30],
    isPlaceholder: true,
  },
  {
    id: "experience",
    label: "Years of Craft",
    value: 5,
    suffix: "+",
    note: "Sample placeholder · update with exact founding year",
    sparkline: [1, 2, 2, 3, 4, 4, 5],
    isPlaceholder: true,
  },
  {
    id: "channels",
    label: "Core Channels Managed",
    value: 7,
    suffix: "",
    note: "Web, Ecommerce, SEO, Social, Ads, Brand & Video",
    sparkline: [3, 4, 5, 5, 6, 7, 7],
    isPlaceholder: true,
  },
  {
    id: "response",
    label: "Avg. Response Time",
    prefix: "<",
    value: 4,
    suffix: "h",
    note: "Target enquiry response during PKT business hours",
    sparkline: [12, 9, 8, 6, 5, 4, 4],
    isPlaceholder: true,
  },
];
