/**
 * ============================================================================
 * SAMPLE TEAM PROFILES (PLACEHOLDERS)
 * TODO: Replace with real ADD Creatives team names, roles, bios & portraits,
 * or set siteConfig.flags.SHOW_TEAM_MEMBERS = false in /data/site-config.ts.
 * ============================================================================
 */

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  discipline: string;
  bio: string;
  initials: string;
  isPlaceholder: true;
}

export const teamMembers: TeamMember[] = [
  {
    id: "role-strategy",
    name: "Creative & Strategy Lead",
    role: "Placeholder Profile · Brand & UX",
    discipline: "Strategy & Identity",
    bio: "TODO: Replace with real founder / creative director bio and portrait photo.",
    initials: "CS",
    isPlaceholder: true,
  },
  {
    id: "role-engineering",
    name: "Lead Web Engineer",
    role: "Placeholder Profile · Full-Stack",
    discipline: "Next.js & Ecommerce",
    bio: "TODO: Replace with real lead developer bio and portrait photo.",
    initials: "LW",
    isPlaceholder: true,
  },
  {
    id: "role-growth",
    name: "Performance & SEO Lead",
    role: "Placeholder Profile · Growth",
    discipline: "Search & Paid Media",
    bio: "TODO: Replace with real growth strategist bio and portrait photo.",
    initials: "PG",
    isPlaceholder: true,
  },
  {
    id: "role-content",
    name: "Content & Motion Lead",
    role: "Placeholder Profile · Production",
    discipline: "Video & Storytelling",
    bio: "TODO: Replace with real content & video director bio and portrait photo.",
    initials: "CM",
    isPlaceholder: true,
  },
];
